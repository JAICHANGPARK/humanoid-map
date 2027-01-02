#!/usr/bin/env python3
"""Zero-key multi-source humanoid robotics paper harvester (pure Python 3 stdlib).

Harvests peer-reviewed & cutting-edge humanoid robotics papers across 4 free, key-less APIs:
  1. OpenReview API v2  -> data/raw/openreview_humanoid_papers.json  (CoRL / ICLR / NeurIPS / ICML / RSS / ICRA)
  2. Crossref REST API  -> data/raw/crossref_humanoid_papers.json    (IEEE / Springer / IJRR / Nature / Elsevier)
  3. OpenAlex Works API -> data/raw/openalex_humanoid_expanded.json  (2022-2026 humanoid, WBC, teleop, VLA, dexterous)
  4. arXiv cs.RO API    -> data/raw/arxiv_humanoid_expanded.json     (latest humanoid, WBC, VLA, dexterous)

Uses strict robotics/humanoid relevance filtering so non-robotics noise and withdrawn/unreviewed
OpenReview submissions are excluded. Run via `uv run python3 scripts/harvest_multi_source_papers.py`.
"""

from __future__ import annotations

import argparse
import datetime as dt
import html
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "data" / "raw"
RAW_DIR.mkdir(parents=True, exist_ok=True)

HEADERS = {"User-Agent": "humanoid-map/1.0 (mailto:research@humanoid-map.local)"}

# Strong humanoid/robotics domain keywords required in title
STRONG_KEYWORDS = (
    "humanoid",
    "biped",
    "bipedal",
    "legged robot",
    "whole-body control",
    "whole body control",
    "loco-manipulation",
    "locomanipulation",
    "dexterous hand",
    "dexterous manipulation",
    "bimanual manipulation",
    "vision-language-action",
    "vision language action",
    "teleoperation",
    "sim-to-real",
    "sim2real",
    "robotic hand",
    "robot hand",
    "robot manipulation",
    "robotic manipulation",
    "quadruped",
    "embodied ai",
    "embodied agent",
    "physical ai",
    "human-robot",
    "exoskeleton",
    "motion retargeting",
    "human-to-humanoid",
)

# Secondary combo check: requires a robot keyword + a subsystem keyword
COMBO_ROBOT_KW = ("robot", "robots", "robotic", "robotics")
COMBO_SUB_KW = (
    "tactile",
    "actuator",
    "locomotion",
    "gait",
    "grasping",
    "end-effector",
    "soft hand",
    "prosthetic",
    "imitation learning",
    "diffusion policy",
    "world model",
    "foundation model",
    "force control",
    "impedance control",
    "zmp",
    "mpc",
    "safety",
)

# Noise rejection (unless title explicitly contains "humanoid" or "robot")
NOISE_TERMS = (
    "cancer",
    "tumor",
    "carcinoma",
    "leukemia",
    "covid-19",
    "alzheimer",
    "chemotherapy",
    "dividend",
    "stock market",
    "cryptocurrency",
    "blockchain",
    "ultrasound",
    "laparoscop",
    "prostate",
    "catheter",
    "biopsy",
    "endoscop",
    "surgical robot",
    "surgery",
    "rehabilitation",
    "orthopedic",
    "orthopaedic",
    "stroke",
    "autism",
    "elderly care",
    "dementia",
    "psychiatry",
    "dental",
    "vascular",
)

SKIP_OPENREVIEW_VENUE = (
    "submitted to",
    "withdrawn",
    "rejected",
    "desk rejected",
    "under review",
    "anonymized",
)

SKIP_CROSSREF_VENUES = (
    "ssrn",
    "research square",
    "authorea",
    "preprints.org",
    "zenodo",
    "osf preprints",
    "arxiv",
    "medrxiv",
    "biorxiv",
    "chemrxiv",
    "techrxiv",
    "engrxiv",
)

NORM_RE = re.compile(r"[^a-z0-9]+")


def norm_title(title: str) -> str:
    return NORM_RE.sub(" ", (title or "").lower()).strip()


def is_humanoid_robotics_relevant(title: str, venue: str = "") -> bool:
    tl = re.sub(r"\s+", " ", (title or "").lower()).strip()
    if len(tl) < 10:
        return False
    # Check strong noise (only drop if NOT explicitly humanoid)
    if "humanoid" not in tl and "bipedal" not in tl:
        if any(nt in tl for nt in NOISE_TERMS):
            return False
    if any(kw in tl for kw in STRONG_KEYWORDS):
        return True
    # Word-boundary VLA check
    if re.search(r"\bvla\b", tl) and any(k in tl for k in ("robot", "action", "policy", "manipulation", "model", "embodied")):
        return True
    if any(rk in tl for rk in COMBO_ROBOT_KW) and any(sk in tl for sk in COMBO_SUB_KW):
        return True
    # Special robotics-only venue fallback for concise titles
    vl = (venue or "").lower()
    if any(v in vl for v in ("corl", "icra", "iros", "rss", "humanoids", "science robotics", "ijrr")):
        if any(k in tl for k in ("humanoid", "biped", "locomotion", "dexterous", "manipulation", "teleop", "sim-to-real", "vla")):
            return True
    return False


def fetch_text(url: str, timeout: int = 25, retries: int = 3) -> str | None:
    for attempt in range(1, retries + 1):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read().decode("utf-8", errors="replace")
        except urllib.error.HTTPError as e:
            if e.code in (402, 403):
                print(f"   [warn] HTTP {e.code} on {url[:100]} -> skipping")
                return None
            if attempt == retries:
                print(f"   [warn] HTTP {e.code} after {retries} tries: {url[:100]}")
                return None
            time.sleep(1.5 * attempt + (2.0 if e.code == 429 else 0.0))
        except (urllib.error.URLError, TimeoutError) as e:
            if attempt == retries:
                print(f"   [warn] Network error after {retries} tries: {url[:100]} -> {e}")
                return None
            time.sleep(1.5 * attempt)
    return None


def fetch_json(url: str, timeout: int = 25, retries: int = 3) -> dict[str, Any] | None:
    raw = fetch_text(url, timeout=timeout, retries=retries)
    if not raw:
        return None
    try:
        return json.loads(raw)
    except json.JSONDecodeError as e:
        print(f"   [warn] JSON decode error for {url[:90]}: {e}")
        return None


def is_cached_nonempty(path: Path, key: str) -> bool:
    if not path.exists() or path.stat().st_size < 100:
        return False
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return bool(data.get(key))
    except Exception:
        return False


def _extract_or_val(content: dict[str, Any], key: str) -> Any:
    val = content.get(key)
    if isinstance(val, dict) and "value" in val:
        return val["value"]
    return val


# ---------------------------------------------------------------------------
# 1. OpenReview API v2 (CoRL / ICLR / NeurIPS / ICML / RSS / ICRA accepted)
# ---------------------------------------------------------------------------

def harvest_openreview(force: bool = False) -> int:
    out_path = RAW_DIR / "openreview_humanoid_papers.json"
    if not force and is_cached_nonempty(out_path, "papers"):
        cnt = len(json.loads(out_path.read_text(encoding="utf-8"))["papers"])
        print(f"  [skip cached] {out_path.name} ({cnt} papers)")
        return cnt

    queries = [
        "humanoid robot",
        "humanoid locomotion",
        "humanoid whole-body control",
        "humanoid manipulation",
        "vision-language-action",
        "bipedal locomotion reinforcement learning",
        "dexterous robotic hand",
        "humanoid teleoperation",
        "sim-to-real humanoid",
        "embodied world model robot",
    ]
    print("\n[1/4] Harvesting OpenReview API v2 (accepted conferences & workshops)...")
    seen_ids: set[str] = set()
    seen_titles: set[str] = set()
    papers: list[dict[str, Any]] = []

    for q in queries:
        url = (
            "https://api2.openreview.net/notes/search?"
            + urllib.parse.urlencode({"term": q, "limit": "50", "source": "forum"})
        )
        data = fetch_json(url, timeout=25)
        if not data:
            time.sleep(0.5)
            continue
        notes = data.get("notes") or []
        kept_q = 0
        for n in notes:
            fid = (n.get("forum") or n.get("id") or "").strip()
            if not fid or fid in seen_ids:
                continue
            content = n.get("content") or {}
            title = re.sub(r"\s+", " ", str(_extract_or_val(content, "title") or "")).strip()
            venue = re.sub(r"\s+", " ", str(_extract_or_val(content, "venue") or "")).strip()
            if not title or not venue:
                continue
            vl = venue.lower()
            if any(sk in vl for sk in SKIP_OPENREVIEW_VENUE):
                continue
            if not is_humanoid_robotics_relevant(title, venue):
                continue
            tn = norm_title(title)
            if tn in seen_titles:
                continue
            authors_raw = _extract_or_val(content, "authors") or []
            authors = [str(a).strip() for a in authors_raw if str(a).strip()][:8]
            ts_ms = n.get("pdate") or n.get("cdate") or n.get("tcdate")
            pub_date = None
            year = None
            if isinstance(ts_ms, (int, float)) and ts_ms > 1_000_000_000_000:
                d = dt.datetime.fromtimestamp(ts_ms / 1000.0, tz=dt.timezone.utc)
                pub_date = d.strftime("%Y-%m-%d")
                year = d.year
            # Override year from venue string if clearly newer/more exact (e.g. "CoRL 2025")
            ym = re.search(r"\b(201\d|202\d)\b", venue)
            if ym and not year:
                year = int(ym.group(1))
            seen_ids.add(fid)
            seen_titles.add(tn)
            papers.append({
                "id": fid,
                "title": title,
                "authors": authors,
                "venue": venue,
                "year": year,
                "published_date": pub_date,
                "url": f"https://openreview.net/forum?id={fid}",
                "query": q,
            })
            kept_q += 1
        print(f"   OpenReview '{q}': {len(notes)} raw -> {kept_q} kept")
        time.sleep(0.5)

    payload = {
        "source": "OpenReview API v2",
        "harvested_at": dt.datetime.now(tz=dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "count": len(papers),
        "papers": papers,
    }
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"  -> saved {out_path.name}: {len(papers)} accepted papers")
    return len(papers)


# ---------------------------------------------------------------------------
# 2. Crossref REST API (peer-reviewed journals & conference proceedings)
# ---------------------------------------------------------------------------

def harvest_crossref(force: bool = False) -> int:
    out_path = RAW_DIR / "crossref_humanoid_papers.json"
    if not force and is_cached_nonempty(out_path, "papers"):
        cnt = len(json.loads(out_path.read_text(encoding="utf-8"))["papers"])
        print(f"  [skip cached] {out_path.name} ({cnt} papers)")
        return cnt

    queries = [
        ("humanoid robot", "journal-article", "2020-01-01"),
        ("bipedal locomotion robot", "journal-article", "2020-01-01"),
        ("whole-body control humanoid", "journal-article", "2020-01-01"),
        ("dexterous robotic hand", "journal-article", "2020-01-01"),
        ("vision-language-action robot", "journal-article", "2022-01-01"),
        ("tactile robotic hand", "journal-article", "2020-01-01"),
        ("humanoid robot actuator", "journal-article", "2020-01-01"),
        ("humanoid robot safety", "journal-article", "2020-01-01"),
        ("humanoid robot", "proceedings-article", "2021-01-01"),
        ("bipedal locomotion humanoid", "proceedings-article", "2021-01-01"),
        ("whole-body control humanoid", "proceedings-article", "2021-01-01"),
        ("vision-language-action robot", "proceedings-article", "2023-01-01"),
    ]
    print("\n[2/4] Harvesting Crossref REST API (journals & proceedings, excluding SSRN/preprints)...")
    seen_dois: set[str] = set()
    seen_titles: set[str] = set()
    papers: list[dict[str, Any]] = []

    for q, work_type, from_date in queries:
        params = {
            "query.title": q,
            "filter": f"type:{work_type},from-pub-date:{from_date}",
            "rows": "60",
            "sort": "is-referenced-by-count",
            "order": "desc",
            "select": "DOI,title,container-title,author,published,published-print,published-online,is-referenced-by-count,type,URL",
        }
        url = f"https://api.crossref.org/works?{urllib.parse.urlencode(params)}"
        data = fetch_json(url, timeout=25)
        if not data:
            time.sleep(0.4)
            continue
        items = (data.get("message") or {}).get("items") or []
        kept_q = 0
        for it in items:
            doi = str(it.get("DOI") or "").strip()
            if not doi:
                continue
            doi_key = doi.lower()
            if doi_key in seen_dois:
                continue
            titles = it.get("title") or []
            title = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", str(titles[0] if titles else "")))).strip()
            ct = it.get("container-title") or []
            venue = re.sub(r"\s+", " ", html.unescape(str(ct[0] if ct else ""))).strip()
            if not title or not venue:
                continue
            vl = venue.lower()
            if any(sk in vl for sk in SKIP_CROSSREF_VENUES) or "10.2139/ssrn" in doi_key:
                continue
            if not is_humanoid_robotics_relevant(title, venue):
                continue
            tn = norm_title(title)
            if tn in seen_titles:
                continue
            date_parts = (
                (it.get("published") or {}).get("date-parts")
                or (it.get("published-print") or {}).get("date-parts")
                or (it.get("published-online") or {}).get("date-parts")
                or []
            )
            year = None
            pub_date = None
            if date_parts and isinstance(date_parts[0], list) and date_parts[0]:
                dp = date_parts[0]
                if isinstance(dp[0], int):
                    year = dp[0]
                    if len(dp) >= 3:
                        pub_date = f"{dp[0]:04d}-{int(dp[1]):02d}-{int(dp[2]):02d}"
                    elif len(dp) == 2:
                        pub_date = f"{dp[0]:04d}-{int(dp[1]):02d}-01"
                    else:
                        pub_date = f"{dp[0]:04d}-01-01"
            authors: list[str] = []
            for a in (it.get("author") or [])[:8]:
                given = str(a.get("given") or "").strip()
                family = str(a.get("family") or "").strip()
                full = f"{given} {family}".strip() or str(a.get("name") or "").strip()
                if full:
                    authors.append(full)
            cites = it.get("is-referenced-by-count")
            seen_dois.add(doi_key)
            seen_titles.add(tn)
            papers.append({
                "doi": doi,
                "title": title,
                "year": year,
                "published_date": pub_date,
                "citations": int(cites) if isinstance(cites, int) else 0,
                "venue": venue,
                "authors": authors,
                "url": f"https://doi.org/{doi}",
                "type": work_type,
            })
            kept_q += 1
        print(f"   Crossref [{work_type[:4]}] '{q}': {len(items)} raw -> {kept_q} kept")
        time.sleep(0.35)

    payload = {
        "source": "Crossref REST API",
        "harvested_at": dt.datetime.now(tz=dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "count": len(papers),
        "papers": papers,
    }
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"  -> saved {out_path.name}: {len(papers)} peer-reviewed papers")
    return len(papers)


# ---------------------------------------------------------------------------
# 3. Expanded OpenAlex Humanoid Works (2022-2026)
# ---------------------------------------------------------------------------

def harvest_openalex_expanded(force: bool = False) -> int:
    out_path = RAW_DIR / "openalex_humanoid_expanded.json"
    if not force and is_cached_nonempty(out_path, "results"):
        cnt = len(json.loads(out_path.read_text(encoding="utf-8"))["results"])
        print(f"  [skip cached] {out_path.name} ({cnt} works)")
        return cnt

    select = "id,display_name,publication_year,publication_date,cited_by_count,doi,open_access,primary_location,authorships"
    query_specs = [
        ('title_and_abstract.search:"humanoid robot",publication_year:2025-2026', "cited_by_count:desc", 150),
        ('title_and_abstract.search:"humanoid robot",publication_year:2025-2026', "publication_date:desc", 150),
        ('title_and_abstract.search:"humanoid" "whole-body",publication_year:2022-2026', "cited_by_count:desc", 150),
        ('title_and_abstract.search:"humanoid" "teleoperation",publication_year:2022-2026', "cited_by_count:desc", 150),
        ('title_and_abstract.search:"loco-manipulation",publication_year:2022-2026', "cited_by_count:desc", 150),
        ('title_and_abstract.search:"dexterous hand" "robot",publication_year:2023-2026', "cited_by_count:desc", 150),
        ('title_and_abstract.search:"vision-language-action",publication_year:2025-2026', "cited_by_count:desc", 150),
        ('title_and_abstract.search:"sim-to-real" "humanoid",publication_year:2022-2026', "cited_by_count:desc", 150),
    ]
    print("\n[3/4] Harvesting expanded OpenAlex humanoid works (2022-2026)...")
    seen: dict[str, dict[str, Any]] = {}
    for filt, sort, per_page in query_specs:
        params = {
            "filter": filt,
            "sort": sort,
            "per-page": str(per_page),
            "select": select,
        }
        url = f"https://api.openalex.org/works?{urllib.parse.urlencode(params)}"
        data = fetch_json(url, timeout=25)
        if not data:
            time.sleep(0.5)
            continue
        rows = data.get("results") or []
        added = 0
        for w in rows:
            wid = w.get("id")
            if wid and wid not in seen:
                title = str(w.get("display_name") or "")
                if is_humanoid_robotics_relevant(title):
                    seen[wid] = w
                    added += 1
        print(f"   OpenAlex ({sort.split(':')[0]}) '{filt[:48]}...': {len(rows)} raw -> +{added}")
        time.sleep(0.45)

    payload = {
        "source": "OpenAlex Works API (expanded)",
        "harvested_at": dt.datetime.now(tz=dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "count": len(seen),
        "results": list(seen.values()),
    }
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"  -> saved {out_path.name}: {len(seen)} unique works")
    return len(seen)


# ---------------------------------------------------------------------------
# 4. Expanded arXiv cs.RO Recent Harvest
# ---------------------------------------------------------------------------

def harvest_arxiv_expanded(force: bool = False) -> int:
    out_path = RAW_DIR / "arxiv_humanoid_expanded.json"
    if not force and is_cached_nonempty(out_path, "papers"):
        cnt = len(json.loads(out_path.read_text(encoding="utf-8"))["papers"])
        print(f"  [skip cached] {out_path.name} ({cnt} papers)")
        return cnt

    queries = [
        "cat:cs.RO AND ti:humanoid",
        'cat:cs.RO AND (ti:"whole-body" OR ti:"loco-manipulation")',
        'cat:cs.RO AND ti:"vision-language-action"',
        "cat:cs.RO AND (ti:dexterous AND abs:hand)",
    ]
    ns = {
        "atom": "http://www.w3.org/2005/Atom",
        "arxiv": "http://arxiv.org/schemas/atom",
    }
    print("\n[4/4] Harvesting expanded arXiv cs.RO recent papers...")
    seen_ids: set[str] = set()
    papers: list[dict[str, Any]] = []

    for q in queries:
        params = {
            "search_query": q,
            "start": "0",
            "max_results": "120",
            "sortBy": "submittedDate",
            "sortOrder": "descending",
        }
        url = f"https://export.arxiv.org/api/query?{urllib.parse.urlencode(params)}"
        xml_text = fetch_text(url, timeout=30)
        if not xml_text:
            time.sleep(3.2)
            continue
        added = 0
        try:
            root = ET.fromstring(xml_text)
        except ET.ParseError as e:
            print(f"   [warn] XML parse error for '{q}': {e}")
            time.sleep(3.2)
            continue
        for entry in root.findall("atom:entry", ns):
            id_url = (entry.findtext("atom:id", "", ns) or "").strip()
            aid = id_url.rsplit("/abs/", 1)[-1] if "/abs/" in id_url else id_url
            base_aid = re.sub(r"v\d+$", "", aid)
            if not base_aid or base_aid in seen_ids:
                continue
            title = re.sub(r"\s+", " ", (entry.findtext("atom:title", "", ns) or "")).strip()
            if not title or not is_humanoid_robotics_relevant(title):
                continue
            authors = [
                re.sub(r"\s+", " ", (a.findtext("atom:name", "", ns) or "")).strip()
                for a in entry.findall("atom:author", ns)
            ]
            authors = [a for a in authors if a][:8]
            published = (entry.findtext("atom:published", "", ns) or "").strip()
            comment = (entry.findtext("arxiv:comment", "", ns) or "").strip() or None
            jref = (entry.findtext("arxiv:journal_ref", "", ns) or "").strip() or None
            doi = (entry.findtext("arxiv:doi", "", ns) or "").strip() or None
            seen_ids.add(base_aid)
            papers.append({
                "id": aid,
                "title": title,
                "authors": authors,
                "published": published,
                "pdf_url": f"https://arxiv.org/pdf/{aid}",
                "comment": comment,
                "journal_ref": jref,
                "doi": doi,
            })
            added += 1
        print(f"   arXiv '{q}': +{added} papers")
        time.sleep(3.2)

    payload = {
        "source": "arXiv API (cs.RO expanded)",
        "harvested_at": dt.datetime.now(tz=dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "count": len(papers),
        "papers": papers,
    }
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"  -> saved {out_path.name}: {len(papers)} papers")
    return len(papers)


def main() -> None:
    parser = argparse.ArgumentParser(description="Harvest humanoid robotics papers from OpenReview, Crossref, OpenAlex, and arXiv (no API keys required).")
    parser.add_argument("--force", action="store_true", help="Re-fetch even if cached JSON files already exist.")
    args = parser.parse_args()

    t0 = time.time()
    n_or = harvest_openreview(force=args.force)
    n_cr = harvest_crossref(force=args.force)
    n_oa = harvest_openalex_expanded(force=args.force)
    n_ax = harvest_arxiv_expanded(force=args.force)
    elapsed = time.time() - t0

    print("\n=== MULTI-SOURCE PAPER HARVEST SUMMARY ===")
    print(f"  OpenReview (accepted) : {n_or:4d} papers")
    print(f"  Crossref (peer-rev.)  : {n_cr:4d} papers")
    print(f"  OpenAlex (expanded)   : {n_oa:4d} works")
    print(f"  arXiv cs.RO (exp.)    : {n_ax:4d} papers")
    print(f"  Elapsed               : {elapsed:.1f}s")


if __name__ == "__main__":
    main()
