# 10. 휴머노이드 로봇 공통 규격, 중국 오픈소스 플랫폼 및 핵심 기술 스택

> 기준일(`as_of_date`): `2026-12-30`
> 연동 데이터: [`data/policies.json`](../data/policies.json) · [`data/opensource.json`](../data/opensource.json) · [`data/glossary.json`](../data/glossary.json)

이 문서는 (1) 중국이 추진 중인 휴머노이드 국가·산업 공통 규격(`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) 중국의 대표 오픈소스 휴머노이드 레퍼런스 플랫폼(`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) 국제 안전·상호운용 표준(`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), 그리고 (4) 하드웨어부터 Physical AI까지 이어지는 **휴머노이드 7계층 핵심 공통 기술 스택**을 정리한 레퍼런스입니다.

---

## 1. 중국 휴머노이드 공통 규격 체계 (`MIIT/TC8` · `HEIS 2026`)

중국 공업정보화부(MIIT)와 국가시장감독관리총국(SAMR)·표준화관리위원회(SAC)는 산하 **휴머노이드·임바디드 AI 표준화 기술위원회(`MIIT/TC8`)**를 중심으로 전 세계에서 가장 빠른 속도로 풀스택 국가·산업 표준을 구축하고 있습니다. 2026년 공개된 **`HEIS 2026` 표준 체계**는 **2028년까지 100개 이상 핵심 표준 제정**을 목표로 6대 기둥(Pillar)을 정의합니다.

### 1.1 `HEIS 2026` 6대 표준 축
1. **기초 공통 (Basic Commonality)**: 용어 정의, 고유 식별자(Digital ID), 코딩 규칙
2. **뇌형·지능 컴퓨팅 (Brain-like & Intelligent Computing)**: 대뇌·소뇌(VLA/제어) 아키텍처, 모델 학습 파이프라인, 데이터 수명주기
3. **사지·핵심 부품 (Limbs & Components)**: 전동 일체형 관절, 다지 정교한 로봇손, 구조 모듈 및 통신·기계 인터페이스
4. **완제품·시스템 (Complete Machines & Systems)**: 통합 프로토콜, 환경 적응성, 시뮬레이션·실증 성능 기준
5. **응용 시나리오 (Application Scenarios)**: 제조·물류·가사·돌봄 등 구조화/반구조화 환경 운용 기준
6. **안전·윤리 (Safety & Ethics)**: 물리 충돌 안전, 알고리즘·사이버보안, 기계 신원 표시, 정서적 의존 방지 및 강제 오프 스위치

### 1.2 핵심 국가표준(`GB/T`) 및 산업표준(`SJ/T`) 목록

| 표준 번호 | 등급 | 핵심 규정 범위 | 실무적 의미 |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | 국가표준 | 시뮬레이션 테스트 플랫폼 | 실물 투입 전 가상 환경 검증 기준 표준화 |
| **`GB/T 48317` 시리즈** | 국가표준 | 휴머노이드 일반·인지·판단·모션·매니퓰레이션 기술요구 (`Part 1` 등) | 완성형 휴머노이드 기능·성능의 공통 기준선 |
| **`SJ/T 12353`** | 산업표준 | 물리 훈련장(Training Site) 구축 기술규범 | 상하이 등 대규모 이기종 데이터 수집장 레이아웃 표준화 |
| **`SJ/T 12354`** | 산업표준 | 임바디드 AI 훈련 데이터 관리 요구 | 데이터 수집·정제·라벨링·품질·보안 수명주기 규정 |
| **`SJ/T 12355`** | 산업표준 | **지능 등급 분류 (`L0–L5`)** | L0(사전 설정 실행)부터 L5(고도 자율·자기진화)까지 4대 축(인지·판단·실행·협업) 레이더 프로파일 평가 |
| **`SJ/T 12356`** | 산업표준 | 전동 일체형 관절 기술규범 | 모터·감속기·엔코더·드라이버 통합 관절의 기계/통신 인터페이스, EMC, 안전 시험법 통일 |
| **`SJ/T 12357`** | 산업표준 | 다지 정교한 로봇손(Dexterous Hand) 기술규범 | 파지력, 제어 인터페이스, 피드백, 페이로드 공통 평가 지표 |

> 참고: `MIIT/TC8` 및 `SJ/T 12356·12357`은 제조사별 독자 규격으로 파편화되어 있던 관절·손·데이터 인터페이스를 공통 규격으로 묶어 부품 교체 가능성과 공급망 가격 하락을 가속하는 역할을 합니다. 공식 출처: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. 중국 국가·민간 오픈소스 휴머노이드 공통 플랫폼 비교

중국은 표준 문서뿐 아니라 **실제 도면(CAD/URDF) + 제어 미들웨어 + RL 학습 + 대규모 데이터셋**을 한꺼번에 공개하는 오픈소스 레퍼런스 생태계를 병행 구축하고 있습니다.

| 플랫폼 (주관 기관 / 도시) | 성격 | 핵심 공개 자산 (GitHub / AtomGit) | 특징 및 아키텍처 |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong (青龙)**<br>(상하이 국가·지방 공동 혁신센터 / OpenAtom) | 국가 오픈 플랫폼 (AtomGit 공식) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | 풀사이즈 이족 도면·매뉴얼, **ROS-free 경량 C++ 프레임워크**(EtherCAT 지원), MPC/WBC(MuJoCo·Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung (天工)**<br>(베이징 혁신센터 / X-Humanoid) | 국가 오픈 플랫폼 | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | 전동 휴머노이드 URDF/문서, **IsaacLab RL + MuJoCo sim-to-sim**, 크로스임바디먼트 VLA(`XR-1`), **RoboMIND** 대규모 매니퓰레이션 벤치마크 |
| **AgiBot Lingxi X1 + AimRT**<br>(상하이 지위안 / OpenDriveLab) | 민간 주도 풀스택 오픈소스 | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | BOM·STEP·조립 SOP 전면 공개, 자체 경량 C++ 미들웨어 **`AimRT`**(ROS 2·gRPC·HTTP 호환), 대규모 궤적 데이터셋 `AgiBot World` |
| **Unitree 오픈 SDK/RL 생태계**<br>(항저우 유니트리) | 사실상(de facto) 연구 표준 | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | 저가 하드웨어(G1/H1/R1)와 CycloneDDS 기반 SDK·MuJoCo/IsaacLab 학습 파이프라인 결합으로 글로벌 연구실 사실상 표준화 |

---

## 3. 글로벌 국제 안전·윤리·상호운용 표준 비교

### 3.1 왜 기존 산업용 로봇의 `STO`가 휴머노이드에 그대로 통하지 않는가
기존 고정형 산업용 로봇 팔이나 바퀴형 AGV/AMR은 정적으로 안정(statically stable)하므로, 비상정지 시 모터 전원을 차단하는 **`STO (Safe Torque Off)`**를 발동하면 중력과 마찰로 제자리에 멈춥니다. 반면 40–90kg급 이족 휴머노이드는 **동적 안정형(dynamically stable)** 시스템이어서 갑자기 토크를 끊으면 그대로 균형을 잃고 쓰러지며 주변 작업자에게 심각한 충격 위험을 만듭니다. 따라서 국제 표준은 **능동 감쇠 정지(Safe Active Damping), 안전 착지/주저앉기 자세 전환, 낙하 반경(Fall Zone) 안전거리, 이중 엔코더 및 페일세이프 기계 브레이크**를 요구하는 방향으로 재편되고 있습니다.

### 3.2 주요 국제·권역별 표준 비교

| 표준 / 프레임워크 | 주관 기관 / 권역 | 상태 | 핵심 내용 |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Parts 1 & 2) | ISO/TC 299 (국제) | 발행 (2025) | 적용 환경 전체 안전 원칙, `ISO/TS 15066`(협동 힘/압력 제한) 흡수, 사이버보안 요구 최초 통합 |
| **`ISO 25785-1`** | ISO/TC 299 (국제) | 초안 (CD) | 이족·사족·균형형 등 **동적 안정형 모바일 로봇** 전용 안전 표준(능동 안정 제어, Fall Zone, 쓰러짐 위험 대응) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (국제) | 발행 | 안전 제어계 Performance Level(PL), 기능안전(SIL), 산업·로봇 사이버보안 |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (미국) | 발행 | 북미 산업용 로봇 안전(`ISO 10218` 채택) 및 자율모바일플랫폼 전기·배터리·기능안전 인증 |
| **기계류 규정 `(EU) 2023/1230` & EU AI Act** | EU (유럽연합) | 2027 전면 시행 | AI 안전 기능 및 사이버보안 법적 적합성 인증 의무화 |
| **`IEEE 1872 / 1872.1` & `7000` 시리즈** | IEEE SA (국제) | 발행 | 로봇·자동화 작업 온톨로지 및 자율 시스템 윤리 설계 기준 |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (싱가포르) | 발행 | 이기종 모바일·휴머노이드 플릿의 엘리베이터·출입문·동선·충전 상호운용 표준 |

### 3.3 권역별 표준화 전략 비교

| 권역 | 주도 기관 | 핵심 강점 | 주요 한계 / 리스크 |
| :--- | :--- | :--- | :--- |
| **중국 (`CN`)** | `MIIT/TC8` · `SAMR/SAC` | 완제품·관절·손·데이터·L0–L5 등급까지 **세계 최초 풀스택 표준화** 및 오픈 플랫폼 결합 | 해외 시장(EU/US) CE/UL 인증과의 상호인정 과제 |
| **국제 (`ISO/IEC`)** | `ISO/TC 299` · `IEC` | 글로벌 제조·보험·법규가 공통 참조하는 최상위 안전 기준 | 합의 절차 특성상 신기술(`ISO 25785-1` 등) 확정 속도 지연 |
| **유럽 (`EU`)** | CEN/CENELEC · EU 집행위 | 법적 구속력이 강한 기계류·AI 안전 규제 체계 | 스타트업의 인증 비용·출시 리드타임 부담 |
| **미국 (`US`)** | ANSI/A3 · UL · NIST · IEEE | 민간 혁신과 결합한 유연한 안전·AI 리스크 프레임워크 | 하드웨어 관절/데이터 포맷의 단일 국가표준 부재 |

---

## 4. 휴머노이드 로봇 7계층 핵심 공통 기술 스택 (Hardware to Physical AI)

| 계층 | 역할 | 대표 공통 규격 · 기술 | 대표 오픈소스 (본 저장소 수록) |
| :---: | :--- | :--- | :--- |
| **L1. 액추에이터·기계 인터페이스** | 관절 토크·정밀도·내충격성 | QDD(준직접구동), 하모닉 감속기, 유성 롤러 스크류, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. 실시간 필드버스·전력** | 중앙 제어기 ↔ 관절/손 1 kHz+ 루프 | **EtherCAT** (전신·고속 1 kHz+), **CAN-FD** (`ISO 11898-1`, 최대 64B, 2–5 Mbps, 로봇손/노드), 48–72V 전력버스 | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. 기구학·물리 모델 포맷** | 시뮬레이션·디지털 트윈 자산 기술 | **URDF** (ROS 표준), **MJCF** (MuJoCo 정밀 접촉/텐던), **SimReady OpenUSD** (질량·재질·센서 통합) | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. 런타임 미들웨어** | 프로세스 간 실시간 통신·하드웨어 추상화 | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`) + `ros2_control`, 경량 C++ 대안 **`AimRT`**, ROS-free C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. 보행·전신 제어 (Control)** | 균형 유지·충격 흡수·동작 실행 | ZMP → Convex MPC + QP WBC → 병렬 강화학습 Sim-to-Real → 전신 텔레옵/리타게팅 | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | 시각·언어 지시 → 연속 행동 정책 | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. 로깅·학습 데이터셋 규격** | 멀티모달 궤적 기록·교환·재학습 | **MCAP** (ROS 2 기본 로깅), **LeRobot** (Parquet+MP4), **RLDS** (`Open X-Embodiment`), `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |

### 4.1 모델 기술 포맷 비교 (`URDF` vs `MJCF` vs `OpenUSD`)

| 항목 | `URDF` | `MJCF` (MuJoCo) | `SimReady OpenUSD` |
| :--- | :--- | :--- | :--- |
| **주 용도** | ROS 2 / MoveIt 기구학·시각화 | 물리 강화학습·접촉·힘 제어 | 대규모 디지털 트윈·멀티센서 씬 조합 |
| **닫힌 루프(Closed-chain)** | 직접 지원 제한 | Equality 제약으로 네이티브 지원 | Articulation / Physics 스키마로 지원 |
| **텐던 / 유연 접촉** | 미지원 | 네이티브 지원 (로봇손에 강점) | PhysX/Newton 등 확장 스키마 의존 |
| **재질·카메라·조명 통합** | 최소 수준 | 기본 수준 | 영화급 PBR·센서·레이어 합성 강점 |

### 4.2 데이터셋 포맷 비교 (`MCAP` vs `LeRobot` vs `RLDS`)

| 포맷 | 저장 구조 | 강점 | 대표 활용처 |
| :--- | :--- | :--- | :--- |
| **`MCAP`** | 청크 압축 단일 컨테이너 + 내장 스키마 | 장애 복원성, ROS 2 기본 녹화, 이기종 센서 동기화 | 실기 로봇 데이터 수집·디버깅·로그 아카이빙 |
| **`LeRobot`** | Parquet(상태/행동) + MP4(영상) | PyTorch `DataLoader` 직결, Hugging Face 생태계 호환 | 모방학습·VLA 파인튜닝·오픈 커뮤니티 배포 |
| **`RLDS`** | TensorFlow/JAX 에피소드·스텝 스키마 | 대규모 이기종(cross-embodiment) 데이터셋 표준화 | `Open X-Embodiment` 등 다중 로봇 파운데이션 모델 학습 |
