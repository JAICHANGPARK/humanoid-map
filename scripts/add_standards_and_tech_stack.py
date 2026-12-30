#!/usr/bin/env python3
"""Idempotently enrich policies.json, opensource.json, and glossary.json with:
  - China's 2026 humanoid standards (MIIT/TC8 HEIS, GB/T 48316/48317, SJ/T 12353-12357)
  - China's flagship open-source humanoid reference platforms (OpenLoong, Tiangong/TienKung, AgiBot X1, AimRT)
  - Global humanoid standards & 7-layer core technical stack (ISO/IEEE/UL/Open-RMF, EtherCAT/CAN-FD/DDS/MCAP/RLDS/OpenUSD)

Uses only Python 3 standard library.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"


def load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def save_json(path: Path, data: Any) -> None:
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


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


def fetch_github_repo(slug: str, token: str | None) -> dict[str, Any] | None:
    url = f"https://api.github.com/repos/{slug}"
    headers = {
        "User-Agent": "humanoid-map-standards-enrich/1.0",
        "Accept": "application/vnd.github+json",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        print(f"  [warn] GitHub API {slug}: HTTP {e.code} {e.reason}", file=sys.stderr)
        return None
    except Exception as e:
        print(f"  [warn] GitHub API {slug}: {e}", file=sys.stderr)
        return None


def slugify_id(full_name: str) -> str:
    return "gh-" + re.sub(r"[^a-z0-9]+", "-", full_name.lower()).strip("-")


NEW_POLICIES: list[dict[str, Any]] = [
    {
        "id": "pol-cn-miit-tc8-heis",
        "title": "MIIT/TC8 HEIS 2026 Humanoid & Embodied AI 6-Pillar Standard System",
        "country_code": "CN",
        "lat": 39.9042,
        "lng": 116.4074,
        "policy_type": "national_standard",
        "year": 2026,
        "status": "active",
        "summary": "China's top-level Humanoid Robot and Embodied Intelligence Standardization (HEIS) framework overseen by MIIT/TC8 across six pillars: basic commonality, brain-like computing, limbs and components, complete machines, application scenarios, and safety/ethics (100+ standards target by 2028).",
        "source_url": "https://english.www.gov.cn/",
        "source_name": "State Council of China / MIIT",
    },
    {
        "id": "pol-cn-gbt-48316-48317",
        "title": "GB/T 48316 & GB/T 48317-2026 Humanoid Simulation & Technical Requirements",
        "country_code": "CN",
        "lat": 39.9042,
        "lng": 116.4074,
        "policy_type": "national_standard",
        "year": 2026,
        "status": "active",
        "summary": "National standards approved by SAMR/SAC defining simulation testing platforms (GB/T 48316) and multi-part technical requirements for humanoid robots (GB/T 48317 series: general requirements, perception, decision-making, motion control, and manipulation).",
        "source_url": "https://www.sac.gov.cn/",
        "source_name": "SAMR / SAC",
    },
    {
        "id": "pol-cn-sjt-12355-l0-l5",
        "title": "SJ/T 12355-2026 Humanoid Intelligent Capability Grading (L0–L5)",
        "country_code": "CN",
        "lat": 39.9042,
        "lng": 116.4074,
        "policy_type": "national_standard",
        "year": 2026,
        "status": "active",
        "summary": "MIIT industry standard establishing a six-level intelligence classification (L0 preset execution to L5 high autonomy and self-evolution) evaluated via a four-axis radar profile: perception/cognition, decision/learning, execution performance, and collaboration/interaction.",
        "source_url": "https://www.miit.gov.cn/",
        "source_name": "MIIT China",
    },
    {
        "id": "pol-cn-sjt-12356-12357-hw",
        "title": "SJ/T 12356 & SJ/T 12357-2026 Integrated Electric Joints & Dexterous Hands Standards",
        "country_code": "CN",
        "lat": 39.9042,
        "lng": 116.4074,
        "policy_type": "national_standard",
        "year": 2026,
        "status": "active",
        "summary": "Hardware interoperability standards specifying mechanical and communication interfaces, performance baselines, EMC, and safety test methods for integrated electric-drive joints (SJ/T 12356) and multi-fingered dexterous hands (SJ/T 12357).",
        "source_url": "https://www.miit.gov.cn/",
        "source_name": "MIIT China",
    },
    {
        "id": "pol-cn-sjt-12353-12354-data",
        "title": "SJ/T 12353 & SJ/T 12354-2026 Training Site & Embodied AI Data Standards",
        "country_code": "CN",
        "lat": 31.2304,
        "lng": 121.4737,
        "policy_type": "national_standard",
        "year": 2026,
        "status": "active",
        "summary": "Industry standards governing physical humanoid training site construction and data infrastructure layout (SJ/T 12353) alongside embodied AI training data collection, cleaning, annotation, and lifecycle management (SJ/T 12354).",
        "source_url": "https://www.miit.gov.cn/",
        "source_name": "MIIT China",
    },
    {
        "id": "pol-cn-openloong-openatom",
        "title": "OpenLoong (OpenAtom Foundation) Open-Source Full-Size Humanoid Platform",
        "country_code": "CN",
        "lat": 31.2044,
        "lng": 121.5920,
        "policy_type": "public_private_consortium",
        "year": 2024,
        "status": "active",
        "summary": "China's national/local co-built Shanghai humanoid innovation center open-source reference platform (Qinglong), incubated under the OpenAtom Foundation with open CAD/hardware drawings, ROS-free C++ control framework, MPC/WBC dynamics, and RL environments hosted on AtomGit and GitHub.",
        "source_url": "https://github.com/loongOpen/OpenLoong-Hardware",
        "source_name": "OpenLoong / OpenAtom",
    },
    {
        "id": "pol-cn-xhumanoid-tiangong",
        "title": "Beijing X-Humanoid (Tiangong / TienKung) Open-Source Platform & RoboMIND",
        "country_code": "CN",
        "lat": 39.7950,
        "lng": 116.5060,
        "policy_type": "public_private_consortium",
        "year": 2024,
        "status": "active",
        "summary": "Beijing Humanoid Robot Innovation Center (X-Humanoid) open-source full-size electric humanoid reference ecosystem (Tiangong/TienKung URDF, IsaacLab RL toolchain, XR-1 VLA, and RoboMIND multi-embodiment benchmark/simulator).",
        "source_url": "https://github.com/Open-X-Humanoid/TienKung-Lab",
        "source_name": "Open-X-Humanoid (Beijing Center)",
    },
    {
        "id": "pol-sg-open-rmf-tr93",
        "title": "Singapore Open-RMF & TR 93 Multi-Robot Fleet Interoperability Standard",
        "country_code": "SG",
        "lat": 1.3521,
        "lng": 103.8198,
        "policy_type": "national_standard",
        "year": 2024,
        "status": "active",
        "summary": "Technical Reference 93 (TR 93) paired with the open-source Open-RMF middleware enabling heterogeneous mobile and humanoid robot fleets to coordinate doors, elevators, traffic lanes, and charging infrastructure across buildings.",
        "source_url": "https://github.com/open-rmf/rmf",
        "source_name": "Open-RMF / Enterprise Singapore",
    },
    {
        "id": "pol-ieee-robotics-ethics",
        "title": "IEEE RAS Humanoid & Autonomous Systems Standards (IEEE 1872 / 7000 Series)",
        "country_code": "US",
        "lat": 40.5576,
        "lng": -74.4600,
        "policy_type": "international_standard",
        "year": 2025,
        "status": "active",
        "summary": "IEEE ontologies and ethical design frameworks covering robotics/automation task representation (IEEE 1872 / 1872.1) and ethically aligned autonomous system design (IEEE 7000 series).",
        "source_url": "https://standards.ieee.org/",
        "source_name": "IEEE Standards Association",
    },
    {
        "id": "pol-us-ul-3100",
        "title": "UL 3100 Automated Mobile Platforms & Autonomous Mobile Robot Safety",
        "country_code": "US",
        "lat": 42.1292,
        "lng": -87.8290,
        "policy_type": "national_standard",
        "year": 2024,
        "status": "active",
        "summary": "North American electrical, battery, mechanical, and functional safety certification standard widely referenced for mobile manipulators and commercial autonomous mobile platforms alongside ANSI/A3 R15.06-2025.",
        "source_url": "https://www.ul.com/",
        "source_name": "UL Standards & Engagement",
    },
]

NEW_REPOS: list[dict[str, Any]] = [
    # China open-source humanoid common platforms & middleware (12 repos)
    {
        "slug": "Open-X-Humanoid/TienKung-Lab",
        "category": "simulation_rl",
        "org": "Open-X-Humanoid (Beijing Center)",
        "country_code": "CN",
        "city": "Beijing",
        "lat": 39.7950,
        "lng": 116.5060,
        "platforms": ["Tiangong", "TienKung", "IsaacLab", "MuJoCo"],
        "summary": "Official IsaacLab RL locomotion & sim-to-sim (MuJoCo) training framework for the open-source Tiangong/TienKung humanoid.",
    },
    {
        "slug": "Open-X-Humanoid/TienKung_URDF",
        "category": "open_hardware",
        "org": "Open-X-Humanoid (Beijing Center)",
        "country_code": "CN",
        "city": "Beijing",
        "lat": 39.7950,
        "lng": 116.5060,
        "platforms": ["Tiangong", "TienKung", "URDF"],
        "summary": "Official URDF kinematic and dynamic robot description files for Beijing X-Humanoid Tiangong/TienKung variants.",
    },
    {
        "slug": "Open-X-Humanoid/x-humanoid-training-toolchain",
        "category": "simulation_rl",
        "org": "Open-X-Humanoid (Beijing Center)",
        "country_code": "CN",
        "city": "Beijing",
        "lat": 39.7950,
        "lng": 116.5060,
        "platforms": ["Tiangong", "X-Humanoid"],
        "summary": "End-to-end training toolchain supporting Beijing X-Humanoid embodied AI and whole-body locomotion development.",
    },
    {
        "slug": "Open-X-Humanoid/XR-1",
        "category": "vla_models",
        "org": "Open-X-Humanoid (Beijing Center)",
        "country_code": "CN",
        "city": "Beijing",
        "lat": 39.7950,
        "lng": 116.5060,
        "platforms": ["Tiangong", "VLA"],
        "summary": "Cross-embodiment Vision-Language-Action foundation model framework released by Beijing X-Humanoid.",
    },
    {
        "slug": "Open-X-Humanoid/RoboMIND-Sim",
        "category": "datasets",
        "org": "Open-X-Humanoid (Beijing Center)",
        "country_code": "CN",
        "city": "Beijing",
        "lat": 39.7950,
        "lng": 116.5060,
        "platforms": ["Tiangong", "RoboMIND", "Franka"],
        "summary": "Simulation environment and standardized evaluation benchmark accompanying the RoboMIND multi-embodiment manipulation dataset.",
    },
    {
        "slug": "loongOpen/OpenLoong-Hardware",
        "category": "open_hardware",
        "org": "OpenLoong / OpenAtom Foundation",
        "country_code": "CN",
        "city": "Shanghai",
        "lat": 31.2044,
        "lng": 121.5920,
        "platforms": ["Qinglong", "OpenLoong"],
        "summary": "Official mechanical drawings, structural layouts, and hardware integration manuals for the OpenLoong (Qinglong) full-size humanoid.",
    },
    {
        "slug": "loongOpen/OpenLoong-Framework",
        "category": "wbc_control",
        "org": "OpenLoong / OpenAtom Foundation",
        "country_code": "CN",
        "city": "Shanghai",
        "lat": 31.2044,
        "lng": 121.5920,
        "platforms": ["Qinglong", "OpenLoong", "EtherCAT"],
        "summary": "Lightweight, ROS-free C++ modular control framework with drivers and real-time utilities for the OpenLoong humanoid platform.",
    },
    {
        "slug": "loongOpen/OpenLoong-Gymloong",
        "category": "simulation_rl",
        "org": "OpenLoong / OpenAtom Foundation",
        "country_code": "CN",
        "city": "Shanghai",
        "lat": 31.2044,
        "lng": 121.5920,
        "platforms": ["Qinglong", "OpenLoong", "Isaac Gym"],
        "summary": "Reinforcement learning training environment for OpenLoong/Qinglong bipedal locomotion and gait generation.",
    },
    {
        "slug": "AgibotTech/agibot_x1_hardware",
        "category": "open_hardware",
        "org": "AgiBot (Zhiyuan Robotics)",
        "country_code": "CN",
        "city": "Shanghai",
        "lat": 31.2044,
        "lng": 121.5920,
        "platforms": ["AgiBot Lingxi X1", "PowerFlow"],
        "summary": "Open-source BOM, STEP/CAD models, and assembly SOPs for the modular AgiBot Lingxi X1 bipedal humanoid.",
    },
    {
        "slug": "AgibotTech/agibot_x1_train",
        "category": "simulation_rl",
        "org": "AgiBot (Zhiyuan Robotics)",
        "country_code": "CN",
        "city": "Shanghai",
        "lat": 31.2044,
        "lng": 121.5920,
        "platforms": ["AgiBot Lingxi X1", "Isaac Gym"],
        "summary": "RL locomotion training codebase for AgiBot Lingxi X1 exporting policies for sim-to-real deployment.",
    },
    {
        "slug": "AgibotTech/agibot_x1_infer",
        "category": "wbc_control",
        "org": "AgiBot (Zhiyuan Robotics)",
        "country_code": "CN",
        "city": "Shanghai",
        "lat": 31.2044,
        "lng": 121.5920,
        "platforms": ["AgiBot Lingxi X1", "AimRT", "ROS 2", "MuJoCo"],
        "summary": "C++ deployment and inference stack built on AimRT, ROS 2 Humble, ONNX Runtime, and MuJoCo for Lingxi X1.",
    },
    {
        "slug": "AimRT/AimRT",
        "category": "wbc_control",
        "org": "AgiBot / AimRT Community",
        "country_code": "CN",
        "city": "Shanghai",
        "lat": 31.2044,
        "lng": 121.5920,
        "platforms": ["ROS 2", "AgiBot", "Generic C++"],
        "summary": "High-performance, cloud-and-edge compatible modern C++ robotics communication middleware developed by AgiBot.",
    },
    # Global humanoid common technical stack & interoperability standards (10 repos)
    {
        "slug": "foxglove/mcap",
        "category": "datasets",
        "org": "Foxglove",
        "country_code": "US",
        "city": "San Francisco",
        "lat": 37.7749,
        "lng": -122.4194,
        "platforms": ["ROS 2", "Generic", "MCAP"],
        "summary": "Default ROS 2 chunk-compressed, schema-embedded robotics logging container format for high-rate multimodal sensor capture.",
    },
    {
        "slug": "google-research/rlds",
        "category": "datasets",
        "org": "Google Research",
        "country_code": "US",
        "city": "Mountain View",
        "lat": 37.4220,
        "lng": -122.0841,
        "platforms": ["Open X-Embodiment", "TensorFlow", "JAX"],
        "summary": "Reinforcement Learning Datasets (RLDS) schema powering cross-embodiment robotics corpora such as Open X-Embodiment.",
    },
    {
        "slug": "PixarAnimationStudios/OpenUSD",
        "category": "simulation_rl",
        "org": "AOUSD / Pixar",
        "country_code": "US",
        "city": "Emeryville",
        "lat": 37.8325,
        "lng": -122.2839,
        "platforms": ["Isaac Sim", "SimReady", "OpenUSD"],
        "summary": "Open Universal Scene Description standard for modular composition of robot CAD, materials, physics, and simulation scenes.",
    },
    {
        "slug": "OpenEtherCATsociety/SOEM",
        "category": "wbc_control",
        "org": "Open EtherCAT Society",
        "country_code": "NL",
        "city": "Eindhoven",
        "lat": 51.4416,
        "lng": 5.4697,
        "platforms": ["EtherCAT", "Embedded C"],
        "summary": "Simple Open EtherCAT Master library widely used in humanoids for deterministic 1 kHz+ real-time joint actuator bus loops.",
    },
    {
        "slug": "ICube-Robotics/ethercat_driver_ros2",
        "category": "wbc_control",
        "org": "ICube Robotics (CNRS / Univ. Strasbourg)",
        "country_code": "FR",
        "city": "Strasbourg",
        "lat": 48.5734,
        "lng": 7.7521,
        "platforms": ["ROS 2", "ros2_control", "EtherCAT"],
        "summary": "Open-source EtherCAT hardware interface plugin integrating industrial/humanoid servo drives into ros2_control.",
    },
    {
        "slug": "eProsima/Fast-DDS",
        "category": "wbc_control",
        "org": "eProsima",
        "country_code": "ES",
        "city": "Madrid",
        "lat": 40.4168,
        "lng": -3.7038,
        "platforms": ["ROS 2", "DDS"],
        "summary": "C++ OMG DDS implementation serving as the default real-time publish-subscribe transport middleware in ROS 2.",
    },
    {
        "slug": "eclipse-cyclonedds/cyclonedds",
        "category": "wbc_control",
        "org": "Eclipse Foundation",
        "country_code": "BE",
        "city": "Brussels",
        "lat": 50.8503,
        "lng": 4.3517,
        "platforms": ["ROS 2", "DDS", "Unitree SDK2"],
        "summary": "Lightweight OMG DDS implementation widely adopted across ROS 2 and commercial humanoid SDKs (including Unitree SDK2).",
    },
    {
        "slug": "moveit/moveit2",
        "category": "wbc_control",
        "org": "PickNik Robotics / MoveIt",
        "country_code": "US",
        "city": "Boulder",
        "lat": 40.0150,
        "lng": -105.2705,
        "platforms": ["ROS 2", "Manipulation"],
        "summary": "Standard ROS 2 motion planning, inverse kinematics, and collision-aware manipulation framework for robotic arms and upper bodies.",
    },
    {
        "slug": "open-rmf/rmf",
        "category": "wbc_control",
        "org": "Open Robotics / NRP Singapore",
        "country_code": "SG",
        "city": "Singapore",
        "lat": 1.3521,
        "lng": 103.8198,
        "platforms": ["ROS 2", "TR 93", "Fleet Interop"],
        "summary": "Open Robotics Middleware Framework for multi-vendor fleet coordination, traffic scheduling, and building infrastructure integration.",
    },
    {
        "slug": "leggedrobotics/ocs2",
        "category": "wbc_control",
        "org": "ETH Zurich RSL",
        "country_code": "CH",
        "city": "Zurich",
        "lat": 47.3769,
        "lng": 8.5417,
        "platforms": ["MPC", "WBC", "Quadruped", "Humanoid"],
        "summary": "Optimal Control for Switched Systems (OCS2) C++ toolbox used widely for real-time MPC and whole-body control of legged robots.",
    },
]

NEW_GLOSSARY: list[dict[str, Any]] = [
    {
        "id": "miit-tc8-heis",
        "i18n_key": "term_miit_tc8_heis",
        "term_en": "MIIT/TC8 & HEIS 2026",
        "term_ko": "중국 MIIT/TC8 및 HEIS 2026 표준체계",
        "category": "standards",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "China's Humanoid Robot and Embodied Intelligence Standardization Technical Committee (MIIT/TC8) and its 6-pillar HEIS 2026 framework covering basic commonality, brain-like computing, limbs/components, complete machines, application scenarios, and safety/ethics (targeting 100+ standards by 2028).",
        "definition_ko": "중국 공업정보화부(MIIT) 산하 휴머노이드·임바디드 AI 표준화 기술위원회(MIIT/TC8)와 6대 표준 축(기초 공통, 뇌형 컴퓨팅, 사지·부품, 완제품, 응용, 안전·윤리)으로 구성된 HEIS 2026 체계. 2028년까지 100개 이상 핵심 표준 제정을 목표로 함.",
        "related_terms": ["gbt-48316-48317", "sjt-12355-l0-l5", "sjt-12356-12357"],
    },
    {
        "id": "gbt-48316-48317",
        "i18n_key": "term_gbt_48316_48317",
        "term_en": "GB/T 48316 & GB/T 48317",
        "term_ko": "GB/T 48316 · 48317 국가 휴머노이드 표준",
        "category": "standards",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "Chinese national standards approved by SAMR/SAC covering humanoid simulation testing platforms (GB/T 48316) and multi-part technical requirements (GB/T 48317 series: general specs, perception, planning, motion control, and manipulation).",
        "definition_ko": "중국 국가시장감독관리총국(SAMR)·표준화관리위원회(SAC)가 승인한 휴머노이드 국가표준으로 시뮬레이션 검증 플랫폼(GB/T 48316) 및 일반·인지·판단·모션 제어·조작 기술요구사항(GB/T 48317 시리즈)을 규정함.",
        "related_terms": ["miit-tc8-heis", "openusd-simready"],
    },
    {
        "id": "sjt-12355-l0-l5",
        "i18n_key": "term_sjt_12355",
        "term_en": "SJ/T 12355 (L0–L5 Intelligence Grading)",
        "term_ko": "SJ/T 12355 휴머노이드 지능 등급 (L0–L5)",
        "category": "standards",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "MIIT industry standard classifying humanoid intelligence from L0 (preset execution) to L5 (high autonomy and self-evolution) using a four-axis radar profile: perception/cognition, decision/learning, execution performance, and collaboration/interaction.",
        "definition_ko": "중국 공업정보화부 산업표준으로, 휴머노이드 지능을 L0(사전 설정 실행)부터 L5(고도 자율·자기진화)까지 6단계로 분류하고 인지·판단·실행·협업 4대 축 레이더 프로파일로 평가함.",
        "related_terms": ["miit-tc8-heis", "vla"],
    },
    {
        "id": "sjt-12356-12357",
        "i18n_key": "term_sjt_12356_12357",
        "term_en": "SJ/T 12356 / 12357 (Joint & Hand Standards)",
        "term_ko": "SJ/T 12356·12357 일체형 관절·로봇손 표준",
        "category": "standards",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "Chinese MIIT component standards harmonizing mechanical/communication interfaces, performance metrics, EMC, and safety test methods for integrated electric-drive joints (SJ/T 12356) and multi-fingered dexterous hands (SJ/T 12357).",
        "definition_ko": "중국 휴머노이드 핵심 부품의 파편화를 줄이기 위해 전동 일체형 관절(SJ/T 12356)과 다지 정교한 로봇손(SJ/T 12357)의 기계·통신 인터페이스, 성능 지표, EMC, 안전 시험법을 표준화한 규격.",
        "related_terms": ["qdd", "dexterous-hand", "miit-tc8-heis"],
    },
    {
        "id": "openloong-openatom",
        "i18n_key": "term_openloong",
        "term_en": "OpenLoong (OpenAtom)",
        "term_ko": "오픈룽 (OpenLoong / OpenAtom)",
        "category": "ecosystem",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "Open-source full-size humanoid reference platform (Qinglong) initiated in Shanghai and incubated by the OpenAtom Foundation, publishing CAD drawings, ROS-free C++ control framework, MPC/WBC dynamics, and RL environments on AtomGit and GitHub.",
        "definition_ko": "상하이 국가·지방 공동 휴머노이드 혁신센터가 주도하고 오픈아톰(OpenAtom) 재단이 인큐베이팅하는 오픈소스 풀사이즈 휴머노이드(칭룽) 플랫폼. CAD/기구 도면, ROS-free C++ 제어 프레임워크, MPC/WBC·RL 코드를 공개함.",
        "related_terms": ["tiangong-tienkung", "mpc", "wbc"],
    },
    {
        "id": "tiangong-tienkung",
        "i18n_key": "term_tiangong",
        "term_en": "Tiangong / TienKung (X-Humanoid)",
        "term_ko": "톈궁 (Tiangong / X-Humanoid)",
        "category": "ecosystem",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "Open-source full-size electric humanoid reference ecosystem led by the Beijing Humanoid Robot Innovation Center (X-Humanoid), offering URDF/CAD docs, IsaacLab RL toolchains (TienKung-Lab), XR-1 VLA, and the RoboMIND manipulation benchmark.",
        "definition_ko": "베이징 휴머노이드 로봇 혁신센터(X-Humanoid)가 공개한 전동 휴머노이드 레퍼런스 생태계로 URDF·기구 문서, IsaacLab 강화학습(TienKung-Lab), XR-1 VLA 모델, RoboMIND 벤치마크·시뮬레이터를 포함함.",
        "related_terms": ["openloong-openatom", "rlds-format"],
    },
    {
        "id": "sto-active-stability",
        "i18n_key": "term_sto_active_stability",
        "term_en": "Safe Torque Off (STO) vs Active Stability",
        "term_ko": "안전 토크 차단(STO)과 능동 안정 제어",
        "category": "standards",
        "is_standard_iso": True,
        "iso_ref": "ISO 25785-1 / ISO 13849-1",
        "definition_en": "In statically stable industrial arms, cutting motor torque (STO) is safe. In dynamically stable humanoids, abrupt STO causes an uncontrolled fall hazard; ISO 25785-1 addresses safe active damping, controlled crouching/parking, and fall-zone clearances.",
        "definition_ko": "정적 안정 산업용 로봇은 모터 토크 차단(STO)이 안전하지만, 동적 안정형 휴머노이드는 급정지 시 전도·낙하 충격 위험이 큼. ISO 25785-1은 능동 감쇠 정지(Safe Active Damping), 안전 착지 자세 전환, 낙하 반경(Fall Zone) 안전거리를 다룸.",
        "related_terms": ["iso-25785-1", "iso-10218-2025"],
    },
    {
        "id": "can-fd",
        "i18n_key": "term_can_fd",
        "term_en": "CAN-FD (Flexible Data-Rate Bus)",
        "term_ko": "CAN-FD 고속 제어 버스",
        "category": "hardware",
        "is_standard_iso": True,
        "iso_ref": "ISO 11898-1:2015",
        "definition_en": "Extension of classic CAN bus supporting up to 64-byte payloads and higher data-phase bit rates (typically 2–5 Mbps). Commonly used in humanoid hands, wrist nodes, and distributed sensors where heavy EtherCAT cabling is impractical.",
        "definition_ko": "기존 CAN 버스를 확장해 최대 64바이트 페이로드와 고속 데이터 전송(2–5 Mbps)을 지원하는 통신 규격. 배선 제약이 큰 휴머노이드 로봇손, 손목 노드, 분산 센서 연결에 널리 쓰임.",
        "related_terms": ["ethercat"],
    },
    {
        "id": "dds-middleware",
        "i18n_key": "term_dds_middleware",
        "term_en": "DDS (Data Distribution Service)",
        "term_ko": "DDS 실시간 분산 미들웨어",
        "category": "software",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "OMG real-time publish-subscribe networking standard with configurable QoS policies that underpins ROS 2 and commercial robot SDKs (e.g., Fast-DDS, CycloneDDS in Unitree SDK2) without a single central broker.",
        "definition_ko": "중앙 브로커 없이 QoS 정책 기반의 실시간 발행-구독 통신을 제공하는 OMG 표준 미들웨어. ROS 2와 주요 상용 휴머노이드 SDK(Fast-DDS, CycloneDDS 기반 Unitree SDK2 등)의 핵심 전송 계층.",
        "related_terms": ["aimrt-middleware", "mcap-format"],
    },
    {
        "id": "aimrt-middleware",
        "i18n_key": "term_aimrt",
        "term_en": "AimRT",
        "term_ko": "AimRT 로보틱스 미들웨어",
        "category": "software",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "Modern C++ open-source robotics communication and runtime middleware released by AgiBot (Zhiyuan Robotics), designed for lightweight cloud-edge deployment with ROS 2, gRPC, HTTP, and Zenoh compatibility.",
        "definition_ko": "상하이 지위안(AgiBot)이 공개한 경량 현대 C++ 로보틱스 통신·런타임 미들웨어. ROS 2·gRPC·HTTP 등과 상호운용되며 온보드 제어와 클라우드 연동을 동시에 지원함.",
        "related_terms": ["dds-middleware", "openloong-openatom"],
    },
    {
        "id": "mcap-format",
        "i18n_key": "term_mcap",
        "term_en": "MCAP (Robotics Logging Container)",
        "term_ko": "MCAP 로봇 데이터 로깅 포맷",
        "category": "software",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "Default ROS 2 high-performance recording format featuring chunk compression, append-only crash resilience, and embedded message schemas for lossless multimodal camera, IMU, LiDAR, and joint-state capture.",
        "definition_ko": "ROS 2의 기본 고성능 로깅 컨테이너 포맷으로 청크 압축, 추가 전용(append-only) 장애 복원성, 스키마 내장을 지원해 카메라·IMU·LiDAR·관절 상태 데이터를 무손실로 기록함.",
        "related_terms": ["lerobot-format", "rlds-format"],
    },
    {
        "id": "lerobot-format",
        "i18n_key": "term_lerobot_format",
        "term_en": "LeRobot Dataset Format",
        "term_ko": "LeRobot 데이터셋 규격",
        "category": "ai",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "PyTorch-native robotics dataset standard from Hugging Face packaging synchronized state/action trajectories in Apache Parquet tables with MP4 video streams for imitation learning and VLA fine-tuning.",
        "definition_ko": "Hugging Face가 주도하는 PyTorch 친화적 로봇 학습 데이터셋 규격. 관절·행동 시계열은 Parquet 테이블로, 카메라 영상은 MP4로 분리 패키징해 모방학습과 VLA 파인튜닝을 단순화함.",
        "related_terms": ["mcap-format", "rlds-format", "vla"],
    },
    {
        "id": "rlds-format",
        "i18n_key": "term_rlds_format",
        "term_en": "RLDS (Reinforcement Learning Datasets)",
        "term_ko": "RLDS 멀티임바디먼트 데이터셋 규격",
        "category": "ai",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "Standardized episode-and-step schema originally created at Google Research and widely used in cross-embodiment corpora such as Open X-Embodiment to train generalist robot policies.",
        "definition_ko": "Google Research가 제안한 에피소드·스텝 기반 데이터 스키마로 Open X-Embodiment 등 대규모 이기종(multi-embodiment) 로봇 학습 코퍼스의 대표 교환 규격으로 활용됨.",
        "related_terms": ["lerobot-format", "mcap-format"],
    },
    {
        "id": "openusd-simready",
        "i18n_key": "term_openusd_simready",
        "term_en": "SimReady OpenUSD",
        "term_ko": "SimReady OpenUSD 물리 시뮬레이션 규격",
        "category": "software",
        "is_standard_iso": False,
        "iso_ref": None,
        "definition_en": "Standardized OpenUSD asset profile carrying physically accurate mass, inertia, joint articulations, collider meshes, PBR materials, and sensor properties so humanoid twins transfer cleanly across Isaac Sim and digital factories.",
        "definition_ko": "질량·관성 모멘트·관절 구조·충돌 메시·PBR 재질·센서 속성을 통합 정의한 OpenUSD 자산 규격. Isaac Sim 및 디지털 트윈 환경 간 휴머노이드 모델 재사용을 표준화함.",
        "related_terms": ["openusd", "urdf-mjcf", "gbt-48316-48317"],
    },
]


def main() -> None:
    # 1. Policies
    policies_path = DATA_DIR / "policies.json"
    policies = load_json(policies_path)
    existing_pol_ids = {p["id"] for p in policies}
    added_pol = 0
    for p in NEW_POLICIES:
        if p["id"] in existing_pol_ids:
            continue
        policies.append(p)
        existing_pol_ids.add(p["id"])
        added_pol += 1
    save_json(policies_path, policies)
    print(f"policies.json: +{added_pol} added (total={len(policies)})")

    # 2. OpenSource (live GitHub metadata)
    oss_path = DATA_DIR / "opensource.json"
    oss = load_json(oss_path)
    existing_urls = {o["repo_url"].rstrip("/").lower() for o in oss}
    existing_oss_ids = {o["id"] for o in oss}
    token = get_github_token()
    print(f"GitHub token available: {bool(token)}")
    added_oss = 0
    for spec in NEW_REPOS:
        slug = spec["slug"]
        repo_url = f"https://github.com/{slug}"
        if repo_url.lower() in existing_urls:
            print(f"  [skip existing] {slug}")
            continue
        meta = fetch_github_repo(slug, token)
        if not meta:
            continue
        rid = slugify_id(meta["full_name"])
        if rid in existing_oss_ids:
            print(f"  [skip existing id] {rid}")
            continue
        lic = (meta.get("license") or {}).get("spdx_id")
        if not lic or lic == "NOASSERTION":
            lic = "Check repo LICENSE"
        rec = {
            "id": rid,
            "name": meta["name"],
            "repo_url": meta["html_url"],
            "category": spec["category"],
            "license": lic,
            "org": spec["org"],
            "country_code": spec["country_code"],
            "city": spec["city"],
            "lat": spec["lat"],
            "lng": spec["lng"],
            "language": meta.get("language") or "Multi",
            "platforms": spec["platforms"],
            "summary": spec["summary"],
            "stars": int(meta.get("stargazers_count") or 0),
            "forks": int(meta.get("forks_count") or 0),
            "pushed_at": (meta.get("pushed_at") or "")[:10],
            "topics": list(meta.get("topics") or [])[:8],
        }
        oss.append(rec)
        existing_urls.add(meta["html_url"].rstrip("/").lower())
        existing_oss_ids.add(rid)
        added_oss += 1
        print(f"  [+oss] {meta['full_name']} (stars={rec['stars']}, lic={rec['license']})")
        time.sleep(0.15 if token else 0.4)

    oss.sort(key=lambda x: int(x.get("stars") or 0), reverse=True)
    save_json(oss_path, oss)
    print(f"opensource.json: +{added_oss} added (total={len(oss)})")

    # 3. Glossary
    gloss_path = DATA_DIR / "glossary.json"
    gloss = load_json(gloss_path)
    existing_gloss_ids = {g["id"] for g in gloss}
    added_gloss = 0
    for g in NEW_GLOSSARY:
        if g["id"] in existing_gloss_ids:
            continue
        gloss.append(g)
        existing_gloss_ids.add(g["id"])
        added_gloss += 1
    save_json(gloss_path, gloss)
    print(f"glossary.json: +{added_gloss} added (total={len(gloss)})")


if __name__ == "__main__":
    main()
