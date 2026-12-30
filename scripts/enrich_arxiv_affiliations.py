#!/usr/bin/env python3
"""Batch-enrich arXiv papers with author affiliations (universities & companies) via OpenAlex.

Features:
  - Reads all arXiv IDs from data/raw/arxiv_*.json (stripping vN suffixes).
  - Prioritizes non-current-month arXiv IDs first (highest OpenAlex match rate).
  - Queries OpenAlex DOI filter in batches of 50 (data/raw/openalex_arxiv_enrich_batch{N}.json).
  - Skips valid cached batch files; sleeps 1.0s between calls; stops gracefully on 402/429 budget.
  - Fetches up to 100 newly discovered top institutions (batch11, batch12) not yet cached.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
import time
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"

DEFAULT_OPENALEX_CLI = Path(
    "/Users/jaichang/.gemini/config/plugins/scientific-literature/skills/literature_search_openalex/scripts/openalex_cli.py"
)


def strip_ver(aid: str) -> str:
    return re.sub(r"v\d+$", "", aid.strip())


def is_cached(path: Path) -> bool:
    if not path.exists() or path.stat().st_size < 40:
        return False
    try:
        d = json.loads(path.read_text(encoding="utf-8"))
        return isinstance(d, dict) and "results" in d
    except Exception:
        return False


def main() -> None:
    openalex_cli = Path(os.environ.get("OPENALEX_CLI", str(DEFAULT_OPENALEX_CLI)))
    if not openalex_cli.exists():
        print("ERROR: OpenAlex CLI not found.", file=sys.stderr)
        sys.exit(1)

    env = os.environ.copy()
    oa = ["uv", "run", str(openalex_cli)]
    if env.get("OPENALEX_API_KEY"):
        oa += ["--api-key", env["OPENALEX_API_KEY"]]

    # Collect unique arXiv base IDs from raw harvests
    seen: set[str] = set()
    older: list[str] = []
    newest: list[str] = []
    for p in sorted(RAW.glob("arxiv_*.json")):
        try:
            d = json.loads(p.read_text(encoding="utf-8"))
        except Exception:
            continue
        for paper in d.get("papers", []):
            raw_id = (paper.get("id") or "").strip()
            aid = strip_ver(raw_id)
            if not aid or aid in seen or not re.match(r"^\d{4}\.\d{4,5}$", aid):
                continue
            seen.add(aid)
            if aid.startswith(("2612.", "2611.")):
                newest.append(aid)
            else:
                older.append(aid)

    ordered_ids = older + newest
    print(f"Found {len(ordered_ids)} unique arXiv IDs ({len(older)} older, {len(newest)} recent).")

    batches = [ordered_ids[i : i + 50] for i in range(0, len(ordered_ids), 50)]
    quota_hit = False
    matched_works = 0
    matched_with_inst = 0

    for idx, chunk in enumerate(batches, start=1):
        out_path = RAW / f"openalex_arxiv_enrich_batch{idx}.json"
        if is_cached(out_path):
            d = json.loads(out_path.read_text(encoding="utf-8"))
            rs = d.get("results", [])
            wi = sum(1 for w in rs if any(a.get("institutions") for a in w.get("authorships", [])))
            matched_works += len(rs)
            matched_with_inst += wi
            print(f"  [skip cached] {out_path.name} ({len(rs)} matched, {wi} w/ inst)")
            continue

        if quota_hit:
            break

        dois = "|".join(f"https://doi.org/10.48550/arXiv.{a}" for a in chunk)
        cmd = oa + [
            "filter", "works",
            "--filter", f"doi:{dois}",
            "--per-page", "50",
            "--select", "id,doi,cited_by_count,authorships",
        ]
        print(f"-> [{idx}/{len(batches)}] {out_path.name} ({len(chunk)} DOIs)")
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, env=env, text=True, timeout=90)
        if res.returncode == 0 and res.stdout.strip():
            try:
                parsed = json.loads(res.stdout)
                if isinstance(parsed, dict) and "results" in parsed:
                    out_path.write_text(res.stdout, encoding="utf-8")
                    rs = parsed["results"]
                    wi = sum(1 for w in rs if any(a.get("institutions") for a in w.get("authorships", [])))
                    matched_works += len(rs)
                    matched_with_inst += wi
                    print(f"   [ok] {len(rs)} matched, {wi} w/ inst")
                    time.sleep(1.0)
                    continue
            except json.JSONDecodeError:
                pass

        err = (res.stderr or res.stdout or "").strip()
        print(f"   [warn] batch {idx} failed: {err.splitlines()[-1][:160] if err else 'unknown'}")
        if "402" in err or "budget" in err.lower() or "429" in err:
            print("   [quota] Stopping arXiv enrichment gracefully; keeping all cached batches.")
            quota_hit = True
            break
        time.sleep(1.5)

    # Collect newly discovered institutions not yet cached
    existing_insts: set[str] = set()
    max_batch_num = 0
    for bp in sorted(RAW.glob("openalex_institutions_batch*.json")):
        m = re.search(r"batch(\d+)", bp.name)
        if m:
            max_batch_num = max(max_batch_num, int(m.group(1)))
        try:
            bd = json.loads(bp.read_text(encoding="utf-8"))
            for inst in bd.get("results", []):
                iid = (inst.get("id") or "").rstrip("/").split("/")[-1]
                if iid:
                    existing_insts.add(iid)
        except Exception:
            pass

    new_inst_counts: Counter[str] = Counter()
    for ep in sorted(RAW.glob("openalex_arxiv_enrich_batch*.json")):
        try:
            ed = json.loads(ep.read_text(encoding="utf-8"))
        except Exception:
            continue
        for w in ed.get("results", []):
            seen_in_work: set[str] = set()
            for a in w.get("authorships", []):
                for inst in a.get("institutions", []):
                    iid = (inst.get("id") or "").rstrip("/").split("/")[-1]
                    if iid.startswith("I") and iid not in existing_insts and iid not in seen_in_work:
                        new_inst_counts[iid] += 1
                        seen_in_work.add(iid)

    to_fetch = [iid for iid, _ in new_inst_counts.most_common(100)]
    if not quota_hit and to_fetch:
        inst_select = "id,ror,display_name,country_code,type,geo,works_count,cited_by_count,homepage_url"
        for i in range(0, len(to_fetch), 50):
            chunk = to_fetch[i : i + 50]
            bnum = max(11, max_batch_num + 1) + (i // 50)
            bpath = RAW / f"openalex_institutions_batch{bnum}.json"
            if is_cached(bpath):
                print(f"  [skip cached] {bpath.name}")
                continue
            cmd = oa + [
                "filter", "institutions",
                "--filter", f"id:{'|'.join(chunk)}",
                "--per-page", "50",
                "--select", inst_select,
            ]
            print(f"-> Fetching new institutions -> {bpath.name} ({len(chunk)} IDs)")
            res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, env=env, text=True, timeout=90)
            if res.returncode == 0 and res.stdout.strip():
                try:
                    parsed = json.loads(res.stdout)
                    if isinstance(parsed, dict) and "results" in parsed:
                        bpath.write_text(res.stdout, encoding="utf-8")
                        print(f"   [ok] {len(parsed['results'])} institutions saved")
                        time.sleep(1.0)
                        continue
                except json.JSONDecodeError:
                    pass
            print(f"   [warn] institution batch failed; continuing.")
            break

    print(f"\narXiv enrichment summary:")
    print(f"  Matched works in OpenAlex : {matched_works}")
    print(f"  Works w/ affiliations     : {matched_with_inst}")
    print(f"  New inst IDs discovered   : {len(new_inst_counts)} (fetched top {min(100, len(to_fetch))})")


if __name__ == "__main__":
    main()
