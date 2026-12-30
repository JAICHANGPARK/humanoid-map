#!/usr/bin/env python3
"""Harvest real peer-reviewed humanoid robotics papers from IEEE & Tier-1 venues via OpenAlex API.

Saves compact raw JSON snapshots into data/raw/openalex_venue_*.json:
  - openalex_venue_ieee_humanoids.json  (IEEE-RAS Humanoids, S4363608580)
  - openalex_venue_ieee_tro.json        (IEEE Transactions on Robotics, S144620930)
  - openalex_venue_ieee_ral.json        (IEEE Robotics and Automation Letters, S4210169774)
  - openalex_venue_ieee_icra.json       (IEEE ICRA, S4210217939)
  - openalex_venue_ieee_iros.json       (IEEE/RSJ IROS, S4393918188)
  - openalex_venue_science_robotics.json (Science Robotics, S4210213233)
  - openalex_venue_ijrr.json            (IJRR, S73484101)
  - openalex_venue_corl_rss.json        (CoRL S4306506823 & RSS S4306420803)

Uses only Python 3 standard library. Zero fabricated records.
"""

from __future__ import annotations

import json
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "data" / "raw"
RAW_DIR.mkdir(parents=True, exist_ok=True)

BASE = "https://api.openalex.org/works"
SELECT = "id,display_name,publication_year,publication_date,cited_by_count,doi,open_access,primary_location,authorships"
HEADERS = {"User-Agent": "humanoid-map/1.0 (mailto:research@humanoid-map.local)"}


def fetch_works(filt: str, sort: str, per_page: int, retries: int = 3) -> list[dict[str, Any]]:
    params = {
        "filter": filt,
        "sort": sort,
        "per-page": str(per_page),
        "select": SELECT,
    }
    url = f"{BASE}?{urllib.parse.urlencode(params)}"
    for attempt in range(1, retries + 1):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=25) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                return data.get("results") or []
        except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError) as e:
            if attempt == retries:
                print(f"  WARN failed after {retries} attempts: {filt} -> {e}")
                return []
            time.sleep(1.5 * attempt)
    return []


def merge_and_save(filename: str, query_specs: list[tuple[str, str, int]]) -> int:
    seen: dict[str, dict[str, Any]] = {}
    for filt, sort, per_page in query_specs:
        rows = fetch_works(filt, sort, per_page)
        for w in rows:
            wid = w.get("id")
            if wid and wid not in seen:
                seen[wid] = w
        time.sleep(0.35)

    out_path = RAW_DIR / filename
    payload = {
        "source": "OpenAlex Works API",
        "queries": [{"filter": f, "sort": s, "per_page": n} for f, s, n in query_specs],
        "count": len(seen),
        "results": list(seen.values()),
    }
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"  {filename:38s}: {len(seen):4d} works")
    return len(seen)


def main() -> None:
    print("Harvesting IEEE & Tier-1 robotics venue papers from OpenAlex...")
    total = 0

    # 1. IEEE-RAS Humanoids (top cited + newest)
    total += merge_and_save(
        "openalex_venue_ieee_humanoids.json",
        [
            ("primary_location.source.id:S4363608580,publication_year:2015-2026", "cited_by_count:desc", 150),
            ("primary_location.source.id:S4363608580,publication_year:2023-2026", "publication_date:desc", 100),
        ],
    )

    # 2. IEEE Transactions on Robotics (T-RO)
    total += merge_and_save(
        "openalex_venue_ieee_tro.json",
        [
            ("primary_location.source.id:S144620930,title_and_abstract.search:humanoid|bipedal|legged|dexterous,publication_year:2015-2026", "cited_by_count:desc", 120),
        ],
    )

    # 3. IEEE Robotics and Automation Letters (RA-L)
    total += merge_and_save(
        "openalex_venue_ieee_ral.json",
        [
            ("primary_location.source.id:S4210169774,title_and_abstract.search:humanoid|bipedal|whole-body|dexterous,publication_year:2018-2026", "cited_by_count:desc", 150),
        ],
    )

    # 4. IEEE ICRA
    total += merge_and_save(
        "openalex_venue_ieee_icra.json",
        [
            ("primary_location.source.id:S4210217939,title_and_abstract.search:humanoid|bipedal|whole-body,publication_year:2018-2026", "cited_by_count:desc", 150),
        ],
    )

    # 5. IEEE/RSJ IROS
    total += merge_and_save(
        "openalex_venue_ieee_iros.json",
        [
            ("primary_location.source.id:S4393918188,title_and_abstract.search:humanoid|bipedal|whole-body,publication_year:2018-2026", "cited_by_count:desc", 150),
        ],
    )

    # 6. Science Robotics
    total += merge_and_save(
        "openalex_venue_science_robotics.json",
        [
            ("primary_location.source.id:S4210213233,publication_year:2017-2026", "cited_by_count:desc", 100),
        ],
    )

    # 7. IJRR
    total += merge_and_save(
        "openalex_venue_ijrr.json",
        [
            ("primary_location.source.id:S73484101,title_and_abstract.search:humanoid|bipedal|legged|manipulation,publication_year:2015-2026", "cited_by_count:desc", 100),
        ],
    )

    # 8. CoRL & RSS
    total += merge_and_save(
        "openalex_venue_corl_rss.json",
        [
            ("primary_location.source.id:S4306506823|S4306420803,title_and_abstract.search:humanoid|bipedal|manipulation|locomotion,publication_year:2018-2026", "cited_by_count:desc", 120),
        ],
    )

    print(f"Done. Total raw venue-targeted works harvested: {total}")


if __name__ == "__main__":
    main()
