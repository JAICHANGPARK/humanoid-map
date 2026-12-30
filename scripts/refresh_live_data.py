#!/usr/bin/env python3
"""CI-safe periodic live data refresh orchestrator for humanoid-map.

Runs cleanly on GitHub Actions `ubuntu-latest` using Python 3.12 stdlib only
(no local paths, no extra pip dependencies, no required custom secrets).

Modes:
  - daily    : news (+images), stocks, GitHub stars/forks, latest arXiv preprints
  - weekly   : daily + OpenAlex trends/countries/institutions + IEEE/Tier-1 venues + timeline rebuild
  - news     : RSS news + image verification only
  - stocks   : Yahoo Finance stock quotes only
  - github   : GitHub GraphQL live stars/forks/pushed_at/topics only
  - arxiv    : latest arXiv cs.RO preprints only
  - openalex : OpenAlex trends/countries/institutions + IEEE/Tier-1 venues only

Safety:
  - Minimum-record floor guards restore the previous snapshot on upstream failure.
  - Exact rebuild dependency order preserves tech_stack[], sw_layer, venue_group,
    and bidirectional Paper <-> GitHub cross-links.
  - Runs scripts/validate_data.py as the final hard gate.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import ssl
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
RAW_DIR = DATA_DIR / "raw"
STATUS_PATH = DATA_DIR / "refresh_status.json"

OA_BASE = "https://api.openalex.org/works"
OA_HEADERS = {"User-Agent": "humanoid-map-auto-refresh/1.0 (mailto:research@humanoid-map.local)"}
ARXIV_BASE = "https://export.arxiv.org/api/query"
ARXIV_NS = {
    "atom": "http://www.w3.org/2005/Atom",
    "arxiv": "http://arxiv.org/schemas/atom",
}

SSL_CTX = ssl.create_default_context()


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def run_step(cmd: list[str], timeout: int = 300) -> tuple[bool, str]:
    print(f"$ {' '.join(cmd)}", flush=True)
    try:
        res = subprocess.run(
            cmd,
            cwd=str(ROOT),
            text=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            timeout=timeout,
        )
        out = (res.stdout or "").strip()
        if out:
            for line in out.splitlines()[-15:]:
                print(f"  {line}", flush=True)
        return res.returncode == 0, out
    except subprocess.TimeoutExpired:
        print(f"  ERROR: timed out after {timeout}s", flush=True)
        return False, "timeout"


def snapshot_file(path: Path) -> Path | None:
    if not path.exists():
        return None
    bak = path.with_suffix(path.suffix + ".bak")
    shutil.copy2(path, bak)
    return bak


def restore_snapshot(path: Path, bak: Path | None) -> None:
    if bak and bak.exists():
        shutil.move(str(bak), str(path))


def drop_snapshot(bak: Path | None) -> None:
    if bak and bak.exists():
        bak.unlink()


def safe_json_len(path: Path) -> int:
    try:
        obj = json.loads(path.read_text(encoding="utf-8"))
        return len(obj) if isinstance(obj, list) else 0
    except Exception:
        return 0


def get_gh_token() -> str | None:
    env_tok = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if env_tok:
        return env_tok.strip()
    try:
        out = subprocess.check_output(
            ["gh", "auth", "token"], stderr=subprocess.DEVNULL, text=True, timeout=5
        )
        return out.strip() or None
    except Exception:
        return None


def refresh_news() -> dict[str, Any]:
    path = DATA_DIR / "news.json"
    bak = snapshot_file(path)
    before = safe_json_len(path)
    ok_h, _ = run_step([sys.executable, "scripts/harvest_news.py"], timeout=240)
    after_h = safe_json_len(path)
    if not ok_h or after_h < 80:
        restore_snapshot(path, bak)
        return {"status": "degraded", "before": before, "after": before, "note": f"harvest failed or below floor ({after_h} < 80)"}
    ok_img, _ = run_step([sys.executable, "scripts/fetch_news_images.py"], timeout=300)
    after = safe_json_len(path)
    if after < 80:
        restore_snapshot(path, bak)
        return {"status": "degraded", "before": before, "after": before, "note": "news image pass corrupted output"}
    drop_snapshot(bak)
    return {"status": "ok" if ok_img else "partial", "before": before, "after": after, "images_ok": ok_img}


def refresh_stocks() -> dict[str, Any]:
    path = DATA_DIR / "stocks.json"
    bak = snapshot_file(path)
    before = safe_json_len(path)
    ok, _ = run_step([sys.executable, "scripts/harvest_stocks.py"], timeout=240)
    after = safe_json_len(path)
    if not ok or after < 40:
        restore_snapshot(path, bak)
        return {"status": "degraded", "before": before, "after": before, "note": f"stocks harvest failed or below floor ({after} < 40)"}
    drop_snapshot(bak)
    return {"status": "ok", "before": before, "after": after}


def refresh_github_stars() -> dict[str, Any]:
    token = get_gh_token()
    if not token:
        print("  SKIP GitHub refresh: no GITHUB_TOKEN / GH_TOKEN available.", flush=True)
        return {"status": "skipped", "note": "no token"}

    oss_path = DATA_DIR / "opensource.json"
    oss: list[dict[str, Any]] = json.loads(oss_path.read_text(encoding="utf-8"))
    slug_to_indices: dict[str, list[int]] = {}
    for idx, r in enumerate(oss):
        m = re.search(r"github\.com/([^/]+)/([^/#?]+)", r.get("repo_url") or "", re.IGNORECASE)
        if m:
            owner, name = m.group(1), m.group(2).removesuffix(".git")
            key = f"{owner}/{name}".lower()
            slug_to_indices.setdefault(key, []).append(idx)

    items = list(slug_to_indices.items())
    updated = 0
    errors = 0
    chunk_size = 50
    for start in range(0, len(items), chunk_size):
        chunk = items[start : start + chunk_size]
        alias_map: dict[str, list[int]] = {}
        fields: list[str] = []
        for i, (slug, idxs) in enumerate(chunk):
            owner, name = slug.split("/", 1)
            alias = f"r{i}"
            alias_map[alias] = idxs
            fields.append(
                f'{alias}: repository(owner: {json.dumps(owner)}, name: {json.dumps(name)}) '
                f'{{ stargazerCount forkCount pushedAt repositoryTopics(first: 8) {{ nodes {{ topic {{ name }} }} }} }}'
            )
        query = "query { " + " ".join(fields) + " }"
        payload = json.dumps({"query": query}).encode("utf-8")
        req = urllib.request.Request(
            "https://api.github.com/graphql",
            data=payload,
            headers={
                "Authorization": f"Bearer {token}",
                "Content-Type": "application/json",
                "User-Agent": "humanoid-map-auto-refresh/1.0",
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=30, context=SSL_CTX) as resp:
                body = json.loads(resp.read().decode("utf-8"))
        except Exception as e:
            print(f"  WARN GitHub GraphQL chunk {start}: {e}", flush=True)
            errors += len(chunk)
            continue

        data_obj = body.get("data") or {}
        for alias, idxs in alias_map.items():
            node = data_obj.get(alias)
            if not isinstance(node, dict):
                continue
            stars = node.get("stargazerCount")
            forks = node.get("forkCount")
            pushed_at = (node.get("pushedAt") or "")[:10]
            topics = [
                n["topic"]["name"]
                for n in ((node.get("repositoryTopics") or {}).get("nodes") or [])
                if isinstance(n, dict) and isinstance(n.get("topic"), dict) and n["topic"].get("name")
            ]
            for idx in idxs:
                rec = oss[idx]
                if isinstance(stars, int):
                    rec["stars"] = stars
                if isinstance(forks, int):
                    rec["forks"] = forks
                if pushed_at:
                    rec["pushed_at"] = pushed_at
                if topics:
                    existing = list(rec.get("topics") or [])
                    merged = existing + [t for t in topics if t not in existing]
                    rec["topics"] = merged[:12]
                updated += 1

    if updated > 0:
        text = json.dumps(oss, ensure_ascii=False, indent=2) + "\n"
        if "\u2014" not in text:
            oss_path.write_text(text, encoding="utf-8")
    print(f"  GitHub GraphQL updated {updated}/{len(oss)} repos (errors={errors})", flush=True)
    return {"status": "ok" if updated >= 100 else "partial", "updated": updated, "errors": errors}


def fetch_arxiv_query(search_query: str, max_results: int = 50) -> list[dict[str, Any]]:
    params = {
        "search_query": search_query,
        "sortBy": "submittedDate",
        "sortOrder": "descending",
        "max_results": str(max_results),
    }
    url = f"{ARXIV_BASE}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"User-Agent": "humanoid-map-auto-refresh/1.0"})
    with urllib.request.urlopen(req, timeout=30, context=SSL_CTX) as resp:
        xml_bytes = resp.read()
    root = ET.fromstring(xml_bytes)
    out: list[dict[str, Any]] = []
    for entry in root.findall("atom:entry", ARXIV_NS):
        raw_id = (entry.findtext("atom:id", default="", namespaces=ARXIV_NS) or "").strip()
        aid = raw_id.rstrip("/").split("/")[-1]
        if not aid:
            continue
        title = re.sub(r"\s+", " ", (entry.findtext("atom:title", default="", namespaces=ARXIV_NS) or "").strip())
        summary = re.sub(r"\s+", " ", (entry.findtext("atom:summary", default="", namespaces=ARXIV_NS) or "").strip())
        published = (entry.findtext("atom:published", default="", namespaces=ARXIV_NS) or "").strip()
        comment = re.sub(r"\s+", " ", (entry.findtext("arxiv:comment", default="", namespaces=ARXIV_NS) or "").strip()) or None
        journal_ref = re.sub(r"\s+", " ", (entry.findtext("arxiv:journal_ref", default="", namespaces=ARXIV_NS) or "").strip()) or None
        doi = (entry.findtext("arxiv:doi", default="", namespaces=ARXIV_NS) or "").strip() or None
        prim_el = entry.find("arxiv:primary_category", ARXIV_NS)
        prim_cat = prim_el.attrib.get("term") if prim_el is not None else "cs.RO"
        pdf_url = f"https://arxiv.org/pdf/{aid}.pdf"
        for link in entry.findall("atom:link", ARXIV_NS):
            if link.attrib.get("title") == "pdf" and link.attrib.get("href"):
                pdf_url = link.attrib["href"]
        authors = [
            (a.findtext("atom:name", default="", namespaces=ARXIV_NS) or "").strip()
            for a in entry.findall("atom:author", ARXIV_NS)
        ]
        authors = [a for a in authors if a]
        out.append(
            {
                "id": aid,
                "title": title,
                "pdf_url": pdf_url,
                "summary": summary,
                "published": published,
                "comment": comment,
                "primary_category": prim_cat,
                "journal_ref": journal_ref,
                "doi": doi,
                "authors": authors,
            }
        )
    return out


def refresh_arxiv_latest() -> dict[str, Any]:
    queries = [
        'cat:cs.RO AND (ti:humanoid OR ti:bipedal)',
        'cat:cs.RO AND (ti:"vision-language-action" OR ti:VLA OR ti:"whole-body")',
        'cat:cs.RO AND (ti:dexterous OR ti:"loco-manipulation")',
    ]
    seen: dict[str, dict[str, Any]] = {}
    errors = 0
    for q in queries:
        try:
            rows = fetch_arxiv_query(q, max_results=50)
            for p in rows:
                base_id = re.sub(r"v\d+$", "", p["id"])
                if base_id not in seen:
                    seen[base_id] = p
        except Exception as e:
            print(f"  WARN arXiv query failed ({q}): {e}", flush=True)
            errors += 1
        time.sleep(3.2)

    out_path = RAW_DIR / "arxiv_latest_auto.json"
    if len(seen) < 20:
        print(f"  WARN arXiv returned only {len(seen)} papers (< 20 floor); preserving existing file.", flush=True)
        return {"status": "degraded", "fetched": len(seen), "errors": errors}

    papers_sorted = sorted(seen.values(), key=lambda x: x.get("published") or "", reverse=True)
    payload = {
        "source": "arXiv API (auto-refresh)",
        "fetched_at_utc": utc_now_iso(),
        "queries": queries,
        "count": len(papers_sorted),
        "papers": papers_sorted,
    }
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"  arXiv auto-refresh saved {len(papers_sorted)} unique papers -> {out_path.name}", flush=True)
    return {"status": "ok" if errors == 0 else "partial", "fetched": len(papers_sorted), "errors": errors}


def fetch_oa_group_by(filt: str, group_by: str, api_key: str | None) -> dict[str, Any] | None:
    params: dict[str, str] = {"filter": filt, "group_by": group_by}
    if api_key:
        params["api_key"] = api_key
    url = f"{OA_BASE}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers=OA_HEADERS)
    with urllib.request.urlopen(req, timeout=30, context=SSL_CTX) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    if isinstance(data, dict) and isinstance(data.get("group_by"), list) and data["group_by"]:
        return data
    return None


def refresh_openalex_weekly() -> dict[str, Any]:
    api_key = (os.environ.get("OPENALEX_API_KEY") or "").strip() or None
    tracks = {
        "humanoid": 'title_and_abstract.search:"humanoid robot"',
        "vla": 'title_and_abstract.search:"vision-language-action"',
        "locomotion": "topics.id:T10879",
        "manipulation": "topics.id:T10653",
        "robotics": "title_and_abstract.search:robotics",
    }
    updated = 0
    errors = 0
    budget_hit = False

    jobs: list[tuple[str, str, str]] = []
    for key, q in tracks.items():
        jobs.append((f"openalex_trend_{key}.json", f"{q},publication_year:2010-2026", "publication_year"))
        jobs.append((f"openalex_{key}_by_country.json", f"{q},publication_year:2020-2026", "authorships.institutions.country_code"))
        jobs.append((f"openalex_{key}_top_institutions.json", f"{q},publication_year:2020-2026", "authorships.institutions.id"))

    for fname, filt, gb in jobs:
        if budget_hit:
            break
        try:
            data = fetch_oa_group_by(filt, gb, api_key)
            if data:
                (RAW_DIR / fname).write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
                updated += 1
        except urllib.error.HTTPError as e:
            print(f"  WARN OpenAlex {fname}: HTTP {e.code}", flush=True)
            errors += 1
            if e.code in (402, 429):
                budget_hit = True
        except Exception as e:
            print(f"  WARN OpenAlex {fname}: {e}", flush=True)
            errors += 1
        time.sleep(0.8)

    # Also refresh IEEE & Tier-1 venue snapshots unless budget already hit
    venue_ok = False
    if not budget_hit:
        venue_ok, _ = run_step([sys.executable, "scripts/harvest_ieee_and_top_venues.py"], timeout=240)
    print(f"  OpenAlex weekly updated {updated}/{len(jobs)} group_by files (venue_ok={venue_ok}, budget_hit={budget_hit})", flush=True)
    return {
        "status": "ok" if (updated == len(jobs) and venue_ok) else ("partial" if updated > 0 else "degraded"),
        "group_by_updated": updated,
        "group_by_total": len(jobs),
        "venue_ok": venue_ok,
        "budget_hit": budget_hit,
        "errors": errors,
    }


def write_status(mode: str, started: float, results: dict[str, Any]) -> None:
    counts: dict[str, int] = {}
    for fname in (
        "countries.json",
        "companies.json",
        "robots.json",
        "supply_chain.json",
        "institutions.json",
        "papers.json",
        "opensource.json",
        "investments.json",
        "policies.json",
        "deployments.json",
        "news.json",
        "stocks.json",
        "media_channels.json",
        "glossary.json",
    ):
        counts[fname.replace(".json", "")] = safe_json_len(DATA_DIR / fname)
    status_obj = {
        "last_refresh_utc": utc_now_iso(),
        "mode": mode,
        "duration_sec": round(time.time() - started, 2),
        "sources": results,
        "dataset_counts": counts,
    }
    STATUS_PATH.write_text(json.dumps(status_obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main() -> None:
    ap = argparse.ArgumentParser(description="Refresh live datasets for humanoid-map.")
    ap.add_argument(
        "--mode",
        choices=["daily", "weekly", "news", "stocks", "github", "arxiv", "openalex"],
        default="daily",
    )
    ap.add_argument("--skip-rebuild", action="store_true")
    args = ap.parse_args()

    started = time.time()
    mode = args.mode
    print(f"=== HUMANOID-MAP LIVE DATA REFRESH (mode={mode}) ===", flush=True)
    results: dict[str, Any] = {}

    if mode in ("daily", "weekly", "news"):
        results["news"] = refresh_news()
    if mode in ("daily", "weekly", "stocks"):
        results["stocks"] = refresh_stocks()
    if mode in ("daily", "weekly", "github"):
        results["github"] = refresh_github_stars()
    if mode in ("daily", "weekly", "arxiv"):
        results["arxiv"] = refresh_arxiv_latest()
    if mode in ("weekly", "openalex"):
        results["openalex"] = refresh_openalex_weekly()

    if not args.skip_rebuild:
        rebuild_steps = [
            [sys.executable, "scripts/build_research_datasets.py"],
            [sys.executable, "scripts/enrich_oss_tech_stack.py"],
            [sys.executable, "scripts/build_oss_graph_and_links.py"],
        ]
        if mode == "weekly":
            rebuild_steps.append([sys.executable, "scripts/build_timeline_dataset.py"])
        for cmd in rebuild_steps:
            ok, _ = run_step(cmd, timeout=240)
            if not ok:
                raise RuntimeError(f"Rebuild step failed: {' '.join(cmd)}")

    write_status(mode, started, results)

    ok_val, _ = run_step([sys.executable, "scripts/validate_data.py"], timeout=120)
    if not ok_val:
        raise SystemExit(1)

    print(f"=== REFRESH COMPLETE in {time.time() - started:.1f}s ===", flush=True)


if __name__ == "__main__":
    main()
