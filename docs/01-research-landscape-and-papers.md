# 01. 휴머노이드·로보틱스 연구 지형 및 논문 지도 매핑 분석

> 데이터 출처 안내: 본 문서는 **OpenAlex** (`literature-search-openalex` 스킬, https://help.openalex.org/) 및 **arXiv** (`literature-search-arxiv` 스킬, https://info.arxiv.org/help/api/index.html) API를 통해 `2026-12-30`에 실측 수집한 데이터를 기반으로 작성되었습니다. 개별 논문의 라이선스는 각 출처 URL에서 별도 확인해야 합니다.

## 1. 국가별 연구 생산량 (OpenAlex, 2020–2026)

![VLA and manipulation research drove a 23x publication surge from 2010 to 2026](visuals/02_research_surge_small_multiples.png)
*Sources: OpenAlex API yearly publication counts (2010 to 2026), stored in `data/trends.json` (CC0).*

OpenAlex 집계(`data/raw/openalex_*_by_country.json`) 기준, **중국과 미국이 양강 체제**를 형성하고 있으며 유럽(영국·독일·이탈리아·프랑스·네덜란드·스위스), 동아시아(일본·한국·홍콩·싱가포르), 인도·캐나다·호주가 뒤를 잇고 있습니다.

| 순위 | 국가 | 코드 | Humanoid 검색 논문 | Locomotion & Control (`T10879`) | Manipulation & Learning (`T10653`) | 매핑 기관 수 |
| :---: | :--- | :---: | ---: | ---: | ---: | ---: |
| 1 | China | `CN` | 12,674 | 8,064 | 24,264 | 28 |
| 2 | United States | `US` | 11,857 | 4,973 | 13,879 | 26 |
| 3 | United Kingdom | `GB` | 5,227 | 1,269 | 4,334 | 9 |
| 4 | Germany | `DE` | 4,844 | 1,296 | 5,481 | 4 |
| 5 | Japan | `JP` | 4,061 | 3,228 | 5,592 | 5 |
| 6 | Italy | `IT` | 3,639 | 952 | 3,139 | 3 |
| 7 | France | `FR` | 2,717 | 729 | 1,792 | 4 |
| 8 | India | `IN` | 2,586 | 932 | 1,922 | 0* |
| 9 | South Korea | `KR` | 2,354 | 960 | 2,973 | 2 |
| 10 | Canada | `CA` | 2,146 | 636 | 1,836 | 3 |
| 11 | Australia | `AU` | 1,713 | 276 | 1,367 | 0* |
| 12 | Spain | `ES` | 1,679 | 372 | 1,343 | 0* |
| 13 | Netherlands | `NL` | 1,675 | 420 | 845 | 3 |
| 14 | Hong Kong | `HK` | 1,518 | 415 | 2,533 | 4 |
| 15 | Switzerland | `CH` | 1,290 | 518 | 1,163 | 2 |
| 16 | Singapore | `SG` | 1,156 | 360 | 1,876 | 2 |

> *주석: 현재 `institutions.json`은 글로벌 상위 100개 집중 기관만 배치 수집한 결과입니다. Phase 2에서는 국가별 Top 5 대학(인도 IIT, 호주 CSIRO/QUT, 스페인 UPC/CSIC 등)을 추가 배치 수집해 28개국 전체에 기관 핀을 채울 수 있습니다.*

## 2. 글로벌 Top 20 대학·연구소 (지도 매핑 검증 완료)

[`data/institutions.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/institutions.json) 및 [`data/geo/institutions.geojson`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/geo/institutions.geojson) 에 **ROR ID + WGS84 좌표(`lat`/`lng`)** 와 함께 저장된 상위 20개 기관입니다.

| 순위 | 기관명 | 국가 / 도시 | Humanoid 논문 | Locomotion 논문 | 좌표 (`lat, lng`) | 주요 연구실 / 대표 분야 |
| :---: | :--- | :--- | ---: | ---: | :---: | :--- |
| 1 | Tsinghua University | CN / Beijing | 1,258 | 384 | `39.9075, 116.3972` | IIIS, Dept. of Automation (Embodied AI, RobotEra) |
| 2 | CNRS (incl. LAAS-CNRS) | FR / Paris/Toulouse | 1,095 | 397 | `48.8534, 2.3488` | LAAS-CNRS Gepetto (Pinocchio, MPC/WBC) |
| 3 | Italian Institute of Technology | IT / Genoa | 888 | 308 | `44.4048, 8.9444` | iCub / ergoCub / Centauro |
| 4 | Carnegie Mellon University | US / Pittsburgh | 818 | 275 | `40.4406, -79.9959` | Robotics Institute, LeCAR Lab (OmniH2O, ASAP) |
| 5 | Shanghai Jiao Tong University | CN / Shanghai | 811 | 423 | `31.2222, 121.4581` | Machine Vision & Intelligence, AgiBot World |
| 6 | Zhejiang University | CN / Hangzhou | 782 | 446 | `30.2937, 120.1614` | Legged Locomotion, Control Science |
| 7 | Chinese Academy of Sciences | CN / Beijing | 769 | 408 | `39.9075, 116.3972` | Automation & Shenyang Robotics Institutes |
| 8 | The University of Tokyo | JP / Tokyo | 670 | 338 | `35.6895, 139.6917` | JSK Lab (Jouhou System Kougaku) |
| 9 | Peking University | CN / Beijing | 663 | 125 | `39.9075, 116.3972` | Embodied AI Lab (Galbot 연계) |
| 10 | Stanford University | US / Stanford | 654 | 142 | `37.4241, -122.1661` | IRIS Lab, TML (HumanPlus, ToddlerBot, OpenVLA) |
| 11 | UC Berkeley | US / Berkeley | 647 | 166 | `37.8716, -122.2728` | Hybrid Robotics Lab, BAIR (Berkeley Humanoid) |
| 12 | Harbin Institute of Technology | CN / Harbin | 608 | 661 | `45.7500, 126.6500` | Space & Legged Robotics |
| 13 | Technical University of Munich | DE / Munich | 603 | 207 | `48.1374, 11.5755` | MIRMI (RIG 주관) |
| 14 | MIT | US / Cambridge | 583 | 204 | `42.3751, -71.1056` | Biomimetic Robotics Lab, CSAIL (MIT Cheetah, QDD) |
| 15 | Nanyang Technological University | SG / Singapore | 537 | 128 | `1.2897, 103.8501` | Robotic Research Centre (RRC) |
| 16 | Georgia Tech | US / Atlanta | 511 | 313 | `33.7490, -84.3880` | Legged Locomotion & Control |
| 17 | ETH Zurich | CH / Zurich | 504 | 263 | `47.3667, 8.5500` | Robotic Systems Lab (RSL), ETH AI Center (ANYmal) |
| 18 | National University of Singapore | SG / Singapore | 498 | 180 | `1.2897, 103.8501` | Advanced Robotics Centre |
| 19 | The University of Osaka | JP / Osaka | 470 | 274 | `34.6938, 135.5011` | HRI & Android Research |
| 20 | University of Oxford | GB / Oxford | 425 | 109 | `51.7522, -1.2560` | Oxford Robotics Institute |

## 3. 휴머노이드 연구 패러다임 진화사 (2018 → 2026)

1. **QDD & Convex MPC 혁명 (2018–2020)**: MIT Cheetah 3 / Mini Cheetah가 유압 중심의 고가 로봇에서 **저감속비 준직접구동(QDD) + 전기식 + Convex MPC** 로 패러다임을 전환.
2. **RL Sim-to-Real 보행 (2019–2023)**: ETH Zurich(ANYmal) & KAIST(Hound)에서 대규모 병렬 강화학습 정책이 험지 보행을 정복하며 2족 휴머노이드(Digit, Unitree H1/G1)로 전이.
3. **VLM/VLA 로봇 파운데이션 모델 (2023–2025)**: RT-1 → RT-2 → Open X-Embodiment → OpenVLA → $\pi_0$ → GR00T N1으로 이어지며 언어·시각 지시를 연속 행동 토큰으로 직결.
4. **전신 모션 트래킹 & 충돌 해소 (2024–2026)**: HumanPlus, OmniH2O, ASAP를 거쳐 2026년 12월 arXiv 최신 연구(`OmniTree`, `FlashMimic`, `MimicDuo`, `HERON-E0`)는 **수만 개 이종 모션의 동시 추적, 비행(점프) 물리 감사, 미분가능 물리 공동 설계** 로 고도화 중.

## 4. 저자-소속 대학 지도 매핑 방법론 및 데이터 품질 노트

- **정확한 매핑 파이프라인**:
  1. `openalex_cli.py` 로 논문(`authorships.institutions.id`) 추출
  2. `filter institutions --filter "id:I1|I2|..."` 배치 호출로 `ror`, `geo.latitude`, `geo.longitude`, `country_code` 확보
  3. **주의점 (Precision Hygiene)**: OpenAlex 키워드 검색(`--search "humanoid robot"`)은 본문에 해당 단어가 언급된 범용 AI 모델(`GPT-4`, `Qwen2-VL` 등)을 일부 포함합니다. Phase 2 운영 파이프라인에서는 `topics.id:T10879|T10653|T10709` 토픽 필터를 병합해 순수 로보틱스 논문 정밀도를 높이는 것을 권장합니다.
  4. **arXiv 프리프린트 보완**: arXiv API는 기관 좌표 필드를 제공하지 않으므로, PDF/TeX 메타데이터 또는 발표 3–6개월 후 OpenAlex 인덱싱 시 자동 연결하는 하이브리드 구조를 사용합니다.

## 5. 사용된 핵심 논문 URL 목록 (OpenAlex / arXiv / Curated)

전체 190편 목록은 [`data/papers.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/papers.json) 에 수록되어 있으며, 본 보고서에 직접 인용된 대표 URL은 다음과 같습니다.

### 큐레이션 랜드마크 논문 (12편)
- Dynamic Locomotion in the MIT Cheetah 3 Through Convex MPC (2018): https://doi.org/10.1109/IROS.2018.8594448
- Mini Cheetah (2019): https://doi.org/10.1109/ICRA.2019.8793865
- Learning agile and dynamic motor skills for legged robots (ETH/KAIST, 2019): https://doi.org/10.1126/scirobotics.aau5872
- HOUND: High-Speed Quadruped Robot (KAIST, 2023): https://arxiv.org/abs/2312.16368
- Open X-Embodiment & RT-X (2023): https://arxiv.org/abs/2310.08864
- OpenVLA (2024): https://arxiv.org/abs/2406.09246
- $\pi_0$: Vision-Language-Action Flow Model (2024): https://arxiv.org/abs/2410.24164
- HumanPlus (Stanford, 2024): https://arxiv.org/abs/2406.10454
- OmniH2O (CMU, 2024): https://arxiv.org/abs/2406.08858
- ASAP (CMU, 2025): https://arxiv.org/abs/2502.01143
- AgiBot World Colosseo (2025): https://arxiv.org/abs/2503.06669
- GR00T N1 (NVIDIA, 2025): https://arxiv.org/abs/2503.14734

### OpenAlex 고인용 주요 논문 (발췌)
- GPT-4 Technical Report (2023): https://doi.org/10.48550/arxiv.2303.08774
- $\pi_0$: A Vision-Language-Action Flow Model (RSS 2025): https://doi.org/10.15607/rss.2025.xxi.010
- RT-2 (2023): https://doi.org/10.48550/arxiv.2307.15818
- PaLM-E (2023): https://doi.org/10.48550/arxiv.2303.03378
- RT-1 (RSS 2023): https://doi.org/10.15607/rss.2023.xix.025
- Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware / ACT (RSS 2023): https://doi.org/10.15607/rss.2023.xix.016
- Voyager: An Open-Ended Embodied Agent with LLMs (2024): https://doi.org/10.48550/arxiv.2305.16291
- Qwen2-VL (2024): https://doi.org/10.48550/arxiv.2409.12191

### arXiv 최신 프리프린트 (`cs.RO`, 2026년 12월 발췌)
- OmniTree (2026-12-29): https://arxiv.org/abs/2612.46645v1
- Do Humanoid Motion Trackers Execute the Flights They Are Asked For? (2026-12-29): https://arxiv.org/abs/2612.46197v1
- Event-Preserving Whole-Body Control for Humanoid Dancing (2026-12-29): https://arxiv.org/abs/2612.45721v1
- EmoLo: Emotion-Inspired Expressive Locomotion (2026-12-28): https://arxiv.org/abs/2612.45594v1
- FlashMimic (2026-12-28): https://arxiv.org/abs/2612.45543v1
- MimicDuo (2026-12-28): https://arxiv.org/abs/2612.45358v2
- Bilaterally Equivariant and Modular Architecture (2026-12-28): https://arxiv.org/abs/2612.45000v1
- PACT: Learning Perceptive Humanoid Traversal (2026-12-28): https://arxiv.org/abs/2612.44993v1
- HERON-E0: Scaling Unified Skill Learning (2026-12-28): https://arxiv.org/abs/2612.44790v1
- Learning Decision-Aware Forward Dynamics (2026-12-28): https://arxiv.org/abs/2612.44446v1
