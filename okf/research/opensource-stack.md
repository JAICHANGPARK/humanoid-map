---
type: Research Report
title: "Open-Source Humanoid Full-Stack Ecosystem"
description: "오픈 하드웨어, 시뮬레이션·RL, 전신제어·미들웨어, VLA 파운데이션 모델, 대규모 데이터셋·텔레옵 5계층 오픈소스 생태계 분석."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/02-opensource-and-repositories.md
tags: [research, opensource, simulation, vla, teleoperation]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: doc-02
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/02-opensource-and-repositories.md
    title: "02. 휴머노이드 로봇 오픈소스 생태계 및 리포지토리 가이드"
    author: "team:humanoid-map"
  - id: oss-ds
    resource: /datasets/opensource.md
    title: "Open-Source Repositories Dataset (data/opensource.json)"
---

2025–2026년 휴머노이드 생태계는 **오픈 하드웨어 CAD + GPU 병렬 시뮬레이터 + 오픈 VLA 가중치 + 대규모 실측 데이터셋**이 결합되며 진입장벽이 극적으로 낮아졌습니다.[^doc-02] 정본 [오픈소스 데이터셋](../datasets/opensource.md)에는 GitHub GraphQL 라이브 검증 기준 **286개 저장소**가 6개 카테고리로 분류되어 있습니다.[^oss-ds]

# Five-Layer Open-Source Stack

| Layer | Representative Repositories | Key Role |
| :--- | :--- | :--- |
| **1. Open Hardware** (`open_hardware`: 29) | `berkeley-humanoid-lite`, `toddlerbot`, `kbot`, `SO-ARM100`, `reachy2_sdk`, `icub-main`, `poppy-humanoid`, `Open_Duck_Mini`, `inmoov` | 3D 프린팅·저비용 QDD 기반 연구/교육용 플랫폼 |
| **2. Simulation & RL** (`simulation_rl`: 111) | `Genesis` (30,583★), `taichi` (28,524★), `MuJoCo` (19,451★), `IsaacLab` (9,005★), `Gymnasium`, `unitree_rl_gym`, `humanoid-gym`, `mujoco_playground`, `humanoid-bench` | GPU 병렬 강화학습, 접촉 동역학 및 Sim2Real 벤치마크 |
| **3. WBC, Dynamics & Middleware** (`wbc_control`: 42) | `rerun` (12,066★), `pinocchio`, `ocs2`, `mujoco_mpc`, `OpenLoong-Dyn-Control`, `ASAP`, `human2humanoid` (OmniH2O), `humanplus`, `ros2`, `DynamixelSDK`, `rmf` | 실시간 MPC/WBC, 강체 동역학 미분, 로봇 미들웨어 및 플릿 연동 |
| **4. VLA Foundation Models** (`vla_models`: 48) | `LeRobot` (29,799★), `Embodied-AI-Guide` (17,348★), `openpi` (15,128★), `Isaac-GR00T` (8,550★), `OpenVLA` (7,456★), `octo` | 언어·시각 지시 기반 범용 조작·이동 정책 가중치 |
| **5. Datasets & Teleoperation** (`datasets`: 18, `teleoperation`: 38) | `cosmos` (12,744★), `AgiBot-World`, `open_x_embodiment`, `TeleVision`, `BunnyVisionPro`, `DexCap`, `xr_teleoperate` | 대규모 실측 궤적 데이터셋 및 VR/모캡 원격조작 파이프라인 |

# Geographic Leadership

라이브 집계 기준 **미국(114개)**이 VLA·시뮬레이션 플랫폼을 주도하고, **중국(88개)**이 실제 하드웨어 제조사(`Unitree`, `AgiBot`, `RobotEra`)와 결합된 Sim-to-Real·VLA 스택으로 빠르게 추격하고 있으며, **프랑스(12개, Hugging Face LeRobot·Pinocchio)**·**스위스(11개, ETH OCS2)**·**영국(8개, DeepMind MuJoCo)**이 핵심 인프라를 제공합니다.[^oss-ds]

# Related Concepts

- [중국 생태계](../regions/china-ecosystem.md), [미국·북미](../regions/us-and-north-america.md), [유럽·신흥 허브](../regions/europe-and-emerging-hubs.md)
- [연구 지형](research-landscape.md), [데이터 갱신 파이프라인](../playbooks/data-refresh-pipeline.md)

[^doc-02]: 02. 휴머노이드 로봇 오픈소스 생태계 및 리포지토리 가이드
[^oss-ds]: Open-Source Repositories Dataset (data/opensource.json)
