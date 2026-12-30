# 12. 하드웨어 · 온보드 컴퓨팅 · 공장 실증 딥리서치 보고서 (2025–2026)

> 데이터 기준일(`as_of_date`): `2026-12-30`  
> 연동 데이터: `data/robots.json` (153), `data/companies.json` (94), `data/supply_chain.json` (94), `data/deployments.json` (22), `data/opensource.json` (310), `data/policies.json` (72)

2025–2026년 휴머노이드 로봇 산업은 연구실 데모 단계를 넘어 **전용 AI 칩셋 표준화, 핵심 BOM 내재화, 실전 공장 다교대 실증, 그리고 국제 안전·AI 이중 규제**가 맞물리는 상용화 전환기에 진입했습니다. 이 문서는 전체 생태계 6대 축의 검증된 실측 데이터를 통합 정리합니다.

---

## 1. 온보드 컴퓨팅 실리콘 아키텍처 (CPU / GPU / AI SoC)

전체 **153개** 로봇 플랫폼 중 제조사·기술 문서로 온보드 컴퓨팅이 확인된 모델은 **93개**, 공개 AI 연산 수치(TOPS / FP4 TFLOPS)가 있는 모델은 **41개**입니다. 비공개 모델(60개)은 임의로 추정하지 않고 `undisclosed`로 표기합니다.

| 실리콘 패밀리 | 플랫폼 수 | 대표 칩셋 / 모듈 | CPU · 메모리 구조 | 연산 성능 | 대표 탑재 로봇 |
| :--- | ---: | :--- | :--- | :--- | :--- |
| **NVIDIA Jetson / IGX Thor** | 9 | Blackwell T5000 / IGX Thor | 14-core Arm Neoverse-V3AE, 128 GB LPDDR5X | **2,070 FP4 TFLOPS** | 1X NEO / NEO Gamma, Agility Digit 5, Unitree H2, Tiangong / Ultra, MagicBot, TII Humanoid |
| **NVIDIA Jetson Orin** | 32 | AGX Orin 64GB / Orin NX 16GB | 8–12 core Arm Cortex-A78AE (일부 x86 호스트 병행) | **67–275 INT8 TOPS** | Unitree G1/H1/Go2/B2, AgiBot A2/X2, UBTECH Walker S1/S2, Fourier GR-2, Galbot G1, Hexagon AEON, ROBOTIS AI Worker, Noetix N2 |
| **NVIDIA RTX / Discrete GPU** | 10 | Dual RTX Embedded / Discrete GPU | 산업용 x86 멀티코어 (Dual PC) | 최대 1,500 TOPS (Dobot Atom Max) | Figure 01/02/03, Boston Dynamics Electric Atlas, Apptronik Apollo, Sanctuary Phoenix, Rainbow RB-Y1, Oversonic RoBee |
| **Custom ASIC / NPU** | 6 | Tesla FSD HW4, XPeng Turing ×3, NEURON AI | 자체 설계 ARM + NPU | XPeng **2,250 TOPS**, Kepler 100 TOPS | Tesla Optimus, XPeng IRON, NEURA 4NE-1, Kepler K2, Astribot S1, Xiaomi CyberOne |
| **x86 / RT Linux PC** | 29 | Dual Intel Core i7 / Xeon / i3 / Atom | Ubuntu PREEMPT_RT + EtherCAT | CPU 실시간 제어 중심 | PAL TALOS/TIAGo Pro, LimX OLI/TRON 1, Pollen Reachy 2, NASA Valkyrie, SNU TOCABI, HRP-5P |
| **ARM / Embedded SoC** | 7 | Rockchip RK3588, Qualcomm QCS8550, 전용 RISC | 8-core ARM / 임베디드 | 6–48 TOPS 급 | Unitree R1, AgiBot X1, Pudu D9, Spot, ToddlerBot, ASIMO, QRIO |

### 중국·미국·유럽 컴퓨팅 생태계 분화
- **NVIDIA 중심 생태계**: 글로벌 상용·파일럿 휴머노이드의 과반이 `Jetson Orin → Jetson/IGX Thor` 로드맵과 `Isaac Lab + Isaac GR00T` 파이프라인을 공유합니다.
- **자체 실리콘(Vertical Integration)**: Tesla(`FSD HW4/AI5`)와 XPeng(`3× Turing AI, 2,250 TOPS`)은 자율주행 AI 칩셋을 휴머노이드에 직접 이식하고 있습니다.
- **중국 국산화 스택**: Huawei(`Ascend AI + Pangu + KaihongOS/OpenHarmony`)와 Rockchip(`RK3588 / RK3588S`)이 공공·보급형 플랫폼(Leju Kuavo, AgiBot Lingxi X1/X2, Noetix N2 등)의 핵심 대안으로 자리 잡았습니다.

---

## 2. 핵심 기계·전기·배터리 BOM 구조

1. **액추에이터 · 정밀 감속기 (BOM의 ~55%)**
   - **유성 롤러 스크류(Planetary Roller Screw)**: 하중이 집중되는 다리·허리 선형 관절에 필수(Tesla Optimus, XPeng IRON, Kepler K2).
   - **하모닉 드라이브(Strain Wave Gear)**: 상체·팔·회전 관절의 백래시 제로화(Harmonic Drive Systems, Leaderdrive, Laifual Drive).
   - **QDD(Quasi-Direct Drive)**: 충격 흡수·저비용·동적 보행(Unitree, LimX, RobotEra, Booster, Noetix).
2. **로봇 핸드 · 촉각/힘토크 센서 (~18%)**
   - 고자유도 덱스터러스 핸드가 `11–22 DoF/hand`로 상향 평준화(Optimus 22 DoF, 1X NEO 22 DoF, XPeng IRON 22 DoF, Figure 03 16 DoF 촉각 핸드, Clone Alpha 27 DoF 생체모방).
   - 발목·손목 **6축 F/T 센서**(ATI Industrial Automation/Novanta, Bota Systems)와 전신 촉각 스킨(PaXini, Fourier GR-3, NEURA 4NE-1) 채택이 확대되고 있습니다.
3. **배터리 · 전원 · 열관리 (~17% 내 포함)**
   - **용량·구동시간 표준화**: 약 `0.72–2.5 kWh`, 단일 충전 기준 `2–6시간` 구동(Kepler K2 `2.33 kWh / 8시간`, Astribot S1 `2.5 kWh / 4–6시간`, Figure 03 `2.3 kWh / 5시간`, 1X NEO `842 Wh / 4시간`).
   - **24/7 연속 가동 전략**: 자동 듀얼 핫스왑 배터리 스테이션(UBTECH Walker S2, Tiangong, Hexagon AEON 1분 자동 교체) 및 전고체 배터리 도입(EngineAI T800, XPeng IRON 2026세대).
   - **핵심 공급망**: CATL, BYD Electronics / FinDreams Powertrain, Samsung SDI, EVE Energy.

---

## 3. 글로벌 가격대 및 RaaS 단위경제성 (Unit Economics)

`data/robots.json` 기준 **51개 모델**의 공개 USD 가격 구간을 4단계로 정리했습니다.

| 가격 구간 | 대표 모델 | 포지셔닝 |
| :--- | :--- | :--- |
| **초저가 · 교육/연구 (< \$15k)** | Noetix Bumi/N2 (\$1.4k–\$5.7k), Unitree R1 (\$4.9k–\$5.9k), EngineAI SA01 (~\$5.3k), Berkeley Humanoid BOM (\$5k–\$15k), EngineAI PM01 (\$12k–\$13.2k), Unitree G1 (\$13.5k+) | 대학·개발자 보급, 양산 원가 학습곡선 주도 |
| **중급 · 개발/가정 타깃 (\$15k–\$50k)** | 1X NEO (~\$20k 타깃), Tesla Optimus (\$20k–\$30k 목표), LimX TRON 1 (\$15k–\$25k), Unitree H2, AgiBot X2 | 소비자용·대규모 데이터 수집 플릿 |
| **상용 · 산업/파일럿 (\$50k–\$100k+)** | Fourier GR-2, Galbot G1, Rainbow RB-Y1, ROBOTIS AI Worker, NEURA 4NE-1, Tiangong, Ameca | 공장·연구소·의료·전시 상용 도입 |
| **엔터프라이즈 RaaS (비공개 계약)** | Figure 03 (BMW, **~\$25/robot-hr** 추정), Agility Digit (GXO/Schaeffler), Apptronik Apollo, Hexagon AEON | 초기 CapEx 대신 시간당 가동 단가로 ROI 검증 |

---

## 4. 검증된 글로벌 공장 · 물류 · 병원 실증 현황 (`data/deployments.json`, 22개 사이트)

| 고객사 | 산업군 | 국가/사이트 | 투입 로봇 (OEM) | 상태 | 핵심 작업 및 검증 지표 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BMW Group** | 자동차 | US Spartanburg | Figure 02/03 (Figure AI) | 상용 계약 | 1,250+ 시간, 판금 부품 90,000+ 개 처리, BMW X3 30,000+ 대 생산 지원 |
| **BMW Group** | 자동차 | DE Leipzig | AEON (Hexagon Robotics) | 파일럿 | BMW 유럽 최초 휴머노이드 파일럿(2025.12–2026), 고전압 배터리·부품 물류 |
| **Mercedes-Benz** | 자동차 | DE Berlin | Apollo (Apptronik) | 파일럿 | 키팅·부품 공급·품질 검사 인트라로지스틱스 |
| **Hyundai Motor Group** | 자동차 | US Savannah (HMGMA) | Atlas Electric (Boston Dynamics) | 트레이닝 센터 | HMG 21억 달러 로보틱스 CapEx 연계 수천 대 규모 통합 준비 |
| **GXO Logistics** | 물류 | US Flowery Branch | Digit (Agility Robotics) | 상용 계약 | 다년 RaaS 계약, 상업용 토트 **100,000+ 개** 운반 돌파 |
| **Amazon** | 물류 | US Sumner | Digit (Agility Robotics) | 파일럿 | 물류센터 빈 토트 회수 및 반복 자재 운반 |
| **Schaeffler Group** | 산업제조 | US Cheraw | Digit (Agility Robotics) | 상용 계약 | 프레스 텐딩 및 25 lb 베어링 바스켓 세척 공정 이송 |
| **BYD** | 자동차 | CN Shenzhen/Changsha | Walker S1/S2 (UBTECH) | 상용 계약 | EV 조립 라인 분류·자율 배터리 교체, 수억 위안 규모 수주 파이프라인 |
| **NIO** | 자동차 | CN Hefei | Walker S (UBTECH) | 파일럿 | 도어록·안전벨트·헤드램프 품질 검사 및 엠블럼 부착 |
| **Zeekr (Geely)** | 자동차 | CN Ningbo | Walker S1 (UBTECH) | 파일럿 | 다중 휴머노이드 군집(BrainNet) 협업 분류·박스 운반 |
| **Foxconn** | 전자 | CN Shenzhen Longhua | Walker S1 (UBTECH) | 파일럿 | 3C 전자 정밀 부품 분류 및 층간 물류 |
| **Taichung VGH** | 의료 | TW Taichung | Nurabot (Foxconn) | 파일럿 | 병동 간호 보조, 의약품·검체 배송 (NVIDIA GTC 소개) |
| **Longcheer** | 전자 | CN Shanghai | AgiBot A2/G1 (AgiBot) | 상용 계약 | 소비자 전자제품 ODM 조립 라인 자재 공급·키팅 |
| **Magna International** | 자동차 | CA Aurora | Phoenix (Sanctuary AI) | 파일럿 | 자동차 부품 핸들링 및 Carbon AI 텔레옵→자율 데이터 축적 |
| **ADT / Everguard** | 산업제조 | US Sunnyvale | EVE (1X Technologies) | 상용 계약 | 140+ 대 상업 보안 순찰·시설 경비 투입 |

*(전체 22개 사이트 상세 정보와 출처 링크는 `data/deployments.json` 및 웹 앱 Robots 탭에서 필터·지도 연동으로 확인 가능)*

---

## 5. 시뮬레이션 · 데이터셋 · 벤치마크 오픈소스 스택 (`data/opensource.json`, 310개)

| 계층 | 대표 저장소 | 핵심 역할 |
| :--- | :--- | :--- |
| **GPU 병렬 시뮬레이터** | `isaac-sim/IsaacLab`, `mujocolab/mjlab` (MuJoCo-Warp), `google-deepmind/mujoco_playground`, `Genesis` | 수천 개 휴머노이드 환경 동시 병렬 강화학습(RL) |
| **전신 제어(WBC)** | `NVlabs/GR00T-WholeBodyControl`, `unitreerobotics/unitree_rl_lab`, `OpenLoong/Dyn-Control`, `TienKung-Lab` | Isaac GR00T N1.5/N1.6 및 실기 심투리얼(Sim2Real) 배포 |
| **합성 데이터 생성** | `NVlabs/mimicgen`, `NVlabs/dexmimicgen`, `robocasa/robocasa` | 소수 인간 데모를 수만 개 양손·덱스터러스 궤적으로 증강 |
| **멀티임보디먼트 데이터** | `Open X-Embodiment`, `AgiBot-World`, `huggingface/lerobot` | VLA 파운데이션 모델 사전학습 및 통합 포맷 |
| **표준 벤치마크** | `carlosferrazza/humanoid-bench`, `StanfordVL/BEHAVIOR-1K`, `simpler-env/SimplerEnv`, `mees/calvin`, `ManiSkill` | 장기 작업·언어 조건·전신 로코매니퓰레이션 평가 |

---

## 6. 2025–2027 글로벌 안전 표준 및 이중 규제

- **ISO 10218:2025 (2025년 2월 발간)**: 기존 2011년판 대체. `ISO/TS 15066` 협동로봇 접촉 한계치를 Part 2에 통합하고 **산업용 사이버보안**을 필수 안전 요건으로 편입.
- **ISO/CD 25785-1**: 능동 균형 제어가 필요한 이족·휴머노이드 및 동적 안정화 모바일 로봇의 낙상·전복·지지다각형 안전 기준 제정 진행.
- **EU Machinery Regulation (EU) 2023/1230 (2027년 1월 20일 전면 시행) × EU AI Act**: 유럽 시장 출시 시 기계안전 적합성(CE 마킹)과 고위험 물리 AI 투명성·데이터 거버넌스 요건을 동시에 충족해야 하는 이중 규제 체계.
- **중국 MIIT/TC8 HEIS 2026 & SJ/T 12355**: 2028년까지 100+ 핵심 표준 제정 목표. 지능형 능력 등급(`L0–L5`), 일체형 전동 관절·덱스터러스 핸드 규격, 데이터·알고리즘·행동 안전 6대 기둥 구축.

---

## 7. 참고 문헌 및 공식 출처

- NVIDIA Isaac Lab & GR00T: https://developer.nvidia.com/isaac
- Hexagon Robotics (AEON): https://hexagon.com/company/divisions/robotics
- BMW Group PressClub: https://www.press.bmwgroup.com/
- Figure AI Official: https://www.figure.ai/
- Agility Robotics & GXO: https://agilityrobotics.com/ , https://gxo.com/
- UBTECH Robotics: https://www.ubtrobot.com/
- ISO Standards (10218 / 25785): https://www.iso.org/
- GitHub Repositories: https://github.com/NVlabs/GR00T-WholeBodyControl , https://github.com/mujocolab/mjlab , https://github.com/NVlabs/mimicgen , https://github.com/NVlabs/dexmimicgen , https://github.com/mees/calvin , https://github.com/carlosferrazza/humanoid-bench , https://github.com/StanfordVL/BEHAVIOR-1K
