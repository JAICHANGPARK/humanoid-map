#!/usr/bin/env python3
"""Build bidirectional Paper <-> GitHub cross-links and Open-Source Relationship Graph.

Inputs:
  - data/opensource.json
  - data/papers.json
  - data/raw/arxiv_*.json
  - live GitHub README API (cached in data/raw/oss_readme_links_cache.json)

Outputs:
  - data/opensource.json  (enriched with paper_urls, linked_paper_ids, related_repo_ids)
  - data/papers.json      (enriched with github_urls, linked_repo_ids)
  - data/oss_graph.json   (deterministic 1000x620 layout, nodes, typed edges, stats)

Uses only Python 3 standard library.
"""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import math
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
RAW_DIR = DATA_DIR / "raw"
CACHE_PATH = RAW_DIR / "oss_readme_links_cache.json"

GH_URL_RE = re.compile(r"https?://github\.com/([A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+)")
ARXIV_RE = re.compile(r"arxiv\.org/(?:abs|pdf)/(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?", re.IGNORECASE)
IGNORED_GH_OWNERS = {"topics", "features", "settings", "orgs", "users", "marketplace", "sponsors", "explore", "events"}

# Verified flagship repo slug (lowercase) -> curated paper id
CURATED_REPO_PAPER_IDS: dict[str, list[str]] = {
    "physical-intelligence/openpi": ["curated-pi0-2024", "curated-pi05-2025"],
    "openvla/openvla": ["curated-openvla-2024"],
    "nvidia/isaac-gr00t": ["curated-gr00t-n1-2025"],
    "opendrivelab/agibot-world": ["curated-agibot-world-2025"],
    "zipengfu/humanplus": ["curated-humanplus-2024"],
    "lecar-lab/omnih2o": ["curated-omnih2o-2024"],
    "lecar-lab/asap": ["curated-asap-2025"],
    "real-stanford/diffusion_policy": ["curated-diffusion-policy-2023"],
    "markfzp/mobile-aloha": ["curated-mobile-aloha-2024"],
    "tonyzhaozh/act": ["curated-act-aloha-2023"],
    "chengxuxin/expressive-humanoid": ["curated-exbody-2024"],
    "yanjieze/twist": ["curated-twist-2025"],
    "thu-ml/roboticsdiffusiontransformer": ["curated-rdt1b-2024"],
    "nvidia/cosmos": ["curated-cosmos-2025"],
    "leggedrobotics/legged_gym": ["curated-rudin-walk-minutes-2022"],
    "google-deepmind/open_x_embodiment": ["curated-oxe-2023"],
}

# Verified architectural builds_on edges: (source_slug_or_name, target_slug_or_name)
CURATED_BUILDS_ON: list[tuple[str, str]] = [
    ("unitreerobotics/unitree_rl_gym", "leggedrobotics/legged_gym"),
    ("unitreerobotics/unitree_rl_lab", "isaac-sim/isaaclab"),
    ("unitreerobotics/unitree_mujoco", "google-deepmind/mujoco"),
    ("unitreerobotics/unitree_mujoco", "unitreerobotics/unitree_sdk2"),
    ("unitreerobotics/xr_teleoperate", "unitreerobotics/unitree_sdk2"),
    ("unitreerobotics/unitree_lerobot", "huggingface/lerobot"),
    ("unitreerobotics/unitree_lerobot", "unitreerobotics/unitree_sdk2"),
    ("unitreerobotics/unitree_sim_isaaclab", "isaac-sim/isaaclab"),
    ("unitreerobotics/unitree_sdk2", "eclipse-cyclonedds/cyclonedds"),
    ("roboterax/humanoid-gym", "leggedrobotics/legged_gym"),
    ("roboterax/humanoid-gym", "google-deepmind/mujoco"),
    ("open-x-humanoid/tienkung-lab", "isaac-sim/isaaclab"),
    ("open-x-humanoid/tienkung-lab", "open-x-humanoid/tienkung_urdf"),
    ("open-x-humanoid/tienkung-lab", "google-deepmind/mujoco"),
    ("open-x-humanoid/xr-1", "open-x-humanoid/tienkung_urdf"),
    ("loongopen/openloong-dyn-control", "stack-of-tasks/pinocchio"),
    ("loongopen/openloong-dyn-control", "google-deepmind/mujoco"),
    ("loongopen/openloong-framework", "loongopen/openloong-hardware"),
    ("loongopen/openloong-framework", "openethercatsociety/soem"),
    ("loongopen/openloong-gymloong", "loongopen/openloong-hardware"),
    ("agibottech/agibot_x1_infer", "aimrt/aimrt"),
    ("agibottech/agibot_x1_infer", "agibottech/agibot_x1_hardware"),
    ("agibottech/agibot_x1_infer", "google-deepmind/mujoco"),
    ("agibottech/agibot_x1_train", "agibottech/agibot_x1_hardware"),
    ("opendrivelab/agibot-world", "huggingface/lerobot"),
    ("google-deepmind/mujoco_playground", "google-deepmind/mujoco"),
    ("google-deepmind/mujoco_menagerie", "google-deepmind/mujoco"),
    ("google-deepmind/mujoco_mpc", "google-deepmind/mujoco"),
    ("leggedrobotics/ocs2", "stack-of-tasks/pinocchio"),
    ("pink-kinematics/pink", "stack-of-tasks/pinocchio"),
    ("ros-controls/ros2_control", "ros2/ros2"),
    ("moveit/moveit2", "ros2/ros2"),
    ("icube-robotics/ethercat_driver_ros2", "ros-controls/ros2_control"),
    ("icube-robotics/ethercat_driver_ros2", "openethercatsociety/soem"),
    ("open-rmf/rmf", "ros2/ros2"),
    ("foxglove/mcap", "ros2/ros2"),
    ("ros2/ros2", "eprosima/fast-dds"),
    ("ros2/ros2", "eclipse-cyclonedds/cyclonedds"),
    ("isaac-sim/isaaclab", "isaac-sim/isaacsim"),
    ("isaac-sim/isaacsim", "pixaranimationstudios/openusd"),
    ("nvidia/isaac-gr00t", "isaac-sim/isaaclab"),
    ("nvidia/isaac-gr00t", "huggingface/lerobot"),
    ("physical-intelligence/openpi", "huggingface/lerobot"),
    ("openvla/openvla", "google-research/rlds"),
    ("google-deepmind/open_x_embodiment", "google-research/rlds"),
    ("aimrt/aimrt", "ros2/ros2"),
]

CATEGORY_CENTERS: dict[str, tuple[float, float]] = {
    "open_hardware": (190.0, 220.0),
    "simulation_rl": (480.0, 180.0),
    "wbc_control": (310.0, 440.0),
    "vla_models": (760.0, 210.0),
    "datasets": (740.0, 440.0),
    "teleoperation": (530.0, 480.0),
}


def load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def save_json(path: Path, data: Any, compact: bool = False) -> None:
    if compact:
        path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    else:
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def norm_gh_slug(url_or_slug: str) -> str | None:
    s = url_or_slug.strip().rstrip("/")
    if s.startswith("http"):
        m = GH_URL_RE.search(s)
        if not m:
            return None
        s = m.group(1)
    s = re.sub(r"\.git$", "", s, flags=re.IGNORECASE)
    s = s.rstrip(".,);:]\"'")
    parts = s.split("/")
    if len(parts) < 2:
        return None
    owner, repo = parts[0].strip(), parts[1].strip()
    if not owner or not repo or owner.lower() in IGNORED_GH_OWNERS:
        return None
    if repo.lower() in ("issues", "pulls", "releases", "wiki", "blob", "tree"):
        return None
    return f"{owner}/{repo}".lower()


def strip_arxiv_ver(aid: str) -> str:
    return re.sub(r"v\d+$", "", aid.strip())


def get_github_token() -> str | None:
    tok = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
    if tok:
        return tok.strip()
    try:
        out = subprocess.check_output(["gh", "auth", "token"], stderr=subprocess.DEVNULL, text=True, timeout=5)
        if out.strip():
            return out.strip()
    except Exception:
        pass
    return None


def fetch_readme_links(slug: str, token: str | None) -> dict[str, Any]:
    url = f"https://api.github.com/repos/{slug}/readme"
    headers = {
        "User-Agent": "humanoid-map-oss-graph/1.0",
        "Accept": "application/vnd.github.raw",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            text = resp.read().decode("utf-8", errors="ignore")[:80000]
    except urllib.error.HTTPError as e:
        return {"arxiv_ids": [], "gh_slugs": [], "status": e.code}
    except Exception:
        return {"arxiv_ids": [], "gh_slugs": [], "status": 0}

    arxiv_ids = sorted(set(ARXIV_RE.findall(text)))[:12]
    raw_gh = GH_URL_RE.findall(text)
    gh_slugs = []
    seen = {slug.lower()}
    for r in raw_gh:
        ns = norm_gh_slug(r)
        if ns and ns not in seen:
            seen.add(ns)
            gh_slugs.append(ns)
    return {"arxiv_ids": arxiv_ids, "gh_slugs": gh_slugs[:30], "status": 200}


def compute_layout(
    nodes: list[dict[str, Any]],
    edges: list[dict[str, Any]],
    width: float = 1000.0,
    height: float = 620.0,
) -> None:
    if not nodes:
        return
    # Deterministic initial placement around category centers in small spirals
    cat_idx: Counter[str] = Counter()
    pos: dict[str, list[float]] = {}
    for n in nodes:
        cat = n["category"]
        cx, cy = CATEGORY_CENTERS.get(cat, (500.0, 310.0))
        k = cat_idx[cat]
        cat_idx[cat] += 1
        angle = k * 2.39996  # golden angle
        rad = 22.0 + 18.0 * math.sqrt(k)
        x = max(56.0, min(width - 56.0, cx + math.cos(angle) * rad))
        y = max(56.0, min(height - 56.0, cy + math.sin(angle) * rad))
        pos[n["id"]] = [x, y]

    n_ids = [n["id"] for n in nodes]
    cat_by_id = {n["id"]: n["category"] for n in nodes}
    k_rep = 2100.0
    k_att = 0.032
    iterations = 180

    for it in range(iterations):
        disp = {nid: [0.0, 0.0] for nid in n_ids}
        # Repulsion
        for i in range(len(n_ids)):
            a = n_ids[i]
            xa, ya = pos[a]
            for j in range(i + 1, len(n_ids)):
                b = n_ids[j]
                dx = xa - pos[b][0]
                dy = ya - pos[b][1]
                d2 = dx * dx + dy * dy + 1.0
                if d2 > 42000.0:
                    continue
                d = math.sqrt(d2)
                f = k_rep / d2
                fx, fy = (dx / d) * f, (dy / d) * f
                disp[a][0] += fx
                disp[a][1] += fy
                disp[b][0] -= fx
                disp[b][1] -= fy
        # Attraction along edges
        for e in edges:
            a, b = e["source"], e["target"]
            if a not in disp or b not in disp:
                continue
            dx = pos[b][0] - pos[a][0]
            dy = pos[b][1] - pos[a][1]
            d = math.sqrt(dx * dx + dy * dy) + 0.01
            ideal = 72.0 if e["relation"] == "builds_on" else 96.0
            pull = (d - ideal) * k_att * (1.2 if e["relation"] == "builds_on" else 0.7)
            fx, fy = (dx / d) * pull, (dy / d) * pull
            disp[a][0] += fx
            disp[a][1] += fy
            disp[b][0] -= fx
            disp[b][1] -= fy
        # Gentle gravity toward category cluster center
        for nid in n_ids:
            cx, cy = CATEGORY_CENTERS.get(cat_by_id[nid], (500.0, 310.0))
            disp[nid][0] += (cx - pos[nid][0]) * 0.018
            disp[nid][1] += (cy - pos[nid][1]) * 0.018

        step = 14.0 * (1.0 - it / (iterations + 10.0)) + 1.2
        for nid in n_ids:
            dx, dy = disp[nid]
            d = math.sqrt(dx * dx + dy * dy) + 0.01
            scale = min(d, step) / d
            pos[nid][0] = max(52.0, min(width - 52.0, pos[nid][0] + dx * scale))
            pos[nid][1] = max(52.0, min(height - 52.0, pos[nid][1] + dy * scale))

    for n in nodes:
        n["x"] = round(pos[n["id"]][0], 1)
        n["y"] = round(pos[n["id"]][1], 1)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true", help="Re-fetch GitHub READMEs even if cached.")
    args = parser.parse_args()

    oss = load_json(DATA_DIR / "opensource.json")
    papers = load_json(DATA_DIR / "papers.json")

    # Build lookup maps
    slug_to_repo: dict[str, dict[str, Any]] = {}
    repo_by_id: dict[str, dict[str, Any]] = {}
    for o in oss:
        repo_by_id[o["id"]] = o
        ns = norm_gh_slug(o["repo_url"])
        if ns:
            slug_to_repo[ns] = o

    paper_by_id: dict[str, dict[str, Any]] = {p["id"]: p for p in papers}
    paper_by_arxiv: dict[str, dict[str, Any]] = {}
    for p in papers:
        aid = p.get("arxiv_id")
        if aid:
            paper_by_arxiv[strip_arxiv_ver(aid)] = p

    # Prepare link accumulators
    repo_paper_ids: dict[str, set[str]] = defaultdict(set)
    repo_paper_urls: dict[str, set[str]] = defaultdict(set)
    paper_gh_urls: dict[str, set[str]] = defaultdict(set)
    paper_repo_ids: dict[str, set[str]] = defaultdict(set)

    # 1. Extract Paper -> GitHub links from raw arXiv abstracts & comments
    arxiv_gh_count = 0
    for fpath in sorted(RAW_DIR.glob("arxiv_*.json")):
        payload = load_json(fpath)
        for item in payload.get("papers", []):
            aid = strip_arxiv_ver(item.get("id") or "")
            p = paper_by_arxiv.get(aid)
            if not p:
                continue
            txt = f"{item.get('summary') or ''} {item.get('comment') or ''}"
            for raw_slug in GH_URL_RE.findall(txt):
                ns = norm_gh_slug(raw_slug)
                if not ns:
                    continue
                clean_url = f"https://github.com/{ns}"
                paper_gh_urls[p["id"]].add(clean_url)
                arxiv_gh_count += 1
                if ns in slug_to_repo:
                    rid = slug_to_repo[ns]["id"]
                    paper_repo_ids[p["id"]].add(rid)
                    repo_paper_ids[rid].add(p["id"])
                    repo_paper_urls[rid].add(p["url"])

    print(f"Step 1 (arXiv -> GitHub): {len(paper_gh_urls)} papers with GitHub URLs, {arxiv_gh_count} raw hits")

    # 2. Fetch live GitHub README links (top 140 by stars + all curated slugs)
    cache: dict[str, Any] = {}
    if CACHE_PATH.exists() and not args.force:
        try:
            cache = load_json(CACHE_PATH)
        except Exception:
            cache = {}

    priority_slugs = set(CURATED_REPO_PAPER_IDS.keys())
    for a, b in CURATED_BUILDS_ON:
        priority_slugs.add(a.lower())
        priority_slugs.add(b.lower())
    sorted_oss = sorted(oss, key=lambda x: int(x.get("stars") or 0), reverse=True)
    target_slugs: list[str] = []
    seen_target: set[str] = set()
    for o in sorted_oss[:140]:
        ns = norm_gh_slug(o["repo_url"])
        if ns and ns not in seen_target:
            seen_target.add(ns)
            target_slugs.append(ns)
    for o in oss:
        ns = norm_gh_slug(o["repo_url"])
        if ns and ns in priority_slugs and ns not in seen_target:
            seen_target.add(ns)
            target_slugs.append(ns)

    to_fetch = [s for s in target_slugs if s not in cache]
    token = get_github_token()
    print(f"Step 2 (GitHub READMEs): total targets={len(target_slugs)}, cached={len(target_slugs)-len(to_fetch)}, to_fetch={len(to_fetch)}, token={bool(token)}")

    if to_fetch:
        fetched_ok = 0
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
            futs = {ex.submit(fetch_readme_links, s, token): s for s in to_fetch}
            for fut in concurrent.futures.as_completed(futs):
                s = futs[fut]
                res = fut.result()
                cache[s] = res
                if res.get("status") == 200:
                    fetched_ok += 1
        save_json(CACHE_PATH, cache, compact=True)
        print(f"  fetched {len(to_fetch)} READMEs ({fetched_ok} HTTP 200)")

    readme_builds_on: list[tuple[str, str]] = []
    for s in target_slugs:
        info = cache.get(s) or {}
        repo = slug_to_repo.get(s)
        if not repo:
            continue
        rid = repo["id"]
        for aid in info.get("arxiv_ids", []):
            aid_base = strip_arxiv_ver(aid)
            repo_paper_urls[rid].add(f"https://arxiv.org/abs/{aid_base}")
            if aid_base in paper_by_arxiv:
                p = paper_by_arxiv[aid_base]
                repo_paper_ids[rid].add(p["id"])
                paper_repo_ids[p["id"]].add(rid)
                paper_gh_urls[p["id"]].add(repo["repo_url"])
        for other_slug in info.get("gh_slugs", []):
            if other_slug in slug_to_repo and other_slug != s:
                other_id = slug_to_repo[other_slug]["id"]
                if other_id != rid:
                    readme_builds_on.append((rid, other_id))

    # 3. Apply curated flagship Paper <-> Repo links
    for slug, pids in CURATED_REPO_PAPER_IDS.items():
        repo = slug_to_repo.get(slug.lower())
        if not repo:
            continue
        rid = repo["id"]
        for pid in pids:
            p = paper_by_id.get(pid)
            if not p:
                continue
            repo_paper_ids[rid].add(pid)
            repo_paper_urls[rid].add(p["url"])
            paper_repo_ids[pid].add(rid)
            paper_gh_urls[pid].add(repo["repo_url"])

    # 4. Build typed edges
    edge_map: dict[tuple[str, str, str], dict[str, Any]] = {}

    def add_edge(src: str, tgt: str, rel: str, label: str, weight: float = 1.0) -> None:
        if src == tgt or src not in repo_by_id or tgt not in repo_by_id:
            return
        # Undirected dedup except builds_on (directed src -> tgt)
        key = (src, tgt, rel) if rel == "builds_on" else (min(src, tgt), max(src, tgt), rel)
        if key in edge_map:
            return
        edge_map[key] = {
            "source": src,
            "target": tgt,
            "relation": rel,
            "label": label,
            "weight": weight,
        }

    # 4a. Curated builds_on
    for s_slug, t_slug in CURATED_BUILDS_ON:
        sr = slug_to_repo.get(s_slug.lower())
        tr = slug_to_repo.get(t_slug.lower())
        if sr and tr:
            add_edge(sr["id"], tr["id"], "builds_on", f"Uses {tr['name']}", 1.0)

    # 4b. README-verified builds_on (limit 3 outgoing per repo so hubs stay crisp)
    out_cnt: Counter[str] = Counter()
    for src_id, tgt_id in readme_builds_on:
        if out_cnt[src_id] >= 3:
            continue
        if (src_id, tgt_id, "builds_on") in edge_map:
            continue
        tgt_stars = int(repo_by_id[tgt_id].get("stars") or 0)
        if tgt_stars < 150:
            continue
        add_edge(src_id, tgt_id, "builds_on", f"References {repo_by_id[tgt_id]['name']}", 0.8)
        out_cnt[src_id] += 1

    # 4c. Shared paper edges
    paper_to_repos: dict[str, list[str]] = defaultdict(list)
    for rid, pids in repo_paper_ids.items():
        for pid in pids:
            paper_to_repos[pid].append(rid)
    for rid, purls in repo_paper_urls.items():
        for pu in purls:
            if "arxiv.org/abs/" in pu:
                paper_to_repos[pu].append(rid)
    for pkey, rids in paper_to_repos.items():
        uniq = sorted(set(rids))
        if len(uniq) < 2 or len(uniq) > 8:
            continue
        hub = max(uniq, key=lambda x: int(repo_by_id[x].get("stars") or 0))
        lbl = pkey.split("/")[-1] if "arxiv.org" in pkey else (paper_by_id.get(pkey, {}).get("title") or pkey)[:32]
        for other in uniq:
            if other != hub:
                add_edge(hub, other, "shared_paper", f"Paper: {lbl}", 0.9)

    # 4d. Same ecosystem (org hub-and-spoke for multi-repo orgs)
    org_buckets: dict[str, list[str]] = defaultdict(list)
    for o in oss:
        org = (o.get("org") or "").strip()
        if org and len(org) >= 3:
            org_buckets[org.lower()].append(o["id"])
    for org_low, rids in org_buckets.items():
        if len(rids) < 2:
            continue
        ranked = sorted(rids, key=lambda x: int(repo_by_id[x].get("stars") or 0), reverse=True)
        hub = ranked[0]
        org_lbl = repo_by_id[hub]["org"]
        for sib in ranked[1:8]:
            add_edge(hub, sib, "same_ecosystem", org_lbl, 0.7)

    # 4e. Shared specific robot platform (skip generic Multi-robot)
    SPECIFIC_PLATFORMS = {"unitree g1", "unitree h1", "unitree go2", "tiangong", "qinglong", "anymal", "aloha", "agibot lingxi x1"}
    plat_buckets: dict[str, list[str]] = defaultdict(list)
    for o in oss:
        for pl in o.get("platforms", []):
            pll = pl.lower().strip()
            if pll in SPECIFIC_PLATFORMS:
                plat_buckets[pll].append(o["id"])
    for pll, rids in plat_buckets.items():
        uniq = sorted(set(rids), key=lambda x: int(repo_by_id[x].get("stars") or 0), reverse=True)
        if len(uniq) < 2:
            continue
        hub = uniq[0]
        for sib in uniq[1:6]:
            add_edge(hub, sib, "shared_platform", pll.title(), 0.5)

    all_edges = list(edge_map.values())

    # 5. Select top 110 high-signal connected nodes for the interactive graph
    degree_all: Counter[str] = Counter()
    builds_deg: Counter[str] = Counter()
    for e in all_edges:
        degree_all[e["source"]] += 1
        degree_all[e["target"]] += 1
        if e["relation"] in ("builds_on", "shared_paper"):
            builds_deg[e["source"]] += 2
            builds_deg[e["target"]] += 2

    connected_ids = [rid for rid, d in degree_all.items() if d > 0]
    ranked_nodes = sorted(
        connected_ids,
        key=lambda rid: (
            builds_deg[rid] + min(degree_all[rid], 10) + (2 if repo_paper_ids.get(rid) else 0),
            int(repo_by_id[rid].get("stars") or 0),
        ),
        reverse=True,
    )
    selected_ids = set(ranked_nodes[:110])
    graph_edges = [e for e in all_edges if e["source"] in selected_ids and e["target"] in selected_ids]

    # Drop any isolates left after edge pruning
    final_deg: Counter[str] = Counter()
    for e in graph_edges:
        final_deg[e["source"]] += 1
        final_deg[e["target"]] += 1
    final_ids = sorted(rid for rid in selected_ids if final_deg[rid] > 0)

    graph_nodes: list[dict[str, Any]] = []
    for rid in final_ids:
        o = repo_by_id[rid]
        graph_nodes.append({
            "id": rid,
            "name": o["name"],
            "org": o["org"],
            "category": o["category"],
            "country_code": o["country_code"],
            "stars": int(o.get("stars") or 0),
            "degree": int(final_deg[rid]),
            "linked_paper_count": len(repo_paper_urls.get(rid, set())),
            "repo_url": o["repo_url"],
            "x": 500.0,
            "y": 310.0,
        })

    compute_layout(graph_nodes, graph_edges)

    # 6. Enrich opensource.json & papers.json with bidirectional links + related_repo_ids
    neighbors: dict[str, set[str]] = defaultdict(set)
    for e in all_edges:
        neighbors[e["source"]].add(e["target"])
        neighbors[e["target"]].add(e["source"])

    for o in oss:
        rid = o["id"]
        o["paper_urls"] = sorted(repo_paper_urls.get(rid, set()))[:8]
        o["linked_paper_ids"] = sorted(repo_paper_ids.get(rid, set()))[:8]
        rel_sorted = sorted(neighbors.get(rid, set()), key=lambda x: int(repo_by_id[x].get("stars") or 0), reverse=True)
        o["related_repo_ids"] = rel_sorted[:10]

    for p in papers:
        pid = p["id"]
        p["github_urls"] = sorted(paper_gh_urls.get(pid, set()))[:6]
        p["linked_repo_ids"] = sorted(paper_repo_ids.get(pid, set()))[:6]

    save_json(DATA_DIR / "opensource.json", oss)
    save_json(DATA_DIR / "papers.json", papers, compact=True)

    rel_counts = Counter(e["relation"] for e in graph_edges)
    repos_with_papers = sum(1 for o in oss if o["paper_urls"])
    papers_with_github = sum(1 for p in papers if p["github_urls"])
    bidir_pairs = sum(len(o["linked_paper_ids"]) for o in oss)

    graph_payload = {
        "as_of_date": "2026-12-30",
        "width": 1000,
        "height": 620,
        "stats": {
            "total_nodes": len(graph_nodes),
            "total_edges": len(graph_edges),
            "edges_by_relation": dict(rel_counts),
            "repos_with_papers": repos_with_papers,
            "papers_with_github": papers_with_github,
            "bidirectional_pairs": bidir_pairs,
        },
        "nodes": graph_nodes,
        "edges": graph_edges,
    }
    save_json(DATA_DIR / "oss_graph.json", graph_payload, compact=True)
    print("\n=== OSS GRAPH & CROSS-LINK STATS ===")
    print(json.dumps(graph_payload["stats"], indent=2))


if __name__ == "__main__":
    main()
