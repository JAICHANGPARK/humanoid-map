# 09. 중국 휴머노이드 로봇 생태계 심층 분석 (China Humanoid Deep Dive)

> **기준일(`as_of_date`)**: `2026-12-30`  
> **정량 데이터 근거**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex · arXiv · GitHub 실측 집계)  
> **연동 웹 뷰**: [Global Humanoid Atlas](https://jaichangpark.github.io/humanoid-map/) → 지도에서 **중국(CN)** 클릭 → **중국 심층 분석 보고서**

---

## 1. 총괄 요약: 연구·부품·양산 삼각 축이 만든 압도적 밀도

전 세계 92개국을 집계한 이 데이터셋에서 <strong>중국(CN)</strong>은 미국(US)과 함께 명확한 양강(`Tier 1 Leader`)을 형성하되, **하드웨어 플랫폼 수(49대), 부품 공급망 밀도(29개 핵심 기업), 대학·연구소 수(129개), 엄격 휴머노이드(`1,902 vs 1,127`)·VLA(`1,935 vs 885`)·보행(`8,064 vs 4,973`)·매니퓰레이션(`24,264 vs 13,879`)·일반 로보틱스(`108,399 vs 76,014`) 논문 규모**에서 모두 세계 1위를 기록하고 있습니다. 반면 <strong>누적 민간 투자 총액(\$10.10B vs \$7.30B)</strong>과 <strong>오픈소스 리포지토리(114 vs 88)</strong>는 여전히 미국이 선두입니다.

| 핵심 지표 (2020–2026 누적, 엄격 기준) | 중국 (CN) | 미국 (US) | 한국 (KR) | 일본 (JP) | 독일 (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| 휴머노이드 논문 (`humanoid`, 제목·초록 정확 구문) | **1,902** | 1,127 | 329 | 735 | 671 |
| VLA 논문 (`vla`, 제목·초록 정확 구문) | **1,935** | 885 | 242 | 96 | 132 |
| 보행 제어 논문 (`locomotion`, `T10879`) | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| 매니퓰레이션·파지 논문 (`manipulation`, `T10653`) | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| 일반 로보틱스 벤치마크 (`robotics`, 제목·초록) | **108,399** | 76,014 | 16,161 | 27,158 | 23,815 |
| 매핑 대학·연구소 (`institutions`) | **129** | 126 | 23 | 37 | 27 |
| 추적 로봇 플랫폼 (`robots`) | **49** | 32 | 15 | 14 | 5 |
| 추적 로봇 OEM·개발사 (`companies`) | **33** | 26 | 13 | 14 | 5 |
| 핵심 하드웨어 공급망 (`supply_chain`) | **29** | 13 | 11 | 9 | 9 |
| 오픈소스 리포지토리 (`opensource`) | 88 | **114** | 5 | 4 | 7 |
| 트래킹 정책·표준 (`policies`) | **9** | 7 | 5 | 3 | 2 |
| 트래킹 투자 건수 (`rounds`) | **34** | 29 | 8 | 4 | 4 |
| 트래킹 투자 총액 (`USD M`) | \$7,297M | **\$10,099M** | \$3,146M | \$500M | \$1,765M |

> **핵심 구조**: 중국 휴머노이드 굴기의 본질은 단일 스타 기업의 돌파가 아니라 **(1) 중앙·지방정부의 "1+N" 혁신센터·훈련장 인프라**, **(2) 전기차(EV)·배터리·LiDAR 공급망의 수직 전이(BOM 붕괴)**, **(3) 공대·국가연구소 기반의 방대한 임바디드 AI 인재 풀**, **(4) 국유 산업펀드와 민간 VC·홍콩/상하이 IPO의 결합**이 동시에 작동하는 복합 생태계에 있습니다.

---

## 2. 중국 "1+N" 4대 핵심 지역 클러스터 지도

![Four regional clusters account for 88% of China's 49 tracked humanoid platforms](visuals/03_china_four_cluster_architecture.png)
*Sources: Global Humanoid Atlas repository (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), as of 2026-12-30.*

본 데이터셋의 중국 로봇 49대 분포는 **선전(15대) · 베이징(11대) · 항저우(9대) · 상하이(8대)** 4대 도시가 전체의 <strong>87.8%(43/49대)</strong>를 차지합니다.

| 클러스터 | 로봇 수 | 도시 정체성 | 앵커 기관 · 공공 인프라 | 대표 OEM · 스타트업 · 공급망 |
| :--- | ---: | :--- | :--- | :--- |
| **베이징 (이좡 E-Town · 하이뎬)** | 11 | 국가 브레인 · 대학 스핀오프 · 표준 허브 | 베이징 휴머노이드 로봇 혁신센터(**X-Humanoid**), 베이징 로보틱스 펀드(\$1.4B), 베이징 휴머노이드 하프마라톤 · 세계 휴머노이드 로봇 게임즈 | **Tiangong / Tiangong Ultra**, **Galbot**, **RobotEra**, **Booster**, **Noetix**, **Galaxea**, **Xiaomi**, Inspire Robots, D-Robotics |
| **상하이 (장장 로봇밸리)** | 8 | 국가 이기종 훈련장 · VLA 데이터 허브 | 국가·지방 공동 휴머노이드 혁신센터(**OpenLoong / Qinglong**), **5,000m²+ 국가 이기종 휴머노이드 훈련장**(약 100대 동시 수집), **Shanghai AI Lab** | **AgiBot (지위안)**, **Fourier**, **Kepler**, **DroidUp**, Moons' Industries, Hesai |
| **선전 (난산 로봇밸리)** | 15 | 양산 · 부품 · 글로벌 수출 심장부 | 선전 AI·로보틱스 펀드(\$1.4B), *선전 임바디드 AI 액션플랜(2025–2027)*, 주강삼각주 정밀가공 밸리 | **UBTECH**, **LimX Dynamics**, **EngineAI**, **Leju**, **Pudu**, **Dobot**, **Astribot**, **PaXini**, Inovance, Zhaowei, Kinco, RoboSense, Livox, Orbbec |
| **항저우 (저장성)** | 9 | 시장 주도 가격 파괴 · "항저우 육소룡" | **저장대학교**, *저장성 휴머노이드 실행 계획(2024)*, 민간 하드웨어 딥테크 생태계 | **Unitree Robotics**, **DEEP Robotics**, **MirrorMe**, **BrainCo**, Sanhua, Shuanghuan |
| **광저우 · 쑤저우 · 우후 · 하얼빈** | 6 | EV 크로스오버 · 감속기 · 보행 원천연구 | **USTC**(허페이), **HIT**(하얼빈), 안후이 EV·액추에이터 계획 | **XPeng IRON**, **GAC GoMate** (광저우), **MagicLab** · **Leaderdrive** · MyActuator (쑤저우), **Chery Mornine** (우후), **Hitbot/HIT** (하얼빈) |

### 2.1 베이징: 국가 레퍼런스(`Tiangong`)와 대학 스핀오프의 결합
- **이좡(E-Town)**: 베이징 휴머노이드 로봇 혁신센터(**X-Humanoid**)는 오픈소스 하드웨어 플랫폼 **Tiangong(天工) / Tiangong Ultra**와 범용 임바디드 브레인(Wise Kaiwu 계열)을 공개하고, 이종 로봇의 자율·협업 라인 파일럿을 구축했습니다.
- **대형 자본·실증 이벤트**: 베이징 로보틱스 산업펀드(\$1.4B, 데이터셋 집계) 및 베이징 미래산업펀드 축을 바탕으로, **베이징 휴머노이드 하프마라톤**과 **세계 휴머노이드 로봇 게임즈** 같은 공개 실증 이벤트를 통해 내구성·열관리·배터리 교체·자율보행 KPI를 시장에 투명하게 노출하고 있습니다.
- **하이뎬 대학가**: 칭화대·베이징대·BIGAI 출신 연구진이 창업한 **Galbot**, **RobotEra**, **Booster Robotics**, **Noetix**, **Galaxea AI**가 밀집해 있습니다.

### 2.2 상하이: "데이터 병목"을 국가 인프라로 푸는 훈련장 전략
- **5,000m²+ 이기종 훈련장**: 중국은 실제 물리 환경의 멀티모달 로봇 궤적 데이터가 부족하다는 글로벌 병목을 해결하기 위해, 상하이 장장에 약 **100대의 이기종 휴머노이드를 동시에 투입**하는 국가·지방 공동 훈련장을 구축했습니다.
- **오픈 하드웨어·데이터 삼각 축**: **OpenLoong / Qinglong**(국가 오픈 플랫폼) + **AgiBot World / GO-1**(지위안·OpenDriveLab의 대규모 궤적 데이터셋·ViLLA 정책) + **Shanghai AI Lab**(`InternNav`, `UniVLA`, `starVLA`)이 데이터 표준과 평가 벤치마크를 선점 중입니다.

### 2.3 선전: 최다 로봇 OEM(15대)과 3시간 부품 조달권
- 선전은 본 데이터셋 기준 중국에서 가장 많은 추적 로봇(15대)을 보유한 도시입니다.
- **공장 실전 투입**: <strong>UBTECH(`Walker S1/S2`)</strong>는 HKEX:9880 상장 이후 NIO·BYD·Zeekr·Geely·Audi-FAW 등 자동차 라인 파일럿을 주도하고 있으며, **LimX Dynamics(`TRON 1/CL-2/Oli`)**, **EngineAI(`SE01/PM01/SA01`)**, **Leju(`Kuavo`)**, **Dobot(`Atom`)**, <strong>Pudu(`D7/D9`)</strong>가 가격과 양산 속도 경쟁을 벌이고 있습니다.
- **센서·액추에이터 밀집**: **Zhaowei**(마이크로 기어박스), **PaXini**(촉각 센서), **Inovance/Kinco**(서보·프레임리스 모터), **RoboSense/Livox/Orbbec**(3D LiDAR·비전)이 모두 선전 반경 내에 위치해 프로토타입 → 양산 리드타임을 극단적으로 단축합니다.

### 2.4 항저우: "항저우 육소룡(杭州六小龙)"과 초저가 양산 파괴
- 저장대학교(ZJU) 인재망과 민간 자본을 축으로 **Unitree Robotics**, **DEEP Robotics**, **BrainCo**(및 DeepSeek 등 AI 기업군)가 시장을 주도하고 있습니다.
- 특히 **Unitree**는 사족보행(`Go2`, `B2`)으로 확보한 자체 QDD 액추에이터·모터 양산 원가 우위를 휴머노이드에 그대로 이식해 <strong>`R1`(\$5,900+) · `G1`(\$16,000+) · `H2`(\$29,900+)</strong>라는 파괴적 가격 사다리를 구축했고, 글로벌 연구실의 사실상 표준 하드웨어("로봇계의 Raspberry Pi") 지위를 확보했습니다.

---

## 3. 대학·국가연구소 R&D 파워하우스 (OpenAlex 2020–2026 실측 Top 15)

중국은 **129개 대학·연구소**가 본 아틀라스에 ROR/WGS84 좌표로 매핑되어 있으며, 엄격 휴머노이드 논문 기준 Top 15 기관의 OpenAlex 실측치는 다음과 같습니다.

| 순위 | 기관명 (OpenAlex ID) | 도시 | 휴머노이드 | VLA | 보행 | 매니퓰레이션 | 일반 로보틱스 | 누적 피인용 |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | **Harbin Institute of Technology** (`I204983213`) | Harbin | **144** | 114 | **661** | 1,207 | 4,463 | 5,114,842 |
| 2 | **Tsinghua University** (`I99065089`) | Beijing | 137 | **397** | 384 | **2,349** | 4,730 | 13,137,326 |
| 3 | **Chinese Academy of Sciences** (`I19820366`) | Beijing | 130 | 166 | 408 | 1,801 | **6,602** | **39,177,305** |
| 4 | **Beijing Institute of Technology** (`I125839683`) | Beijing | 119 | 43 | 498 | 632 | 3,006 | 3,067,457 |
| 5 | **Zhejiang University** (`I76130692`) | Hangzhou | 108 | 190 | 446 | 1,464 | 4,336 | 10,457,933 |
| 6 | **Shanghai Jiao Tong University** (`I183067930`) | Shanghai | 95 | 235 | 423 | 1,677 | 4,630 | 10,364,321 |
| 7 | **University of Science and Technology of China** (`I126520041`) | Hefei | 74 | 119 | 197 | 716 | 1,939 | 7,090,445 |
| 8 | **Huazhong University of Science and Technology** (`I47720641`) | Wuhan | 74 | 66 | 153 | 671 | 2,523 | 6,851,673 |
| 9 | **University of Chinese Academy of Sciences** (`I4210165038`) | Beijing | 67 | 111 | 207 | 1,111 | 3,307 | 12,310,139 |
| 10 | **Peking University** (`I20231570`) | Beijing | 65 | 237 | 125 | 1,119 | 2,337 | 10,131,741 |
| 11 | **Shandong University** (`I154099455`) | Jinan | 59 | 15 | 216 | 417 | 1,592 | 4,558,874 |
| 12 | **Tongji University** (`I116953780`) | Shanghai | 58 | 76 | 149 | 607 | 1,839 | 4,430,368 |
| 13 | **State Key Laboratory of Robotics and Systems** (`I4391767639`) | Harbin | 56 | 0 | 303 | 315 | 1,324 | 136,333 |
| 14 | **Beihang University** (`I82880672`) | Beijing | 42 | 119 | 280 | 873 | 2,816 | 3,395,026 |
| 15 | **Fudan University** (`I24943067`) | Shanghai | 41 | 125 | 128 | 626 | 1,581 | 7,142,292 |

- **주목할 특화 분업**: <strong>HIT(하얼빈공대)</strong>는 엄격 휴머노이드(144편)·보행(661편) 모두 단일 대학 기준 중국 1위를 기록했고, <strong>BIT(베이징이공대)</strong>가 보행 498편으로 뒤를 잇습니다. <strong>칭화대(IIIS 등)</strong>는 매니퓰레이션(2,349)·VLA(397)를 선도하며 **RobotEra**, **Booster Robotics**, `RDT-1B` 등의 스핀오프를 배출했고, **베이징대/BIGAI**는 **Galbot**으로 이어졌습니다.
- **인재 정책**: 중국 교육부는 주요 공대에 **임바디드 인텔리전스(Embodied Intelligence)** 전공·대학원 트랙을 신설하여 하드웨어 제어와 멀티모달 AI를 동시에 다루는 융합 인력을 제도적으로 공급하고 있습니다.

---

## 4. 49개 중국 휴머노이드·사족보행 플랫폼 티어별 지형도

`data/robots.json`에 수록된 중국 플랫폼 **49대**는 상용화 단계 기준 **`commercial` 23대 · `pilot` 18대 · `rd` 6대 · `historical` 2대**, 형태 기준 **이족 휴머노이드 38대 · 휠형 휴머노이드 7대 · 사족(치타로이드) 4대**로 구성됩니다.

### 4.1 Tier 1: 양산·가격 파괴 리더
| 기업 (도시) | 대표 플랫폼 | 형태 / DOF / 신장 / 가반 | 가격대 | 전략 포지셔닝 |
| :--- | :--- | :--- | :--- | :--- |
| **Unitree Robotics** (항저우) | `R1` · `G1` · `H2` · `H1/H1-2` · `Go2` · `B2` | 이족·사족 / 26–43 DOF / 121–180cm / 3–21kg | **\$5,900+** (`R1`), **\$16,000+** (`G1`), **\$29,900+** (`H2`) | QDD 내재화·글로벌 연구실 표준 하드웨어·저가 대량 양산 |
| **AgiBot / 지위안** (상하이) | `A2/G1` · `Lingxi X1/X2` | 이족 / 28–49 DOF / 131–175cm / 3–5kg | 오픈소스 (`X1`) ~ 상용 | `AgiBot World` 궤적 데이터·`GO-1` 브레인·양산 확장 |
| **UBTECH** (선전) | `Walker S1/S2` · `Walker X` | 이족 / 41–52 DOF / 172–176cm / 15kg | 엔터프라이즈 | HKEX:9880 상장, 자동차 OEM 공장 실전 배치 최선두 |

### 4.2 Tier 2: 임바디드 AI·VLA 네이티브 및 특화 스타트업
- **휠형·상업 서비스 실용화**: **Galbot(`G1`)**(베이징, 휠형 37 DOF, 누적 \$650M+ 급 조달), **Galaxea AI(`R1 / R1 Pro`)**, **Pudu(`D7/D9`)**.
- **다이나믹 보행·연구·스포츠**: **RobotEra(`STAR1/L7/Q5`, `XBot-L`)**, **LimX Dynamics(`TRON 1` \$15K+, `CL-2`, `Oli`)**, **Booster Robotics(`T1/K1`)**, **EngineAI(`SA01` ~\$5.3K, `PM01` ~\$12K, `SE01/T800`)**, **Noetix(`N2 / Bumi` \$1.4K–\$5.5K)**, **MirrorMe(`Black Panther II`)**, **DEEP Robotics(`DR01/X30`)**.
- **산업·물류·고정밀 매니퓰레이션**: **Fourier(`GR-1/GR-2/GR-3`, 53–55 DOF)**, **Kepler(`Forerunner K2`, 가반 30kg, \$20K–\$30K 목표)**, **Leju(`Kuavo`)**, **Dobot(`Atom`, ~\$27.5K)**, **MagicLab(`MagicBot`, 쑤저우)**, **Astribot(`S1`)**, **Spirit AI(`Moz1`)**, **PaXini(`TORA-ONE`)**, **DroidUp(`Walker M`)**.

### 4.3 Tier 3: EV/자동차·가전 OEM 크로스오버
자율주행 SoC·배터리·열관리·대량 프레스/조립 설비를 휴머노이드로 그대로 전용하는 세력입니다.
- **XPeng Robotics(`IRON`)**: 76 DOF, 178cm. 자율주행 소프트웨어/칩(XNGP·Turing) 자산을 이식했고 <strong>2026년 \$900M 외부 스핀아웃(\$6.3B 밸류)</strong>으로 데이터셋 내 중국 단일 최대 민간 딜을 기록했습니다.
- **GAC Group(`GoMate`)**: 휠-레그 가변형 산업용 휴머노이드.
- **Chery Automobile(`Mornine / AiMOGA`)**: 글로벌 자동차 딜러십·서비스 접점 실증.
- **Xiaomi(`CyberOne`)**: 2022년 공개 레퍼런스(`historical`), 샤오미 생태계·EV 제조력 기반 후속 연구 지속.

### 4.4 Tier 4: 국가·학계 오픈 레퍼런스 플랫폼
- **Tiangong / Tiangong Ultra** (베이징 X-Humanoid, 42 DOF, 163cm)
- **Qinglong / OpenLoong** (상하이 혁신센터, 43 DOF, 185cm, **가반하중 40kg**, 오픈소스)
- **CASIA `Q-Series`** (중국과학원 자동화연구소), **Hitbot / HIT `Ruitian`** (하얼빈공대)

---

## 5. 수직 계열화 BOM 공급망과 "원가 붕괴" 메커니즘 (29개 핵심 기업)

![Actuators and dexterous hands represent 73% of humanoid hardware BOM](visuals/01_humanoid_bom_cutaway.png)
*Sources: Global Humanoid Atlas supply-chain dataset (`data/supply_chain.json`, 29 Chinese Tier 1/2 suppliers among 91 globally).*

글로벌 휴머노이드 BOM의 약 **55%가 액추에이터·감속기·스크류**, **18%가 덱스터러스 핸드·촉각센서**, **17%가 연산·센서·배터리**입니다. 중국은 이 모든 계층에 Tier 1~2 자국 상장사·전문화 기업을 갖추며 **\$5,900–\$16,000** 가격대의 토대를 만들었습니다.

| BOM 계층 | 중국 공급사 (`data/supply_chain.json`) | 도시 | Tier | 핵심 제품 |
| :--- | :--- | :--- | :--- | :--- |
| **감속기 · 기어** | **Leaderdrive (绿的谐波)** | 쑤저우 | Tier 1 | LCD/LHS 하모닉 감속기, 통합 액추에이터 |
| | **Shuanghuan Driveline (双环传动)** | 항저우 | Tier 1 | RV 감속기, 정밀 기어 |
| | **Laifual Drive (来福谐波)** | 사오싱 | Tier 2 | 하모닉 감속기, 관절 모듈 |
| **리니어 스크류 · 액추에이터** | **Sanhua Intelligent (三花智控)** | 항저우 | Tier 1 | 메카트로닉 액추에이터 어셈블리, 열관리 |
| | **Tuopu Group (拓普集团)** | 닝보 | Tier 1 | 리니어·로터리 액추에이터 어셈블리 |
| | **Hengli Hydraulic (恒立液压)** | 창저우 | Tier 1 | 리니어 액추에이터, 볼·롤러 스크류 |
| | **Best Precision (贝斯特)** | 우시 | Tier 2 | 유성 롤러 스크류, 마이크로 볼 스크류 |
| | **Nanjing Craft (南京工艺)** | 난징 | Tier 2 | 볼·롤러 스크류 |
| | **Wuzhou Xinchun (五洲新春)** | 사오싱 | Tier 2 | 롤러 스크류 부품, 박벽 베어링 |
| **모터 · QDD 드라이브** | **Moons' Industries (鸣志电器)** | 상하이 | Tier 1 | 코어리스(할로우컵) 모터, 서보 드라이브 |
| | **Zhaowei Machinery (兆威机电)** | 선전 | Tier 1 | 마이크로 기어박스, 덱스터러스 핸드 모듈 |
| | **Inovance Technology (汇川技术)** | 선전 | Tier 1 | 서보 드라이브, 프레임리스 모터 |
| | **Kinco Automation (步科)** · **MyActuator** · **CubeMars** · **RobStride** | 선전/쑤저우/난창/베이징 | Tier 2 | 프레임리스 토크 모터, RS/AK/RMD-X QDD |
| **덱스터러스 핸드** | **Inspire Robots (因时机器人)** | 베이징 | Tier 1 | `RH56DFX` 6-DOF 핸드, 마이크로 리니어 |
| | **BrainCo (强脑科技)** | 항저우 | Tier 1 | `Revo 1 / Revo 2` 덱스터러스 핸드 |
| | **Sharpa / Linkerbot (灵心巧手)** | 베이징 | Tier 2 | `Linker Hand L20 / O6` |
| **촉각 · 힘/토크 센서** | **PaXini Tech (帕西尼感知)** | 선전 | Tier 1 | `ITPU` 홀효과 촉각 어레이 전자피부 |
| | **Keli Sensing (柯力传感)** | 닝보 | Tier 1 | 6축 F/T 센서, 로드셀 |
| **비전 · 3D LiDAR** | **Hesai (禾赛)** · **RoboSense (速腾聚创)** · **Livox (DJI)** · **Orbbec (奥比中光)** | 상하이/선전 | Tier 1 | `JT16/XT32`, `AC1/Airy`, `MID-360`, `Gemini 335L` |
| **연산 칩 · AI SoC** | **D-Robotics (Horizon 地瓜机器人)** · **Black Sesame (黑芝麻智能)** | 베이징/우한 | Silicon | `RDK X5/S100`, `C1200/A2000` |
| **배터리** | **CATL (宁德时代)** · **EVE Energy (亿纬锂能)** | 닝더/후이저우 | Tier 1 | 고밀도 21700/전고체, 4695 고율 셀 |

---

## 6. 중국 오픈소스 임바디드 AI · 시뮬레이션 스택 (Top 리포지토리)

미국이 OpenVLA·Isaac·MuJoCo 등으로 생태계를 주도하는 가운데, 중국은 **실제 로봇 제조사(`Unitree`, `AgiBot`, `RobotEra`)와 연구소(`Tsinghua`, `Shanghai AI Lab`)가 직결된 Sim-to-Real·VLA 스택** 88개 리포지토리를 공개하고 있습니다.

| 저장소 | 기관 (도시) | 분야 | 라이선스 | Stars |
| :--- | :--- | :--- | :--- | ---: |
| [`taichi`](https://github.com/taichi-dev/taichi) | Taichi Graphics (베이징) | `simulation_rl` | Apache-2.0 | 28,524 |
| [`tianshou`](https://github.com/thu-ml/tianshou) | Tsinghua Univ. (베이징) | `simulation_rl` | MIT | 11,121 |
| [`RLinf`](https://github.com/RLinf/RLinf) | Tsinghua / OSS (베이징) | `vla_models` | Apache-2.0 | 5,887 |
| [`starVLA`](https://github.com/starVLA/starVLA) | Embodied AI Comm. (상하이) | `vla_models` | Custom | 4,060 |
| [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) | Unitree Robotics (항저우) | `simulation_rl` | BSD-3-Clause | 3,731 |
| [`DI-engine`](https://github.com/opendilab/DI-engine) | OpenDILab (베이징) | `simulation_rl` | Apache-2.0 | 3,649 |
| [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | AgiBot / OpenDriveLab (상하이) | `datasets` | CC BY-NC-SA / Apache-2.0 | 3,241 |
| [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) | RobotEra (베이징) | `simulation_rl` | BSD-3-Clause | 2,141 |
| [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) | Tsinghua Univ. (베이징) | `vla_models` | MIT | 1,830 |
| [`xr_teleoperate`](https://github.com/unitreerobotics/xr_teleoperate) | Unitree Robotics (항저우) | `teleoperation` | Custom | 1,769 |
| [`rl_sar`](https://github.com/fan-ziqi/rl_sar) | Ziqi Fan (선전) | `simulation_rl` | Apache-2.0 | 1,531 |
| [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2) | Unitree Robotics (항저우) | `wbc_control` | BSD-3-Clause | 1,512 |
| [`3D-Diffusion-Policy`](https://github.com/YanjieZe/3D-Diffusion-Policy) | Tsinghua / Stanford (베이징) | `vla_models` | MIT | 1,482 |
| [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) | Shanghai AI Lab (상하이) | `vla_models` | MIT | 1,220 |
| [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) | Shanghai AI Lab (상하이) | `vla_models` | Apache-2.0 | 1,150 |

---

## 7. 자본 구조, 2028 국가표준, 그리고 미·중 지정학

### 7.1 트래킹 자본 구조 (`$7,297M / 34건`)
중국 자본 유입은 **(1) 초대형 지방 국유 산업펀드**, **(2) 민간 유니콘의 연속 메가 라운드**, **(3) 홍콩(HKEX)·본토 IPO 출구 전략**의 3중 구조입니다.
- **국유 산업펀드**: 베이징 로보틱스 펀드(**\$1,400M**), 선전 AI·로보틱스 펀드(**\$1,400M**), 상하이 임바디드 AI 펀드(**\$140M**) 등 합계 약 <strong>\$2.94B(전체의 40%)</strong>가 인프라·기초 연구·부품 국산화의 마중물 역할을 합니다.
- **민간 메가 라운드 & 스핀아웃**: **XPeng Robotics (IRON)**(\$900M / \$6.3B 밸류), **Galbot**(\$350M Growth + \$300M Strategic / \$2.8B–\$3.0B), **LimX Dynamics**(\$200M Series B + \$200M Pre-IPO / \$2.1B), **RobotEra**(\$200M Series B + \$140M Series A+), **EngineAI**(\$200M Series B / \$1.45B), **AgiBot**(\$200M Series B+ / \$2.0B), **Leju**(\$200M Pre-IPO), **Booster**(\$150M), **Unitree**(\$140M Series B2), **Fourier**(\$109M Series E), **Astribot**(\$100M Series A+).
- **자본시장 IPO**: **UBTECH**(HKEX:9880, \$130M), **RoboSense**(HKEX:2498, \$126M), **Dobot**(HKEX:2432, \$97M)이 상장에 성공하며 후속 유니콘의 밸류에이션 기준점을 형성했습니다.

### 7.2 정책 로드맵과 2028 국가표준 (`data/policies.json` 9건)
- **2023**: 공업정보화부(MIIT) *휴머노이드 로봇 혁신·발전 지도의견*: 2025년 핵심 기술 자립 및 양산, 2027년 글로벌 선도 공급망 목표 명시.
- **2023–2027 지방 액션플랜**: 베이징(2023–2025), 상하이(2023–2025), 저장성(2024), 안후이/허페이(2024), 선전 임바디드 AI(2025–2027).
- **2025–2028 표준화 체계**: `SAC/TC591` 국가로봇표준화위원회를 축으로 **2028년까지 100개 이상 휴머노이드·임바디드 AI 국가표준**을 구축 중입니다. 하드웨어 모듈화·뇌형 컴퓨팅·덱스터러스 핸드 인터페이스뿐 아니라 **기계 신원 고지(machine identity disclosure)** 및 **감정 모드 오프스위치(emotion-mode off switch)** 등 안전·윤리 규제가 포함됩니다.
- **2026 기술 수출통제**: 민감한 **다족·이족 보행 제어 하드웨어 및 핵심 임바디드 AI 기술**에 대한 표적 수출통제가 도입되며, 글로벌 공급망의 블록화 압력이 커지고 있습니다.

### 7.3 미·중·한 구조적 경쟁력 비교

| 비교 축 | 중국 (CN) | 미국 (US) | 한국 (KR) |
| :--- | :--- | :--- | :--- |
| **핵심 강점** | 수직 부품 공급망 · 최저가 양산 · 최대 대학/논문 밀도 · 실전 공장 파일럿 | 최상위 VLA/파운데이션 모델 · \$10B+ 민간 VC · 클라우드/GPU(NVIDIA) | 배터리·자동차·반도체 제조 · Hyundai–Boston Dynamics · 정밀 감속기/액추에이터 |
| **병목 · 리스크** | 최첨단 AI 학습 칩 제재 · 수출통제/관세 · 안전표준 글로벌 정합성 | 고가 부품 의존 · 제조원가 하락 속도 · 양산 공급망 역외 분산 | 내수 VC 규모 · 대학 논문 절대량 · 글로벌 오픈소스 영향력 |

---

## 8. 참고 자료 및 데이터 출처

- 저장소 정량 데이터: [`data/countries.json`](../data/countries.json), [`data/institutions.json`](../data/institutions.json), [`data/robots.json`](../data/robots.json), [`data/supply_chain.json`](../data/supply_chain.json), [`data/investments.json`](../data/investments.json), [`data/opensource.json`](../data/opensource.json), [`data/policies.json`](../data/policies.json)
- 학술 데이터 출처: [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/): 라이선스 고지: `.licenses/literature_search_openalex_LICENSE.txt`, `.licenses/literature_search_arxiv_LICENSE.txt`
- 주요 정책·기관 링크: [MIIT](https://www.miit.gov.cn/), [Beijing Municipal Gov.](https://www.beijing.gov.cn/), [Shanghai Municipal Gov.](https://www.shanghai.gov.cn/), [Shenzhen Municipal Gov.](https://www.sz.gov.cn/), [Zhejiang Gov.](https://www.zj.gov.cn/), [SAC/TC591](https://www.sac.gov.cn/), [X-Humanoid](https://www.x-humanoid.com/), [OpenLoong](https://github.com/loongOpen/OpenLoong-Dyn-Control), [AgiBot World](https://github.com/OpenDriveLab/AgiBot-World), [Unitree Robotics](https://www.unitree.com/), [UBTECH](https://www.ubtrobot.com/)
