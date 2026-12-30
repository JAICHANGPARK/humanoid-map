#!/usr/bin/env python3
"""Reproducible CLI wrapper to harvest big-data OpenAlex & arXiv raw datasets.

Features:
  - Caching: skips re-fetching existing non-empty raw JSON files (pass --force to refresh).
  - Polite rate limiting: 1.2s between OpenAlex calls, 3.2s between arXiv calls.
  - Graceful fallback: logs HTTP 429/402 quota errors and continues with cached + arXiv data.
  - Supports OPENALEX_API_KEY env var for higher OpenAlex daily budget ($1/day vs shared $0.10/day).
"""

from __future__ import annotations

import argparse
import json
import os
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
DEFAULT_ARXIV_CLI = Path(
    "/Users/jaichang/.gemini/config/plugins/scientific-literature/skills/literature_search_arxiv/scripts/search_arxiv.py"
)


def is_cached_valid(path: Path) -> bool:
    if not path.exists() or path.stat().st_size < 100:
        return False
    try:
        obj = json.loads(path.read_text(encoding="utf-8"))
        if isinstance(obj, dict):
            return bool(obj.get("results") or obj.get("group_by") or obj.get("papers"))
        return False
    except Exception:
        return False


def run_to_file(
    cmd: list[str],
    out_path: Path,
    env: dict[str, str],
    sleep_sec: float = 0.0,
    force: bool = False,
    retries: int = 2,
) -> bool:
    if not force and is_cached_valid(out_path):
        print(f"  [skip cached] {out_path.name}")
        return True

    for attempt in range(1, retries + 1):
        print(f"-> [{attempt}/{retries}] {out_path.name}")
        res = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            env=env,
            text=True,
            timeout=120,
        )
        if res.returncode == 0 and res.stdout.strip():
            try:
                parsed = json.loads(res.stdout)
                if isinstance(parsed, dict) and (
                    parsed.get("results") is not None
                    or parsed.get("group_by") is not None
                    or parsed.get("papers") is not None
                ):
                    out_path.write_text(res.stdout, encoding="utf-8")
                    count = len(parsed.get("results") or parsed.get("group_by") or parsed.get("papers") or [])
                    print(f"   [ok] {out_path.name} ({count} items, {len(res.stdout):,} bytes)")
                    if sleep_sec > 0:
                        time.sleep(sleep_sec)
                    return True
            except json.JSONDecodeError:
                pass

        err_msg = (res.stderr or res.stdout or "").strip().splitlines()
        last_line = err_msg[-1] if err_msg else f"rc={res.returncode}"
        print(f"   [warn] {out_path.name} failed: {last_line[:180]}")
        if "402" in (res.stderr or "") or "budget" in (res.stderr or "").lower():
            print("   [quota] OpenAlex daily budget reached; skipping remaining retries.")
            return False
        if attempt < retries:
            time.sleep(max(sleep_sec, 4.0) * attempt)

    if sleep_sec > 0:
        time.sleep(sleep_sec)
    return False


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true", help="Re-fetch even if raw JSON is cached.")
    parser.add_argument("--skip-openalex", action="store_true", help="Skip OpenAlex calls.")
    parser.add_argument("--skip-arxiv", action="store_true", help="Skip arXiv calls.")
    parser.add_argument("--skip-build", action="store_true", help="Do not run builder after harvesting.")
    args = parser.parse_args()

    RAW.mkdir(parents=True, exist_ok=True)
    openalex_cli = Path(os.environ.get("OPENALEX_CLI", str(DEFAULT_OPENALEX_CLI)))
    arxiv_cli = Path(os.environ.get("ARXIV_CLI", str(DEFAULT_ARXIV_CLI)))
    env = os.environ.copy()

    if not args.skip_openalex and not openalex_cli.exists():
        print("ERROR: OpenAlex skill CLI not found.", file=sys.stderr)
        sys.exit(1)
    if not args.skip_arxiv and not arxiv_cli.exists():
        print("ERROR: arXiv skill CLI not found.", file=sys.stderr)
        sys.exit(1)

    oa = ["uv", "run", str(openalex_cli)]
    if env.get("OPENALEX_API_KEY"):
        oa += ["--api-key", env["OPENALEX_API_KEY"]]

    oa_quota_hit = False

    if not args.skip_openalex:
        print("\n=== 1. OpenAlex Yearly Trends (2010-2026) ===")
        trend_jobs = [
            ("openalex_trend_humanoid.json", ["--filter", 'title_and_abstract.search:"humanoid robot",publication_year:2010-2026', "--group-by", "publication_year"]),
            ("openalex_trend_locomotion.json", ["--filter", "topics.id:T10879,publication_year:2010-2026", "--group-by", "publication_year"]),
            ("openalex_trend_manipulation.json", ["--filter", "topics.id:T10653,publication_year:2010-2026", "--group-by", "publication_year"]),
            ("openalex_trend_vla.json", ["--filter", 'title_and_abstract.search:"vision-language-action",publication_year:2010-2026', "--group-by", "publication_year"]),
            ("openalex_trend_robotics.json", ["--filter", "title_and_abstract.search:robotics,publication_year:2010-2026", "--group-by", "publication_year"]),
        ]
        for fname, extra in trend_jobs:
            ok = run_to_file(oa + ["filter", "works"] + extra, RAW / fname, env, sleep_sec=1.2, force=args.force)
            if not ok:
                oa_quota_hit = True
                break

        if not oa_quota_hit:
            print("\n=== 2. OpenAlex Country & Institution Aggregations ===")
            agg_jobs = [
                ("openalex_locomotion_by_country.json", ["--filter", "topics.id:T10879,publication_year:2020-2026", "--group-by", "authorships.institutions.country_code"]),
                ("openalex_manipulation_by_country.json", ["--filter", "topics.id:T10653,publication_year:2020-2026", "--group-by", "authorships.institutions.country_code"]),
                ("openalex_humanoid_by_country.json", ["--filter", 'title_and_abstract.search:"humanoid robot",publication_year:2020-2026', "--group-by", "authorships.institutions.country_code"]),
                ("openalex_vla_by_country.json", ["--filter", 'title_and_abstract.search:"vision-language-action",publication_year:2020-2026', "--group-by", "authorships.institutions.country_code"]),
                ("openalex_robotics_by_country.json", ["--filter", "title_and_abstract.search:robotics,publication_year:2020-2026", "--group-by", "authorships.institutions.country_code"]),
                ("openalex_humanoid_top_institutions.json", ["--filter", 'title_and_abstract.search:"humanoid robot",publication_year:2020-2026', "--group-by", "authorships.institutions.id"]),
                ("openalex_locomotion_top_institutions.json", ["--filter", "topics.id:T10879,publication_year:2020-2026", "--group-by", "authorships.institutions.id"]),
                ("openalex_manipulation_top_institutions.json", ["--filter", "topics.id:T10653,publication_year:2020-2026", "--group-by", "authorships.institutions.id"]),
                ("openalex_vla_top_institutions.json", ["--filter", 'title_and_abstract.search:"vision-language-action",publication_year:2020-2026', "--group-by", "authorships.institutions.id"]),
                ("openalex_robotics_top_institutions.json", ["--filter", "title_and_abstract.search:robotics,publication_year:2020-2026", "--group-by", "authorships.institutions.id"]),
            ]
            for fname, extra in agg_jobs:
                ok = run_to_file(oa + ["filter", "works"] + extra, RAW / fname, env, sleep_sec=1.2, force=args.force)
                if not ok:
                    oa_quota_hit = True
                    break

        if not oa_quota_hit:
            print("\n=== 3. OpenAlex Top-Cited Papers Harvest ===")
            select_fields = "id,doi,display_name,publication_year,publication_date,cited_by_count,primary_location,open_access,authorships"
            work_jobs = [
                # Existing legacy names kept if cached
                ("openalex_humanoid_top_cited.json", "humanoid robot", "publication_year:2021-2026", 1),
                ("openalex_humanoid_top_cited_p2.json", "humanoid robot", "publication_year:2018-2026", 2),
                ("openalex_humanoid_top_cited_p3.json", "humanoid robot", "publication_year:2018-2026", 3),
                ("openalex_bipedal_rl_top.json", "bipedal locomotion reinforcement learning humanoid", "publication_year:2022-2026", 1),
                ("openalex_bipedal_rl_p2.json", "bipedal locomotion reinforcement learning", "publication_year:2019-2026", 2),
                ("openalex_wbc_p1.json", "whole-body control humanoid", "publication_year:2018-2026", 1),
                ("openalex_wbc_p2.json", "whole-body control humanoid", "publication_year:2018-2026", 2),
                ("openalex_vla_top.json", "vision language action robot manipulation", "publication_year:2023-2026", 1),
                ("openalex_vla_p2.json", "vision language action robot manipulation", "publication_year:2022-2026", 2),
                ("openalex_dexterous_p1.json", "dexterous robotic hand manipulation tactile", "publication_year:2020-2026", 1),
                ("openalex_dexterous_p2.json", "dexterous robotic hand manipulation tactile", "publication_year:2020-2026", 2),
                ("openalex_teleop_p1.json", "humanoid robot teleoperation imitation learning", "publication_year:2020-2026", 1),
                ("openalex_sim2real_p1.json", "sim to real legged robot reinforcement learning", "publication_year:2020-2026", 1),
                ("openalex_qdd_p1.json", "quasi-direct drive actuator legged robot", "publication_year:2018-2026", 1),
                ("openalex_world_model_p1.json", "embodied AI world model robotics", "publication_year:2022-2026", 1),
                ("openalex_safety_hri_p1.json", "humanoid robot safety human robot interaction", "publication_year:2020-2026", 1),
            ]
            for fname, query, flt, page in work_jobs:
                cmd = oa + [
                    "filter", "works",
                    "--search", query,
                    "--filter", flt,
                    "--sort", "cited_by_count:desc",
                    "--per-page", "100",
                    "--page", str(page),
                    "--select", select_fields,
                ]
                ok = run_to_file(cmd, RAW / fname, env, sleep_sec=1.2, force=args.force)
                if not ok:
                    oa_quota_hit = True
                    break

        if not oa_quota_hit:
            print("\n=== 4. OpenAlex Institutions Batch Harvest (up to 500 institutions) ===")
            inst_ids: Counter[str] = Counter()
            for name in [
                "openalex_humanoid_top_institutions.json",
                "openalex_locomotion_top_institutions.json",
                "openalex_manipulation_top_institutions.json",
                "openalex_vla_top_institutions.json",
            ]:
                p = RAW / name
                if not p.exists():
                    continue
                d = json.loads(p.read_text(encoding="utf-8"))
                for row in d.get("group_by", [])[:200]:
                    k = (row.get("key") or "").rstrip("/").split("/")[-1]
                    if k.startswith("I"):
                        inst_ids[k] += int(row.get("count", 1))

            for wp in sorted(RAW.glob("openalex_*_p*.json")) + [
                RAW / "openalex_humanoid_top_cited.json",
                RAW / "openalex_bipedal_rl_top.json",
                RAW / "openalex_vla_top.json",
            ]:
                if not wp.exists():
                    continue
                try:
                    d = json.loads(wp.read_text(encoding="utf-8"))
                except Exception:
                    continue
                for w in d.get("results", []):
                    for a in w.get("authorships", []):
                        for inst in a.get("institutions", []):
                            k = (inst.get("id") or "").rstrip("/").split("/")[-1]
                            if k.startswith("I"):
                                inst_ids[k] += 3

            # Collect already fetched IDs from batch1 & batch2 so we preserve them cleanly
            already_fetched: set[str] = set()
            for bname in ["openalex_institutions_batch1.json", "openalex_institutions_batch2.json"]:
                bp = RAW / bname
                if is_cached_valid(bp):
                    bd = json.loads(bp.read_text(encoding="utf-8"))
                    for inst in bd.get("results", []):
                        iid = (inst.get("id") or "").rstrip("/").split("/")[-1]
                        if iid:
                            already_fetched.add(iid)

            inst_ids["I63966007"] = max(inst_ids["I63966007"], 999999)
            remaining = [k for k, _ in inst_ids.most_common(600) if k not in already_fetched][:400]
            (RAW / "_top500_inst_ids.json").write_text(
                json.dumps(sorted(list(already_fetched)) + remaining, indent=2) + "\n",
                encoding="utf-8",
            )
            inst_select = "id,ror,display_name,country_code,type,geo,works_count,cited_by_count,homepage_url"

            # Fetch batch3 .. batch10 (50 each)
            for idx in range(0, len(remaining), 50):
                chunk = remaining[idx : idx + 50]
                if not chunk:
                    break
                bnum = 3 + (idx // 50)
                bpath = RAW / f"openalex_institutions_batch{bnum}.json"
                cmd = oa + [
                    "filter", "institutions",
                    "--filter", f"id:{'|'.join(chunk)}",
                    "--per-page", "50",
                    "--select", inst_select,
                ]
                ok = run_to_file(cmd, bpath, env, sleep_sec=1.2, force=args.force)
                if not ok:
                    print("   [info] Stopped institution batch fetch early due to OpenAlex limit.")
                    break

    if not args.skip_arxiv:
        print("\n=== 5. arXiv Deep Preprint Harvest (cs.RO) ===")
        arxiv_jobs = [
            ("arxiv_humanoid_recent_0.json", "cat:cs.RO AND ti:humanoid", 0, 200),
            ("arxiv_humanoid_recent_200.json", "cat:cs.RO AND ti:humanoid", 200, 200),
            ("arxiv_humanoid_recent_400.json", "cat:cs.RO AND ti:humanoid", 400, 200),
            ("arxiv_bipedal_200.json", "cat:cs.RO AND ti:bipedal", 0, 200),
            ("arxiv_wbc_200.json", 'cat:cs.RO AND ti:"whole-body"', 0, 200),
            ("arxiv_vla_200.json", 'cat:cs.RO AND (ti:"vision-language-action" OR ti:VLA)', 0, 200),
            ("arxiv_dexterous_200.json", "cat:cs.RO AND ti:dexterous AND (ti:hand OR ti:manipulation)", 0, 200),
            ("arxiv_teleop_200.json", "cat:cs.RO AND (ti:teleoperation OR ti:retargeting)", 0, 200),
            ("arxiv_sim2real_200.json", 'cat:cs.RO AND (ti:"sim-to-real" OR ti:sim2real) AND (abs:humanoid OR abs:legged OR abs:bipedal)', 0, 200),
            ("arxiv_tactile_200.json", "cat:cs.RO AND ti:tactile AND (abs:manipulation OR abs:hand OR abs:dexterous)", 0, 200),
            ("arxiv_embodied_wm_200.json", 'cat:cs.RO AND (ti:embodied OR ti:"world model") AND abs:robot', 0, 200),
            ("arxiv_quadruped_loco_200.json", "cat:cs.RO AND (ti:quadruped OR ti:legged) AND ti:locomotion", 0, 200),
        ]
        for fname, query, start, max_res in arxiv_jobs:
            cmd = [
                "uv", "run", str(arxiv_cli),
                "--query", query,
                "--start", str(start),
                "--max_results", str(max_res),
                "--sort_by", "submittedDate",
                "--sort_order", "descending",
            ]
            run_to_file(cmd, RAW / fname, env, sleep_sec=3.2, force=args.force, retries=3)

    if not args.skip_build:
        print("\n=== 6. Rebuilding datasets & validating ===")
        subprocess.run([sys.executable, str(ROOT / "scripts" / "build_research_datasets.py")], check=True)
        subprocess.run([sys.executable, str(ROOT / "scripts" / "validate_data.py")], check=True)


if __name__ == "__main__":
    main()
