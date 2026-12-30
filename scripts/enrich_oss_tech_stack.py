#!/usr/bin/env python3
"""Enrich data/opensource.json with verified software tech_stack[] and sw_layer,
and generate data/software_stack.json (8-layer robotics software architecture).

Also fetches live GitHub API metadata for 5 foundational software-stack repos if missing:
  - eclipse-zenoh/zenoh
  - ros2/rmw_zenoh
  - NVIDIA/warp
  - NVIDIA/TensorRT
  - microsoft/onnxruntime

Uses only Python 3 standard library (plus optional `gh auth token`).
Zero em dashes, zero fabricated tags or metrics.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import urllib.error
import urllib.request
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
OSS_PATH = DATA_DIR / "opensource.json"
STACK_PATH = DATA_DIR / "software_stack.json"


def get_gh_token() -> str | None:
    env_tok = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if env_tok:
        return env_tok.strip()
    try:
        out = subprocess.check_output(["gh", "auth", "token"], stderr=subprocess.DEVNULL, text=True, timeout=5)
        return out.strip() or None
    except Exception:
        return None


def fetch_github_repo(slug: str, token: str | None) -> dict[str, Any]:
    url = f"https://api.github.com/repos/{slug}"
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "humanoid-map-stack/1.0"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"GitHub API failed for {slug}: HTTP {e.code}") from e


NEW_STACK_REPOS = [
    {
        "slug": "eclipse-zenoh/zenoh",
        "id": "eclipse-zenoh",
        "name": "Eclipse Zenoh",
        "category": "wbc_control",
        "org": "Eclipse Foundation / ZettaScale",
        "country_code": "FR",
        "city": "Paris",
        "lat": 48.8566,
        "lng": 2.3522,
        "platforms": ["ROS 2", "Edge-to-Cloud", "Universal"],
        "summary": "Zero-overhead pub/sub/query protocol in Rust for robotics, edge-to-cloud telemetry, and ROS 2 networking.",
    },
    {
        "slug": "ros2/rmw_zenoh",
        "id": "ros2-rmw-zenoh",
        "name": "rmw_zenoh",
        "category": "wbc_control",
        "org": "Open Robotics / ROS 2",
        "country_code": "US",
        "city": "Mountain View, CA",
        "lat": 37.3861,
        "lng": -122.0839,
        "platforms": ["ROS 2", "Universal"],
        "summary": "Official ROS 2 middleware implementation (RMW) using Eclipse Zenoh for low-latency robot discovery and WAN bridging.",
    },
    {
        "slug": "NVIDIA/warp",
        "id": "nvidia-warp",
        "name": "NVIDIA Warp",
        "category": "simulation_rl",
        "org": "NVIDIA",
        "country_code": "US",
        "city": "Santa Clara, CA",
        "lat": 37.3708,
        "lng": -121.9665,
        "platforms": ["MuJoCo-Warp", "Isaac Lab", "GPU Physics"],
        "summary": "Python framework for writing high-performance GPU simulation, geometry, and differentiable spatial computing kernels.",
    },
    {
        "slug": "NVIDIA/TensorRT",
        "id": "nvidia-tensorrt",
        "name": "NVIDIA TensorRT",
        "category": "vla_models",
        "org": "NVIDIA",
        "country_code": "US",
        "city": "Santa Clara, CA",
        "lat": 37.3708,
        "lng": -121.9665,
        "platforms": ["Jetson Thor", "Jetson Orin", "Edge GPU"],
        "summary": "High-performance deep learning inference optimizer and runtime for low-latency onboard robot perception and VLA policies.",
    },
    {
        "slug": "microsoft/onnxruntime",
        "id": "onnxruntime",
        "name": "ONNX Runtime",
        "category": "vla_models",
        "org": "Microsoft",
        "country_code": "US",
        "city": "Redmond, WA",
        "lat": 47.674,
        "lng": -122.1215,
        "platforms": ["Edge CPU/GPU", "Sim2Real Policy Deploy"],
        "summary": "Cross-platform inference engine accelerating ONNX-exported RL locomotion and VLA policies on robot CPUs, GPUs, and NPUs.",
    },
]

# Ordered deterministic matching rules: (tag_name, regex_pattern)
TECH_RULES: list[tuple[str, str]] = [
    # Physics / Sim
    ("MuJoCo", r"\bmujoco\b|\bmjcf\b"),
    ("MJX / Warp", r"\bmjx\b|\bwarp\b"),
    ("Isaac Sim / Lab", r"isaac[\s_-]*(?:sim|lab)|omniverse"),
    ("Isaac Gym", r"isaac[\s_-]*gym|legged[\s_-]*gym"),
    ("Genesis / Taichi", r"\bgenesis\b|\btaichi\b"),
    ("PyBullet", r"\bpybullet\b|\bbullet\b"),
    ("Gazebo", r"\bgazebo\b"),
    # Deep Learning / VLA
    ("PyTorch", r"\bpytorch\b|\btorch\b"),
    ("JAX", r"\bjax\b|\bflax\b|\bbrax\b"),
    ("TensorRT", r"\btensorrt\b"),
    ("ONNX", r"\bonnx\b"),
    ("Diffusion / Flow", r"diffusion|flow[\s_-]*match|action[\s_-]*chunk"),
    ("VLA", r"\bvla\b|vision[\s_-]*language[\s_-]*action|openpi|openvla|gr00t|pi0|smolvla|octo|xr-1"),
    ("Hugging Face", r"hugging[\s_-]*face|lerobot|transformers"),
    # Middleware / RTOS
    ("ROS 2", r"\bros[\s_-]*2\b|\brmw\b|moveit|open-rmf|rmf"),
    ("DDS", r"\bdds\b|cyclonedds|fast[\s_-]*dds|unitree_sdk2"),
    ("Zenoh", r"\bzenoh\b"),
    ("AimRT", r"\baimrt\b"),
    ("EtherCAT", r"\bethercat\b|\bsoem\b"),
    ("CAN-FD", r"\bcan[\s_-]*fd\b|\bsocketcan\b|\bcanbus\b"),
    ("PREEMPT_RT", r"preempt[\s_-]*rt|real[\s_-]*time[\s_-]*(?:linux|os|control)"),
    # Kinematics / Control
    ("Pinocchio", r"\bpinocchio\b"),
    ("Crocoddyl", r"\bcrocoddyl\b"),
    ("CasADi", r"\bcasadi\b"),
    ("OCS2", r"\bocs2\b"),
    ("MPC / WBC", r"\bmpc\b|\bwbc\b|whole[\s_-]*body[\s_-]*control|ddp|lqr|quadratic[\s_-]*program"),
    ("RL / Sim2Real", r"reinforcement[\s_-]*learning|\brl\b|sim[\s_-]*to[\s_-]*real|sim2real|\bppo\b|imitation[\s_-]*learning"),
    # Data / Assets / Viz
    ("URDF", r"\burdf\b"),
    ("MJCF", r"\bmjcf\b"),
    ("OpenUSD", r"\bopenusd\b|\busd\b"),
    ("MCAP / Foxglove", r"\bmcap\b|\bfoxglove\b"),
    ("LeRobot", r"\blerobot\b"),
    ("RLDS", r"\brlds\b|open[\s_-]*x[\s_-]*embodiment"),
    ("Rerun", r"\brerun\b"),
]

COMPILED_TECH = [(tag, re.compile(pat, re.IGNORECASE)) for tag, pat in TECH_RULES]

LAYER_DEFS: list[dict[str, Any]] = [
    {
        "id": "L0_open_hardware",
        "code": "L0",
        "name_en": "Open Hardware & CAD",
        "name_ko": "오픈 하드웨어 · CAD/BOM",
        "purpose_en": "Open-source bipedal blueprints, STEP/URDF geometry, dexterous hand mechanics, and actuator PCBs.",
        "purpose_ko": "오픈소스 이족 보행 도면, STEP/URDF 기구 모델, 덱스터러스 핸드 및 액추에이터 PCB 설계.",
        "core_technologies": ["URDF", "MJCF", "OpenUSD", "CAN-FD", "EtherCAT"],
        "key_standards": ["SJ/T 12356", "SJ/T 12357", "ISO 10218:2025"],
        "preferred_ids": ["openloong-hardware", "agibot-x1-hardware", "berkeley-humanoid-lite", "kscale-kbot", "tienkung-urdf", "open-dynamic-robot-initiative"],
    },
    {
        "id": "L1_rtos_fieldbus",
        "code": "L1",
        "name_en": "Real-Time OS & Fieldbus",
        "name_ko": "실시간 OS · 필드버스 드라이버",
        "purpose_en": "Deterministic 1 kHz+ motor loops linking central compute to distributed joint actuators and sensors.",
        "purpose_ko": "중앙 제어기와 분산 관절 액추에이터·센서를 1 kHz+ 결정론적 주기로 연결하는 저수준 계층.",
        "core_technologies": ["EtherCAT", "CAN-FD", "PREEMPT_RT", "C++", "C"],
        "key_standards": ["IEC 61158", "ISO 11898-1", "ros2_control"],
        "preferred_ids": ["soem", "ethercat-driver-ros2", "ros2-control", "openloong-framework", "unitree-sdk2"],
    },
    {
        "id": "L2_middleware_comms",
        "code": "L2",
        "name_en": "Middleware & Communications",
        "name_ko": "통신 미들웨어 · 플릿 연동",
        "purpose_en": "Pub/sub IPC, edge-to-cloud WAN telemetry, and multi-robot fleet interoperability across heterogeneous bots.",
        "purpose_ko": "로봇 내부 프로세스 간 통신(IPC), 엣지-클라우드 텔레메트리 및 이기종 멀티로봇 플릿 연동.",
        "core_technologies": ["ROS 2", "DDS", "Zenoh", "AimRT", "Rust", "C++"],
        "key_standards": ["OMG DDS", "Open-RMF / TR 93", "IEC 62443"],
        "preferred_ids": ["fast-dds", "cyclonedds", "eclipse-zenoh", "ros2-rmw-zenoh", "aimrt", "open-rmf"],
    },
    {
        "id": "L3_kinematics_wbc",
        "code": "L3",
        "name_en": "Dynamics, MPC & Whole-Body Control",
        "name_ko": "동역학 · MPC · 전신 제어(WBC)",
        "purpose_en": "Rigid-body dynamics, trajectory optimization, balance control, and contact-aware whole-body controllers.",
        "purpose_ko": "강체 동역학 계산, 궤적 최적화(DDP/MPC), 균형 유지 및 접촉 기반 전신 제어기(WBC).",
        "core_technologies": ["Pinocchio", "Crocoddyl", "CasADi", "OCS2", "MPC / WBC", "C++"],
        "key_standards": ["ISO/CD 25785-1", "URDF", "MJCF"],
        "preferred_ids": ["pinocchio", "crocoddyl", "casadi", "ocs2", "nvlabs-gr00t-wbc", "moveit2"],
    },
    {
        "id": "L4_physics_sim",
        "code": "L4",
        "name_en": "GPU Physics Simulation & RL",
        "name_ko": "GPU 물리 시뮬레이션 · 강화학습",
        "purpose_en": "Massively parallel contact-rich physics engines and Sim2Real RL pipelines running thousands of humanoids per GPU.",
        "purpose_ko": "GPU당 수천 개 휴머노이드 환경을 병렬 학습시키는 물리 엔진 및 Sim2Real 강화학습 프레임워크.",
        "core_technologies": ["MuJoCo", "MJX / Warp", "Isaac Sim / Lab", "Isaac Gym", "Genesis / Taichi", "RL / Sim2Real", "JAX"],
        "key_standards": ["GB/T 48316", "OpenUSD", "MJCF"],
        "preferred_ids": ["mujoco", "isaaclab", "genesis-world", "nvidia-warp", "mujocolab-mjlab", "mujoco-playground"],
    },
    {
        "id": "L5_dl_vla",
        "code": "L5",
        "name_en": "Physical AI & VLA Foundation Models",
        "name_ko": "피지컬 AI · VLA 파운데이션 모델",
        "purpose_en": "Cross-embodiment vision-language-action policies, flow matching, diffusion policies, and imitation learning.",
        "purpose_ko": "시각·언어 지시를 연속 행동으로 매핑하는 범용 VLA 모델, 확산·플로우 매칭 정책 및 모방학습.",
        "core_technologies": ["PyTorch", "JAX", "VLA", "Diffusion / Flow", "Hugging Face", "LeRobot"],
        "key_standards": ["SJ/T 12355 L0–L5", "EU AI Act"],
        "preferred_ids": ["lerobot", "openpi", "openvla", "isaac-gr00t", "xr-1", "diffusion-policy"],
    },
    {
        "id": "L6_edge_inference",
        "code": "L6",
        "name_en": "Edge Inference & Onboard Runtime",
        "name_ko": "온보드 추론 · 엣지 최적화",
        "purpose_en": "FP4/FP8/INT8 quantization and compiled policy runtimes targeting Jetson Thor, AGX Orin, and embedded NPUs.",
        "purpose_ko": "Jetson Thor, AGX Orin 및 임베디드 NPU에서 저지연 추론을 수행하는 모델 경량화·런타임.",
        "core_technologies": ["TensorRT", "ONNX", "C++", "CUDA", "Python"],
        "key_standards": ["ONNX", "CUDA", "ISO 13849-1"],
        "preferred_ids": ["nvidia-tensorrt", "onnxruntime", "agibot-x1-infer"],
    },
    {
        "id": "L7_data_viz_assets",
        "code": "L7",
        "name_en": "Datasets, Benchmarks, Logging & Viz",
        "name_ko": "데이터셋 · 벤치마크 · 로깅/시각화",
        "purpose_en": "Standardized trajectory containers, synthetic data engines, teleoperation tools, and 3D multimodal viewers.",
        "purpose_ko": "표준 궤적 포맷, 합성 데이터 증강 엔진, 텔레오퍼레이션 및 3D 멀티모달 센서 시각화 도구.",
        "core_technologies": ["MCAP / Foxglove", "LeRobot", "RLDS", "OpenUSD", "Rerun", "URDF"],
        "key_standards": ["SJ/T 12353", "SJ/T 12354", "MCAP"],
        "preferred_ids": ["open-x-embodiment", "agibot-world", "rerun", "mcap", "nvlabs-mimicgen", "humanoid-bench"],
    },
]


def infer_tech_stack(r: dict[str, Any]) -> list[str]:
    blob = " ".join(
        [
            str(r.get("name") or ""),
            str(r.get("repo_url") or ""),
            str(r.get("language") or ""),
            str(r.get("summary") or ""),
            " ".join(r.get("topics") or []),
            " ".join(r.get("platforms") or []),
        ]
    )
    tags: list[str] = []

    # Primary language tags (only clean canonical ones)
    lang = str(r.get("language") or "")
    for ltag, lpat in [
        ("Python", r"\bpython\b|jupyter"),
        ("C++", r"c\+\+"),
        ("Rust", r"\brust\b"),
        ("CUDA", r"\bcuda\b"),
        ("C", r"(?:^|[\s/,])c(?:$|[\s/,])"),
    ]:
        if re.search(lpat, lang, re.IGNORECASE) and ltag not in tags:
            tags.append(ltag)

    for tag, rx in COMPILED_TECH:
        if rx.search(blob) and tag not in tags:
            tags.append(tag)

    # Ensure category-implied stack clarity only when unambiguous
    cat = r.get("category", "")
    if cat == "vla_models" and "VLA" not in tags:
        tags.append("VLA")
    if cat == "simulation_rl" and "RL / Sim2Real" not in tags and any(t in tags for t in ("MuJoCo", "Isaac Sim / Lab", "Isaac Gym", "Genesis / Taichi", "PyBullet")):
        tags.append("RL / Sim2Real")

    return tags[:8]


def infer_layer(r: dict[str, Any], tags: list[str]) -> str:
    rid = r["id"].lower()
    url = r.get("repo_url", "").lower()
    cat = r.get("category", "")
    tset = set(tags)

    if any(k in rid or k in url for k in ("tensorrt", "onnxruntime", "agibot_x1_infer", "agibot-x1-infer")):
        return "L6_edge_inference"
    if any(k in rid or k in url for k in ("soem", "ethercat", "ros2_control", "canopen", "unitree_sdk2", "openloong-framework")):
        return "L1_rtos_fieldbus"
    if any(k in rid or k in url for k in ("zenoh", "fast-dds", "cyclonedds", "aimrt", "open-rmf", "/rmf", "rmw_zenoh")):
        return "L2_middleware_comms"
    if any(k in rid or k in url for k in ("pinocchio", "crocoddyl", "casadi", "ocs2", "moveit", "gr00t-wholebodycontrol", "dyn-control")):
        return "L3_kinematics_wbc"
    if any(k in rid or k in url for k in ("mcap", "foxglove", "rerun", "openusd", "rlds", "mimicgen", "calvin", "humanoid-bench", "behavior-1k", "simplerenv", "robocasa", "libero", "open_x_embodiment", "agibot-world")):
        return "L7_data_viz_assets"
    if cat == "open_hardware":
        return "L0_open_hardware"
    if cat in ("datasets", "teleoperation"):
        return "L7_data_viz_assets"
    if cat == "vla_models":
        return "L5_dl_vla"
    if cat == "wbc_control":
        return "L3_kinematics_wbc"
    if "ROS 2" in tset and "DDS" in tset:
        return "L2_middleware_comms"
    if "EtherCAT" in tset or "CAN-FD" in tset:
        return "L1_rtos_fieldbus"
    return "L4_physics_sim"


def main() -> None:
    oss: list[dict[str, Any]] = json.loads(OSS_PATH.read_text(encoding="utf-8"))
    existing_urls = {x["repo_url"].rstrip("/").lower() for x in oss}
    token = get_gh_token()

    added = 0
    for item in NEW_STACK_REPOS:
        url_key = f"https://github.com/{item['slug']}".lower()
        if url_key in existing_urls:
            continue
        meta = fetch_github_repo(item["slug"], token)
        lic = (meta.get("license") or {}).get("spdx_id") or "Custom / See repo"
        if lic == "NOASSERTION":
            lic = "Custom / See repo"
        rec = {
            "id": item["id"],
            "name": item["name"],
            "repo_url": meta.get("html_url") or f"https://github.com/{item['slug']}",
            "category": item["category"],
            "license": lic,
            "org": item["org"],
            "country_code": item["country_code"],
            "city": item["city"],
            "lat": item["lat"],
            "lng": item["lng"],
            "language": meta.get("language") or "Python",
            "platforms": item["platforms"],
            "summary": item["summary"],
            "stars": meta.get("stargazers_count"),
            "forks": meta.get("forks_count"),
            "pushed_at": (meta.get("pushed_at") or "")[:10],
            "topics": meta.get("topics") or [],
            "paper_urls": [],
            "linked_paper_ids": [],
            "related_repo_ids": [],
        }
        oss.append(rec)
        existing_urls.add(url_key)
        added += 1
        print(f"  +OSS {item['slug']} ({rec['stars']} stars, {rec['language']}, {rec['license']})")

    tag_counts: Counter[str] = Counter()
    tag_stars: Counter[str] = Counter()
    layer_repos: dict[str, list[dict[str, Any]]] = defaultdict(list)

    for r in oss:
        tags = infer_tech_stack(r)
        layer = infer_layer(r, tags)
        r["tech_stack"] = tags
        r["sw_layer"] = layer
        stars = int(r.get("stars") or 0)
        for t in tags:
            tag_counts[t] += 1
            tag_stars[t] += stars
        layer_repos[layer].append(r)

    oss_text = json.dumps(oss, ensure_ascii=False, indent=2) + "\n"
    if "\u2014" in oss_text:
        raise ValueError("Em dash found in opensource.json!")
    OSS_PATH.write_text(oss_text, encoding="utf-8")

    # Build software_stack.json
    existing_ids = {r["id"] for r in oss}
    repo_by_slug = {}
    for r in oss:
        m = re.search(r"github\.com/([^/]+/[^/]+)", r["repo_url"], re.IGNORECASE)
        if m:
            repo_by_slug[m.group(1).lower()] = r["id"]

    # Map preferred logical slugs to real IDs in opensource.json
    layers_out = []
    for ld in LAYER_DEFS:
        lid = ld["id"]
        members = sorted(layer_repos[lid], key=lambda x: int(x.get("stars") or 0), reverse=True)
        rep_ids: list[str] = []
        for pid in ld["preferred_ids"]:
            if pid in existing_ids and pid not in rep_ids:
                rep_ids.append(pid)
        for mrec in members:
            if mrec["id"] not in rep_ids and len(rep_ids) < 6:
                rep_ids.append(mrec["id"])
        layers_out.append(
            {
                "id": lid,
                "code": ld["code"],
                "name_en": ld["name_en"],
                "name_ko": ld["name_ko"],
                "purpose_en": ld["purpose_en"],
                "purpose_ko": ld["purpose_ko"],
                "core_technologies": ld["core_technologies"],
                "key_standards": ld["key_standards"],
                "representative_repo_ids": rep_ids[:6],
                "repo_count": len(members),
                "total_stars": sum(int(x.get("stars") or 0) for x in members),
            }
        )

    tech_list = [
        {"tag": tag, "count": cnt, "total_stars": tag_stars[tag]}
        for tag, cnt in tag_counts.most_common()
    ]

    stack_obj = {
        "as_of_date": "2026-12-30",
        "total_repos": len(oss),
        "tech_counts": tech_list,
        "layers": layers_out,
    }
    stack_text = json.dumps(stack_obj, ensure_ascii=False, indent=2) + "\n"
    if "\u2014" in stack_text:
        raise ValueError("Em dash found in software_stack.json!")
    STACK_PATH.write_text(stack_text, encoding="utf-8")

    print(f"opensource.json    : {len(oss)} records (+{added} added, all tagged with tech_stack & sw_layer)")
    print(f"software_stack.json: {len(layers_out)} layers, {len(tech_list)} tech tags")
    print("  Layers:")
    for lo in layers_out:
        print(f"    {lo['code']} {lo['name_en']:36s}: {lo['repo_count']:3d} repos ({lo['total_stars']:>7,} stars)")
    print("  Top 16 tech tags:")
    for item in tech_list[:16]:
        print(f"    - {item['tag']:18s}: {item['count']:3d} repos")


if __name__ == "__main__":
    main()
