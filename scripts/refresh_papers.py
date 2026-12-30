#!/usr/bin/env python3
"""Reproducible CLI wrapper to refresh OpenAlex & arXiv raw data and rebuild datasets.

Requires `uv` on PATH and the literature-search-openalex / literature-search-arxiv skill scripts.
Optional environment variable:
  OPENALEX_API_KEY  (raises OpenAlex rate limit from shared IP $0.10/day to personal $1/day)
"""

from __future__ import annotations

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


def run_to_file(cmd: list[str], out_path: Path, env: dict[str, str]) -> None:
    print(f"-> Running: {' '.join(cmd[:6])} ... > {out_path.name}")
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=sys.stderr, env=env, check=True, text=True)
    out_path.write_text(res.stdout, encoding="utf-8")


def main() -> None:
    RAW.mkdir(parents=True, exist_ok=True)
    openalex_cli = Path(os.environ.get("OPENALEX_CLI", str(DEFAULT_OPENALEX_CLI)))
    arxiv_cli = Path(os.environ.get("ARXIV_CLI", str(DEFAULT_ARXIV_CLI)))
    env = os.environ.copy()

    if not openalex_cli.exists() or not arxiv_cli.exists():
        print("ERROR: OpenAlex or arXiv skill CLI not found. Set OPENALEX_CLI / ARXIV_CLI env vars.", file=sys.stderr)
        sys.exit(1)

    oa = ["uv", "run", str(openalex_cli)]
    if env.get("OPENALEX_API_KEY"):
        oa += ["--api-key", env["OPENALEX_API_KEY"]]

    # 1. Country & institution aggregations
    run_to_file(
        oa + ["filter", "works", "--filter", "topics.id:T10879,publication_year:2020-2026", "--group-by", "authorships.institutions.country_code"],
        RAW / "openalex_locomotion_by_country.json",
        env,
    )
    run_to_file(
        oa + ["filter", "works", "--filter", "topics.id:T10653,publication_year:2020-2026", "--group-by", "authorships.institutions.country_code"],
        RAW / "openalex_manipulation_by_country.json",
        env,
    )
    run_to_file(
        oa + ["filter", "works", "--search", "humanoid robot", "--filter", "publication_year:2020-2026", "--group-by", "authorships.institutions.country_code"],
        RAW / "openalex_humanoid_by_country.json",
        env,
    )
    run_to_file(
        oa + ["filter", "works", "--search", "humanoid robot", "--filter", "publication_year:2020-2026", "--group-by", "authorships.institutions.id"],
        RAW / "openalex_humanoid_top_institutions.json",
        env,
    )
    run_to_file(
        oa + ["filter", "works", "--filter", "topics.id:T10879,publication_year:2020-2026", "--group-by", "authorships.institutions.id"],
        RAW / "openalex_locomotion_top_institutions.json",
        env,
    )

    # 2. Top-cited works with full authorships
    select_fields = "id,doi,display_name,publication_year,publication_date,cited_by_count,primary_location,open_access,authorships,topics"
    run_to_file(
        oa + ["filter", "works", "--search", "humanoid robot", "--filter", "publication_year:2021-2026", "--sort", "cited_by_count:desc", "--per-page", "50", "--select", select_fields],
        RAW / "openalex_humanoid_top_cited.json",
        env,
    )
    run_to_file(
        oa + ["filter", "works", "--search", "bipedal locomotion reinforcement learning humanoid", "--filter", "publication_year:2022-2026", "--sort", "cited_by_count:desc", "--per-page", "50", "--select", select_fields],
        RAW / "openalex_bipedal_rl_top.json",
        env,
    )
    run_to_file(
        oa + ["filter", "works", "--search", "vision language action robot manipulation", "--filter", "publication_year:2023-2026", "--sort", "cited_by_count:desc", "--per-page", "40", "--select", select_fields],
        RAW / "openalex_vla_top.json",
        env,
    )

    # 3. Extract top 100 institution IDs & batch-fetch coordinates
    inst_ids: Counter[str] = Counter()
    for name in ["openalex_humanoid_top_institutions.json", "openalex_locomotion_top_institutions.json"]:
        d = json.loads((RAW / name).read_text(encoding="utf-8"))
        for row in d.get("group_by", [])[:45]:
            k = (row.get("key") or "").split("/")[-1]
            if k.startswith("I"):
                inst_ids[k] += int(row.get("count", 1))
    for name in ["openalex_humanoid_top_cited.json", "openalex_bipedal_rl_top.json", "openalex_vla_top.json"]:
        d = json.loads((RAW / name).read_text(encoding="utf-8"))
        for w in d.get("results", []):
            for a in w.get("authorships", []):
                for inst in a.get("institutions", []):
                    k = (inst.get("id") or "").split("/")[-1]
                    if k.startswith("I"):
                        inst_ids[k] += 5
    inst_ids["I63966007"] = max(inst_ids["I63966007"], 999999)
    top100 = [k for k, _ in inst_ids.most_common(100)]
    inst_select = "id,ror,display_name,country_code,type,geo,works_count,cited_by_count,homepage_url"
    run_to_file(
        oa + ["filter", "institutions", "--filter", f"id:{'|'.join(top100[:50])}", "--per-page", "50", "--select", inst_select],
        RAW / "openalex_institutions_batch1.json",
        env,
    )
    run_to_file(
        oa + ["filter", "institutions", "--filter", f"id:{'|'.join(top100[50:100])}", "--per-page", "50", "--select", inst_select],
        RAW / "openalex_institutions_batch2.json",
        env,
    )

    # 4. arXiv cutting-edge cs.RO preprints (respecting 3s minimum pause)
    run_to_file(
        ["uv", "run", str(arxiv_cli), "--query", 'cat:cs.RO AND (ti:humanoid OR ti:bipedal)', "--max_results", "30", "--sort_by", "submittedDate", "--sort_order", "descending"],
        RAW / "arxiv_humanoid_recent.json",
        env,
    )
    time.sleep(3)
    run_to_file(
        ["uv", "run", str(arxiv_cli), "--query", 'cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)', "--max_results", "25", "--sort_by", "submittedDate", "--sort_order", "descending"],
        RAW / "arxiv_wbc_vla_recent.json",
        env,
    )

    # 5. Rebuild structured datasets & GeoJSON
    subprocess.run([sys.executable, str(ROOT / "scripts" / "build_research_datasets.py")], check=True)
    subprocess.run([sys.executable, str(ROOT / "scripts" / "validate_data.py")], check=True)


if __name__ == "__main__":
    main()
