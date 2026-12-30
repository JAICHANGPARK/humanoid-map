#!/usr/bin/env python3
"""Build map-ready JSON and GeoJSON datasets from raw OpenAlex/arXiv harvests and curated datasets.

Uses only Python 3 standard library.
Outputs:
  - data/institutions.json
  - data/papers.json
  - data/countries.json (enriched in place with live OpenAlex paper counts & investment sums)
  - data/geo/institutions.geojson
  - data/geo/countries.geojson
  - data/geo/robots_and_companies.geojson
  - data/geo/global_all_layers.geojson
"""

from __future__ import annotations

import json
from collections import defaultdict
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
RAW_DIR = DATA_DIR / "raw"
GEO_DIR = DATA_DIR / "geo"

# Curated landmark humanoid & legged robotics labs linked by OpenAlex institution short ID
CURATED_LABS: dict[str, dict[str, Any]] = {
    "I63966007": {
        "notable_labs": ["MIT Biomimetic Robotics Lab", "CSAIL"],
        "notable_researchers": ["Sangbae Kim", "Russ Tedrake", "Pulkit Agrawal"],
    },
    "I74973139": {
        "notable_labs": ["CMU Robotics Institute", "LeCAR Lab"],
        "notable_researchers": ["Guanya Shi", "Deepak Pathak", "Koushil Sreenath (alumnus)", "Howie Choset"],
    },
    "I95457486": {
        "notable_labs": ["Hybrid Robotics Lab", "BAIR"],
        "notable_researchers": ["Koushil Sreenath", "Sergey Levine", "Pieter Abbeel", "Jitendra Malik"],
    },
    "I97018004": {
        "notable_labs": ["IRIS Lab", "The Movement Lab (TML)", "Stanford AI Lab"],
        "notable_researchers": ["Chelsea Finn", "Karen Liu", "Shuran Song", "Monroe Kennedy III"],
    },
    "I35440088": {
        "notable_labs": ["Robotic Systems Lab (RSL)", "ETH AI Center"],
        "notable_researchers": ["Marco Hutter", "Stelian Coros"],
    },
    "I5124864": {
        "notable_labs": ["LASA", "Create Lab", "BioRob"],
        "notable_researchers": ["Aude Billard", "Auke Ijspeert"],
    },
    "I99065089": {
        "notable_labs": ["Institute for Interdisciplinary Information Sciences (IIIS)", "Dept. of Automation"],
        "notable_researchers": ["Huazhe Xu", "Hang Zhao", "Jianyu Chen"],
    },
    "I20231570": {
        "notable_labs": ["Center for Frontier Computing Research", "Embodied AI Lab"],
        "notable_researchers": ["He Wang", "Song-Chun Zhu"],
    },
    "I183067930": {
        "notable_labs": ["Machine Vision & Intelligence", "Shanghai AI Lab collab"],
        "notable_researchers": ["Cewu Lu", "Hongyang Li"],
    },
    "I157485424": {
        "notable_labs": ["HUBO Lab (Humanoid Robot Research Center)", "DRCD Lab"],
        "notable_researchers": ["Jun-Ho Oh", "Hae-Won Park", "Jemin Hwangbo"],
    },
    "I139264467": {
        "notable_labs": ["DYROS (Dynamic Robotic Systems Lab)"],
        "notable_researchers": ["Jaeheung Park", "Frank C. Park"],
    },
    "I74801974": {
        "notable_labs": ["JSK Lab (Jouhou System Kougaku)"],
        "notable_researchers": ["Masayuki Inaba", "Kei Okada", "Kunihiko Suzuki"],
    },
    "I150744194": {
        "notable_labs": ["Humanoid Robotics Institute (HRI)"],
        "notable_researchers": ["Atsuo Takanishi"],
    },
    "I62916508": {
        "notable_labs": ["Munich Institute of Robotics and Machine Intelligence (MIRMI)"],
        "notable_researchers": ["Sami Haddadin", "Gordon Cheng"],
    },
    "I1294671590": {
        "notable_labs": ["LAAS-CNRS (Gepetto Team)"],
        "notable_researchers": ["Nicolas Mansard", "Justin Carpentier (Inria)"],
    },
    "I98358874": {
        "notable_labs": ["Cognitive Robotics / Delft Robotics Institute"],
        "notable_researchers": ["Jens Kober", "Cosimo Della Santina"],
    },
    "I165932596": {
        "notable_labs": ["Control and Simulation Lab", "Advanced Robotics Centre"],
        "notable_researchers": ["Marcelo H. Ang Jr."],
    },
    "I172675005": {
        "notable_labs": ["Robotic Research Centre (RRC)"],
        "notable_researchers": ["Pham Quang Cuong"],
    },
    "I98677209": {
        "notable_labs": ["Statistical Machine Learning and Motor Control Group"],
        "notable_researchers": ["Sethu Vijayakumar"],
    },
}

# Landmark seminal & flagship papers curated to anchor historical timeline (ZMP -> QDD/MPC -> RL -> VLA)
CURATED_LANDMARK_PAPERS: list[dict[str, Any]] = [
    {
        "id": "curated-mit-cheetah-mpc-2018",
        "title": "Dynamic Locomotion in the MIT Cheetah 3 Through Convex Model-Predictive Control",
        "year": 2018,
        "published_date": "2018-10-01",
        "citations": 1400,
        "url": "https://doi.org/10.1109/IROS.2018.8594448",
        "doi": "10.1109/IROS.2018.8594448",
        "arxiv_id": None,
        "category": "quadruped_qdd_mpc",
        "authors": ["Jared Di Carlo", "Patrick M. Wensing", "Benjamin Katz", "Gerardo Bledt", "Sangbae Kim"],
        "institution_ids": ["I63966007"],
        "country_codes": ["US"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-mini-cheetah-2019",
        "title": "Mini Cheetah: A Platform for Pushing the Limits of Dynamic Quadruped Control",
        "year": 2019,
        "published_date": "2019-05-01",
        "citations": 950,
        "url": "https://doi.org/10.1109/ICRA.2019.8793865",
        "doi": "10.1109/ICRA.2019.8793865",
        "arxiv_id": None,
        "category": "quadruped_qdd_mpc",
        "authors": ["Benjamin Katz", "Jared Di Carlo", "Sangbae Kim"],
        "institution_ids": ["I63966007"],
        "country_codes": ["US"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-eth-anymal-rl-2019",
        "title": "Learning agile and dynamic motor skills for legged robots",
        "year": 2019,
        "published_date": "2019-01-16",
        "citations": 1800,
        "url": "https://doi.org/10.1126/scirobotics.aau5872",
        "doi": "10.1126/scirobotics.aau5872",
        "arxiv_id": "1901.08652",
        "category": "bipedal_rl_locomotion",
        "authors": ["Jemin Hwangbo", "Joonho Lee", "Alexey Dosovitskiy", "Dario Bellicoso", "Vassilios Tsounis", "Vladlen Koltun", "Marco Hutter"],
        "institution_ids": ["I35440088", "I157485424"],
        "country_codes": ["CH", "KR"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-kaist-hound-2023",
        "title": "HOUND: A High-Speed Quadruped Robot with Mixed-Integer Actuator Optimization",
        "year": 2023,
        "published_date": "2023-12-01",
        "citations": 50,
        "url": "https://arxiv.org/abs/2312.16368",
        "doi": None,
        "arxiv_id": "2312.16368",
        "category": "quadruped_qdd_mpc",
        "authors": ["Young-Ha Shin", "Seungwoo Hong", "Sangwoo Woo", "Jonghun Choe", "Harim Son", "Gisu Kim", "Joon-Ha Kim", "Kangkyu Lee", "Juyong Lee", "Hae-Won Park"],
        "institution_ids": ["I157485424"],
        "country_codes": ["KR"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-oxe-2023",
        "title": "Open X-Embodiment: Robotic Learning Datasets and RT-X Models",
        "year": 2023,
        "published_date": "2023-10-13",
        "citations": 1200,
        "url": "https://arxiv.org/abs/2310.08864",
        "doi": None,
        "arxiv_id": "2310.08864",
        "category": "vla_embodied_ai",
        "authors": ["Open X-Embodiment Collaboration"],
        "institution_ids": ["I1291425158", "I97018004", "I95457486", "I74973139"],
        "country_codes": ["US", "GB", "DE", "JP", "KR"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-openvla-2024",
        "title": "OpenVLA: An Open-Source Vision-Language-Action Model",
        "year": 2024,
        "published_date": "2024-06-13",
        "citations": 650,
        "url": "https://arxiv.org/abs/2406.09246",
        "doi": None,
        "arxiv_id": "2406.09246",
        "category": "vla_embodied_ai",
        "authors": ["Moo Jin Kim", "Karl Pertsch", "Siddharth Karamcheti", "Ted Xiao", "Chelsea Finn", "Sergey Levine"],
        "institution_ids": ["I97018004", "I95457486"],
        "country_codes": ["US"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-pi0-2024",
        "title": "pi0: A Vision-Language-Action Flow Model for General Robot Control",
        "year": 2024,
        "published_date": "2024-10-31",
        "citations": 450,
        "url": "https://arxiv.org/abs/2410.24164",
        "doi": None,
        "arxiv_id": "2410.24164",
        "category": "vla_embodied_ai",
        "authors": ["Kevin Black", "Noah Brown", "Danny Driess", "Chelsea Finn", "Sergey Levine"],
        "institution_ids": ["I95457486", "I97018004"],
        "country_codes": ["US"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-humanplus-2024",
        "title": "HumanPlus: Humanoid Shadowing and Imitation from Humans",
        "year": 2024,
        "published_date": "2024-06-14",
        "citations": 180,
        "url": "https://arxiv.org/abs/2406.10454",
        "doi": None,
        "arxiv_id": "2406.10454",
        "category": "humanoid_wbc_teleop",
        "authors": ["Zipeng Fu", "Qingqing Zhao", "Qi Wu", "Gordon Wetzstein", "Chelsea Finn"],
        "institution_ids": ["I97018004"],
        "country_codes": ["US"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-omnih2o-2024",
        "title": "OmniH2O: Universal and Dexterous Human-to-Humanoid Whole-Body Teleoperation and Learning",
        "year": 2024,
        "published_date": "2024-06-13",
        "citations": 160,
        "url": "https://arxiv.org/abs/2406.08858",
        "doi": None,
        "arxiv_id": "2406.08858",
        "category": "humanoid_wbc_teleop",
        "authors": ["Tairan He", "Zhengyi Luo", "Xuewen He", "Wenli Xiao", "Chong Zhang", "Weinan Zhang", "Kris Kitani", "Changliu Liu", "Guanya Shi"],
        "institution_ids": ["I74973139", "I183067930"],
        "country_codes": ["US", "CN"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-asap-2025",
        "title": "ASAP: Aligning Simulation and Real-World Physics for Learning Agile Humanoid Whole-Body Skills",
        "year": 2025,
        "published_date": "2025-02-03",
        "citations": 90,
        "url": "https://arxiv.org/abs/2502.01143",
        "doi": None,
        "arxiv_id": "2502.01143",
        "category": "humanoid_wbc_teleop",
        "authors": ["Tairan He", "Jiawei Gao", "Wenli Xiao", "Yuanhang Zhang", "Zi Wang", "Jiashun Wang", "Zhengyi Luo", "Guanqi He", "Nikhil Sobanbabu", "Chaoyi Pan", "Zejia Yi", "Guannan Qu", "Kris Kitani", "Jessica Hodgins", "Linxi Fan", "Yuke Zhu", "Changliu Liu", "Guanya Shi"],
        "institution_ids": ["I74973139"],
        "country_codes": ["US"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-agibot-world-2025",
        "title": "AgiBot World Colosseo: A Large-scale Manipulation Platform for Scalable and Intelligent Embodied Systems",
        "year": 2025,
        "published_date": "2025-03-09",
        "citations": 70,
        "url": "https://arxiv.org/abs/2503.06669",
        "doi": None,
        "arxiv_id": "2503.06669",
        "category": "vla_embodied_ai",
        "authors": ["AgiBot World Contributors", "Hongyang Li"],
        "institution_ids": ["I183067930"],
        "country_codes": ["CN"],
        "source": "curated_landmark",
    },
    {
        "id": "curated-gr00t-n1-2025",
        "title": "GR00T N1: An Open Foundation Model for Generalist Humanoid Robots",
        "year": 2025,
        "published_date": "2025-03-18",
        "citations": 110,
        "url": "https://arxiv.org/abs/2503.14734",
        "doi": None,
        "arxiv_id": "2503.14734",
        "category": "vla_embodied_ai",
        "authors": ["NVIDIA GEAR Team", "Linxi Fan", "Yuke Zhu"],
        "institution_ids": ["I1304085615"],
        "country_codes": ["US"],
        "source": "curated_landmark",
    },
]


def load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def save_json(path: Path, data: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def short_id(openalex_url: str | None) -> str | None:
    if not openalex_url:
        return None
    return openalex_url.rstrip("/").split("/")[-1]


def parse_country_group_by(path: Path) -> dict[str, int]:
    if not path.exists():
        return {}
    data = load_json(path)
    out: dict[str, int] = {}
    for row in data.get("group_by", []):
        raw_key = row.get("key") or ""
        cc = raw_key.rstrip("/").split("/")[-1].upper()
        if len(cc) == 2 and cc.isalpha():
            out[cc] = int(row.get("count", 0))
    return out


def parse_inst_group_by(path: Path) -> dict[str, int]:
    if not path.exists():
        return {}
    data = load_json(path)
    out: dict[str, int] = {}
    for row in data.get("group_by", []):
        iid = short_id(row.get("key"))
        if iid and iid.startswith("I"):
            out[iid] = int(row.get("count", 0))
    return out


def build_institutions() -> tuple[list[dict[str, Any]], set[str]]:
    humanoid_counts = parse_inst_group_by(RAW_DIR / "openalex_humanoid_top_institutions.json")
    loco_counts = parse_inst_group_by(RAW_DIR / "openalex_locomotion_top_institutions.json")

    institutions: list[dict[str, Any]] = []
    seen_ids: set[str] = set()

    for batch_name in ["openalex_institutions_batch1.json", "openalex_institutions_batch2.json"]:
        p = RAW_DIR / batch_name
        if not p.exists():
            continue
        batch = load_json(p)
        for inst in batch.get("results", []):
            iid = short_id(inst.get("id"))
            if not iid or iid in seen_ids:
                continue
            geo = inst.get("geo") or {}
            lat = geo.get("latitude")
            lng = geo.get("longitude")
            if lat is None or lng is None:
                continue
            cc = (inst.get("country_code") or geo.get("country_code") or "").upper()
            if len(cc) != 2:
                continue
            curated = CURATED_LABS.get(iid, {})
            institutions.append({
                "openalex_id": iid,
                "ror": inst.get("ror"),
                "name": inst.get("display_name"),
                "country_code": cc,
                "city": geo.get("city") or geo.get("region") or "",
                "country_name": geo.get("country") or "",
                "lat": round(float(lat), 5),
                "lng": round(float(lng), 5),
                "type": inst.get("type") or "education",
                "humanoid_works_2020_2026": humanoid_counts.get(iid, 0),
                "locomotion_works_2020_2026": loco_counts.get(iid, 0),
                "total_works_count": int(inst.get("works_count") or 0),
                "total_cited_by_count": int(inst.get("cited_by_count") or 0),
                "notable_labs": curated.get("notable_labs", []),
                "notable_researchers": curated.get("notable_researchers", []),
                "homepage_url": inst.get("homepage_url"),
            })
            seen_ids.add(iid)

    institutions.sort(
        key=lambda x: (x["humanoid_works_2020_2026"], x["locomotion_works_2020_2026"], x["total_cited_by_count"]),
        reverse=True,
    )
    save_json(DATA_DIR / "institutions.json", institutions)
    return institutions, seen_ids


def build_papers(known_inst_ids: set[str]) -> list[dict[str, Any]]:
    papers: list[dict[str, Any]] = []
    seen_urls: set[str] = set()
    seen_titles: set[str] = set()

    # 1) Curated landmarks first
    for p in CURATED_LANDMARK_PAPERS:
        t_norm = p["title"].strip().lower()
        seen_titles.add(t_norm)
        seen_urls.add(p["url"])
        papers.append(p)

    # 2) OpenAlex top-cited works
    openalex_files = [
        ("openalex_humanoid_top_cited.json", "humanoid_general"),
        ("openalex_bipedal_rl_top.json", "bipedal_rl_locomotion"),
        ("openalex_vla_top.json", "vla_embodied_ai"),
    ]
    for fname, category in openalex_files:
        fpath = RAW_DIR / fname
        if not fpath.exists():
            continue
        payload = load_json(fpath)
        for w in payload.get("results", []):
            wid = short_id(w.get("id"))
            title = (w.get("display_name") or "").strip()
            if not title:
                continue
            t_norm = title.lower()
            if t_norm in seen_titles:
                continue
            doi = w.get("doi")
            oa_url = (w.get("open_access") or {}).get("oa_url")
            loc_url = ((w.get("primary_location") or {}).get("landing_page_url"))
            url = doi or oa_url or loc_url or f"https://openalex.org/{wid}"
            if url in seen_urls:
                continue

            authors: list[str] = []
            inst_ids: list[str] = []
            country_codes: list[str] = []
            for auth in w.get("authorships", []):
                aname = ((auth.get("author") or {}).get("display_name") or "").strip()
                if aname and len(authors) < 12:
                    authors.append(aname)
                for inst in auth.get("institutions", []):
                    iid = short_id(inst.get("id"))
                    if iid and iid not in inst_ids:
                        inst_ids.append(iid)
                    cc = (inst.get("country_code") or "").upper()
                    if len(cc) == 2 and cc not in country_codes:
                        country_codes.append(cc)
                for cc_raw in auth.get("countries", []):
                    cc = (cc_raw or "").upper()
                    if len(cc) == 2 and cc not in country_codes:
                        country_codes.append(cc)

            seen_titles.add(t_norm)
            seen_urls.add(url)
            papers.append({
                "id": f"openalex-{wid}",
                "title": title,
                "year": w.get("publication_year"),
                "published_date": w.get("publication_date"),
                "citations": int(w.get("cited_by_count") or 0),
                "url": url,
                "doi": doi.replace("https://doi.org/", "") if doi else None,
                "arxiv_id": None,
                "category": category,
                "authors": authors,
                "institution_ids": [i for i in inst_ids if i in known_inst_ids] or inst_ids[:5],
                "country_codes": country_codes,
                "source": "openalex",
            })

    # 3) arXiv cutting-edge preprints
    arxiv_files = [
        ("arxiv_humanoid_recent.json", "humanoid_arxiv_recent"),
        ("arxiv_wbc_vla_recent.json", "wbc_vla_arxiv_recent"),
    ]
    for fname, category in arxiv_files:
        fpath = RAW_DIR / fname
        if not fpath.exists():
            continue
        payload = load_json(fpath)
        for p in payload.get("papers", []):
            title = (p.get("title") or "").strip().replace("\n", " ")
            if not title or title.lower() in seen_titles:
                continue
            aid = (p.get("id") or "").strip()
            url = f"https://arxiv.org/abs/{aid}" if aid else p.get("pdf_url")
            if not url or url in seen_urls:
                continue
            pub = p.get("published") or ""
            year = int(pub[:4]) if len(pub) >= 4 and pub[:4].isdigit() else None
            seen_titles.add(title.lower())
            seen_urls.add(url)
            papers.append({
                "id": f"arxiv-{aid}",
                "title": title,
                "year": year,
                "published_date": pub[:10] if len(pub) >= 10 else pub,
                "citations": None,
                "url": url,
                "doi": p.get("doi"),
                "arxiv_id": aid,
                "category": category,
                "authors": (p.get("authors") or [])[:12],
                "institution_ids": [],
                "country_codes": [],
                "source": "arxiv",
            })

    save_json(DATA_DIR / "papers.json", papers)
    return papers


def enrich_countries(
    institutions: list[dict[str, Any]],
    robots: list[dict[str, Any]],
    investments: list[dict[str, Any]],
    opensource: list[dict[str, Any]],
    policies: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    countries = load_json(DATA_DIR / "countries.json")
    hum_cc = parse_country_group_by(RAW_DIR / "openalex_humanoid_by_country.json")
    loco_cc = parse_country_group_by(RAW_DIR / "openalex_locomotion_by_country.json")
    manip_cc = parse_country_group_by(RAW_DIR / "openalex_manipulation_by_country.json")

    inst_by_cc = defaultdict(int)
    for x in institutions:
        inst_by_cc[x["country_code"]] += 1

    robots_by_cc = defaultdict(int)
    companies_by_cc: dict[str, set[str]] = defaultdict(set)
    for r in robots:
        robots_by_cc[r["country_code"]] += 1
        companies_by_cc[r["country_code"]].add(r["company"])

    inv_usd_by_cc = defaultdict(float)
    inv_cnt_by_cc = defaultdict(int)
    for inv in investments:
        cc = inv["country_code"]
        inv_cnt_by_cc[cc] += 1
        amt = inv.get("amount_usd_m")
        if isinstance(amt, (int, float)):
            inv_usd_by_cc[cc] += float(amt)

    os_by_cc = defaultdict(int)
    for o in opensource:
        os_by_cc[o["country_code"]] += 1

    pol_by_cc = defaultdict(int)
    for p in policies:
        pol_by_cc[p["country_code"]] += 1

    for c in countries:
        cc = c["country_code"]
        c["humanoid_works_2020_2026"] = hum_cc.get(cc, 0)
        c["locomotion_works_2020_2026"] = loco_cc.get(cc, 0)
        c["manipulation_works_2020_2026"] = manip_cc.get(cc, 0)
        c["mapped_institutions_count"] = inst_by_cc.get(cc, 0)
        c["tracked_robots_count"] = robots_by_cc.get(cc, 0)
        c["tracked_companies_count"] = len(companies_by_cc.get(cc, set()))
        c["tracked_opensource_count"] = os_by_cc.get(cc, 0)
        c["tracked_policies_count"] = pol_by_cc.get(cc, 0)
        c["tracked_funding_rounds_count"] = inv_cnt_by_cc.get(cc, 0)
        c["tracked_funding_usd_m"] = round(inv_usd_by_cc.get(cc, 0.0), 1)

    save_json(DATA_DIR / "countries.json", countries)
    return countries


def pt_feature(lng: float, lat: float, props: dict[str, Any]) -> dict[str, Any]:
    return {
        "type": "Feature",
        "geometry": {
            "type": "Point",
            "coordinates": [float(lng), float(lat)],
        },
        "properties": props,
    }


def build_geojsons(
    countries: list[dict[str, Any]],
    institutions: list[dict[str, Any]],
    robots: list[dict[str, Any]],
    opensource: list[dict[str, Any]],
    investments: list[dict[str, Any]],
    policies: list[dict[str, Any]],
) -> None:
    inst_features = [
        pt_feature(i["lng"], i["lat"], {**i, "layer": "institution"})
        for i in institutions
    ]
    save_json(GEO_DIR / "institutions.geojson", {"type": "FeatureCollection", "features": inst_features})

    country_features = [
        pt_feature(c["lng"], c["lat"], {**c, "layer": "country"})
        for c in countries
    ]
    save_json(GEO_DIR / "countries.geojson", {"type": "FeatureCollection", "features": country_features})

    robot_features = [
        pt_feature(r["lng"], r["lat"], {**r, "layer": "robot_oem"})
        for r in robots
    ]
    save_json(GEO_DIR / "robots_and_companies.geojson", {"type": "FeatureCollection", "features": robot_features})

    os_features = [
        pt_feature(o["lng"], o["lat"], {**o, "layer": "opensource"})
        for o in opensource
    ]
    inv_features = [
        pt_feature(x["lng"], x["lat"], {**x, "layer": "investment"})
        for x in investments
    ]
    pol_features = [
        pt_feature(p["lng"], p["lat"], {**p, "layer": "policy"})
        for p in policies
    ]

    all_features = country_features + robot_features + inst_features + os_features + inv_features + pol_features
    save_json(GEO_DIR / "global_all_layers.geojson", {"type": "FeatureCollection", "features": all_features})


def main() -> None:
    GEO_DIR.mkdir(parents=True, exist_ok=True)
    institutions, known_ids = build_institutions()
    papers = build_papers(known_ids)
    robots = load_json(DATA_DIR / "robots.json")
    opensource = load_json(DATA_DIR / "opensource.json")
    investments = load_json(DATA_DIR / "investments.json")
    policies = load_json(DATA_DIR / "policies.json")
    countries = enrich_countries(institutions, robots, investments, opensource, policies)
    build_geojsons(countries, institutions, robots, opensource, investments, policies)

    print("Build complete:")
    print(f"  institutions.json : {len(institutions)}")
    print(f"  papers.json       : {len(papers)}")
    print(f"  countries.json    : {len(countries)}")
    print(f"  robots.json       : {len(robots)}")
    print(f"  opensource.json   : {len(opensource)}")
    print(f"  investments.json  : {len(investments)}")
    print(f"  policies.json     : {len(policies)}")


if __name__ == "__main__":
    main()
