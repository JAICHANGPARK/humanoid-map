# 02. 휴머노이드 로봇 오픈소스 생태계 및 리포지토리 가이드

> 구조화 데이터: [`data/opensource.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/opensource.json) (총 36개 검증 저장소)

2025–2026년 휴머노이드 생태계는 **오픈 하드웨어 CAD + GPU 병렬 시뮬레이터 + 오픈 VLA 가중치 + 대규모 실측 데이터셋** 이 결합되며 진입장벽이 극적으로 낮아졌습니다.

## 1. 오픈 하드웨어 (Open Hardware)

| 프로젝트 | 주도 기관 (국가) | 라이선스 | 특징 | GitHub |
| :--- | :--- | :--- | :--- | :--- |
| Berkeley Humanoid Lite | UC Berkeley (US) | MIT / Open HW | 3D 프린팅 + 저비용 QDD 기반 연구용 2족 플랫폼 | https://github.com/HybridRobotics/berkeley-humanoid-lite |
| ToddlerBot | Stanford TML (US) | MIT | 30 DOF 소형 휴머노이드 + 디지털트윈/RL/텔레옵 | https://github.com/hshi74/toddlerbot |
| K-Bot | K-Scale Labs (US) | MIT / Open HW | 풀사이즈 오픈소스 개발자용 휴머노이드 | https://github.com/kscalelabs/kbot |
| Reachy 2 | Pollen Robotics / HF (FR) | Apache-2.0 | LeRobot 연동 양팔 모바일 휴머노이드 | https://github.com/pollen-robotics/reachy2_sdk |
| iCub (`icub-main`) | IIT (IT) | LGPL-2.1 | 전 세계 40+ 연구실 채택 유럽 대표 인지 휴머노이드 | https://github.com/robotology/icub-main |
| InMoov | InMoov Community (FR) | CC BY-NC | 3D 프린팅 실물 크기 교육/메이커 휴머노이드 원조 | https://github.com/InMoov/inmoov |
| Poppy Humanoid | Inria (FR) | GPL-3.0 / CC BY-SA | DYNAMIXEL 기반 교육·연구용 오픈소스 휴머노이드 | https://github.com/poppy-project/poppy-humanoid |
| Open Duck Mini | Open Duck Community (FR) | Apache-2.0 | \$400 이하 MuJoCo RL 기반 미니 2족 로봇 | https://github.com/apirrone/Open_Duck_Mini |

## 2. 시뮬레이션 및 강화학습 (Simulation & RL)

| 저장소 | 주도 기관 (국가) | 스택 | 핵심 역할 | GitHub |
| :--- | :--- | :--- | :--- | :--- |
| NVIDIA Isaac Lab | NVIDIA (US) | Python / PhysX / USD | 대규모 병렬 GPU 휴머노이드 RL/모방학습 표준 | https://github.com/isaac-sim/IsaacLab |
| MuJoCo | Google DeepMind (GB) | C / Python / MJX | 로봇 접촉 동역학 및 MJX 가속 표준 엔진 | https://github.com/google-deepmind/mujoco |
| MuJoCo Playground | DeepMind / Berkeley (GB/US) | Python / JAX | 분 단위 RL 학습 및 Zero-shot Sim2Real | https://github.com/google-deepmind/mujoco_playground |
| Genesis | Genesis Embodied AI (US) | Python / Taichi | 강체·연체·유체 통합 초고속 멀티피직스 엔진 | https://github.com/Genesis-Embodied-AI/genesis-world |
| `unitree_rl_gym` | Unitree Robotics (CN) | Python | Unitree G1/H1/Go2 공식 RL 및 Sim2Sim 파이프라인 | https://github.com/unitreerobotics/unitree_rl_gym |
| Humanoid-Gym | RobotEra (CN) | Python | Isaac Gym → MuJoCo 검증용 대표 2족 RL 프레임워크 | https://github.com/roboterax/humanoid-gym |
| HumanoidBench | UC Berkeley (US) | Python / MuJoCo | 27개 전신 보행·조작 표준 벤치마크 | https://github.com/carlosferrazza/humanoid-bench |

## 3. 전신 제어(WBC), 동역학 & 미들웨어

- **OpenLoong Dyn-Control** (CN, Shanghai Humanoid Innovation Center): 청룡(Qinglong) 풀사이즈 휴머노이드용 MPC+WBC 제어 — https://github.com/loongOpen/OpenLoong-Dyn-Control
- **ASAP** (US, CMU LeCAR Lab): 시뮬-현실 물리 차이를 델타 액션 학습으로 보정 — https://github.com/LeCAR-Lab/ASAP
- **OmniH2O** (US, CMU LeCAR Lab): 범용 인간→휴머노이드 전신 텔레옵 및 자율 학습 — https://github.com/LeCAR-Lab/human2humanoid
- **HumanPlus** (US, Stanford IRIS): 단안 RGB 영상 기반 휴머노이드 섀도잉/모방학습 — https://github.com/MarkFzp/humanplus
- **Pinocchio** (FR, Inria / LAAS-CNRS): 글로벌 최고속 강체 동역학/미분 라이브러리 — https://github.com/stack-of-tasks/pinocchio
- **OCS2** (CH, ETH Zurich RSL): 실시간 NMPC/전신 최적제어 툴박스 — https://github.com/leggedrobotics/ocs2
- **MuJoCo MPC (MJPC)** (GB, Google DeepMind): 인터랙티브 예측제어 — https://github.com/google-deepmind/mujoco_mpc
- **ROS 2** (US, Open Robotics / Intrinsic): 사실상 표준 로봇 미들웨어 — https://github.com/ros2/ros2
- **DYNAMIXEL SDK** (KR, ROBOTIS): 글로벌 스마트 액추에이터 제어 SDK — https://github.com/ROBOTIS-GIT/DynamixelSDK
- **Open-RMF** (SG, Open Robotics Singapore): 이기종 로봇 플릿 상호운용성 표준 — https://github.com/open-rmf/rmf

## 4. VLA / 로봇 파운데이션 모델

- **LeRobot** (FR, Hugging Face): 데이터셋 포맷(`LeRobotDataset`) + ACT/Diffusion/SmolVLA/$\pi_0$ 통합 생태계 — https://github.com/huggingface/lerobot
- **openpi** (US, Physical Intelligence): $\pi_0$ / $\pi_0$-FAST / $\pi_{0.5}$ 오픈 웨이트 플로우 매칭 VLA — https://github.com/Physical-Intelligence/openpi
- **OpenVLA** (US, Stanford/Berkeley/TRI): 97만 시범 데이터 학습 7B 오픈 VLA — https://github.com/openvla/openvla
- **Isaac-GR00T** (US, NVIDIA): 범용 휴머노이드 추론·행동 파운데이션 모델 — https://github.com/NVIDIA/Isaac-GR00T
- **Octo** (US, Berkeley/Stanford/CMU): 80만 궤적 기반 범용 트랜스포머 정책 — https://github.com/octo-models/octo

## 5. 대규모 데이터셋 & 원격조작(Teleoperation)

- **AgiBot-World** (CN, AgiBot / Shanghai AI Lab): 100만+ 실측 조작 궤적 및 GO-1 베이스라인 — https://github.com/OpenDriveLab/AgiBot-World
- **Open X-Embodiment** (US/Global, DeepMind & 34+ 기관): 22개 로봇 형태, 100만+ 궤적 — https://github.com/google-deepmind/open_x_embodiment
- **OpenTeleVision** (US, UCSD/MIT): 스테레오 VR 기반 덱스터러스 원격조작 — https://github.com/OpenTeleVision/TeleVision
- **Bunny-VisionPro** (US, UCSD): Apple Vision Pro 기반 촉각 피드백 양팔 텔레옵 — https://github.com/Dingry/BunnyVisionPro
- **DexCap** (US, Stanford): 휴대형 SLAM + 모캡 장갑 기반 야외 데이터 수집 — https://github.com/j96w/DexCap
