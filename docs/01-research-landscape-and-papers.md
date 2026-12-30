# 01. 휴머노이드·로보틱스 연구 지형 및 논문 지도 매핑 분석

> 데이터 출처 안내: 본 문서는 **OpenAlex** (`literature-search-openalex` 스킬, https://help.openalex.org/) 및 **arXiv** (`literature-search-arxiv` 스킬, https://info.arxiv.org/help/api/index.html) API를 통해 `2026-12-30`에 실측 수집한 데이터를 기반으로 작성되었습니다. 개별 논문의 라이선스는 각 출처 URL에서 별도 확인해야 합니다.

## 1. 국가별 연구 생산량 (OpenAlex, 2020–2026)

![Strict OpenAlex title/abstract and topic trends from 2010 to 2026](visuals/02_research_surge_small_multiples.png)
*Sources: OpenAlex API yearly publication counts (2010 to 2026) using strict `title_and_abstract.search` exact phrases and curated Topic IDs (`T10879`, `T10653`), stored in `data/trends.json` (CC0).*

OpenAlex 제목·초록 기준 집계(`data/raw/openalex_*_by_country.json`, 본문 단순 언급 제외) 기준, **휴머노이드(`title_and_abstract.search:"humanoid robot"`) · VLA(`title_and_abstract.search:"vision-language-action"`) · 보행(`T10879`) · 매니퓰레이션(`T10653`) · 일반 로보틱스(`title_and_abstract.search:robotics`)** 5개 트랙으로 분리 집계했습니다. 모든 국가·기관 집계는 다국적 공저 논문을 참여 국가/기관별로 각각 1건씩(full counting) 반영합니다.

| 순위 | 국가 | 코드 | 휴머노이드 (엄격) | VLA (엄격) | Locomotion (`T10879`) | Manipulation (`T10653`) | 일반 로보틱스 (벤치마크) | 매핑 기관 수 |
| :---: | :--- | :---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | China | `CN` | 1,902 | 1,935 | 8,064 | 24,264 | 108,399 | 129 |
| 2 | United States | `US` | 1,127 | 885 | 4,973 | 13,879 | 76,014 | 126 |
| 3 | Japan | `JP` | 735 | 96 | 3,228 | 5,592 | 27,158 | 37 |
| 4 | Germany | `DE` | 671 | 132 | 1,296 | 5,481 | 23,815 | 27 |
| 5 | Italy | `IT` | 631 | 39 | 952 | 3,139 | 20,468 | 16 |
| 6 | United Kingdom | `GB` | 455 | 146 | 1,269 | 4,334 | 23,431 | 33 |
| 7 | India | `IN` | 420 | 43 | 932 | 1,922 | 27,000 | 12 |
| 8 | France | `FR` | 353 | 31 | 729 | 1,792 | 13,491 | 30 |
| 9 | South Korea | `KR` | 329 | 242 | 960 | 2,973 | 16,161 | 23 |
| 10 | Canada | `CA` | 200 | 88 | 636 | 1,836 | 11,003 | 16 |
| 11 | Australia | `AU` | 160 | 111 | 276 | 1,367 | 8,382 | 21 |
| 12 | Hong Kong | `HK` | 154 | 358 | 415 | 2,533 | 7,377 | 7 |
| 13 | Netherlands | `NL` | 118 | 20 | 420 | 845 | 7,027 | 12 |
| 14 | Spain | `ES` | 114 | 19 | 372 | 1,343 | 10,958 | 17 |
| 15 | Singapore | `SG` | 111 | 254 | 360 | 1,876 | 5,932 | 7 |
| 16 | Switzerland | `CH` | 104 | 33 | 518 | 1,163 | 6,423 | 7 |

> *주석: 현재 `data/institutions.json`에는 글로벌 **600개** 대학·기업·연구소가 ROR/WGS84 좌표와 함께 매핑되어 있습니다.*

## 2. 글로벌 Top 20 대학·연구소 (엄격 휴머노이드 기준, 지도 매핑 검증 완료)

[`data/institutions.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/institutions.json) 및 [`data/geo/institutions.geojson`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/geo/institutions.geojson) 에 **ROR ID + WGS84 좌표(`lat`/`lng`)** 와 함께 저장된 상위 20개 기관입니다.

| 순위 | 기관명 | 국가 / 도시 | 휴머노이드 | VLA | 보행 제어 (`T10879`) | 매니퓰레이션 (`T10653`) | 일반 로보틱스 | 좌표 (`lat, lng`) | 주요 연구실 / 대표 분야 |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: | :---: | :--- |
| 1 | Italian Institute of Technology | IT / Genoa | 264 | 9 | 308 | 547 | 1,819 | `44.4048, 8.9444` | IIT (iCub / ergoCub / Centauro) |
| 2 | CNRS (incl. LAAS-CNRS) | FR / Paris | 195 | 10 | 397 | 718 | 4,167 | `48.8534, 2.3488` | LAAS-CNRS (Gepetto Team) |
| 3 | Harbin Institute of Technology | CN / Harbin | 144 | 114 | 661 | 1,207 | 4,463 | `45.7500, 126.6500` | HIT State Key Lab of Robotics and System |
| 4 | Tsinghua University | CN / Beijing | 137 | 397 | 384 | 2,349 | 4,730 | `39.9075, 116.3972` | IIIS, Dept. of Automation |
| 5 | Chinese Academy of Sciences | CN / Beijing | 130 | 166 | 408 | 1,801 | 6,602 | `39.9075, 116.3972` | Automation & Shenyang Robotics |
| 6 | Beijing Institute of Technology | CN / Beijing | 119 | 43 | 498 | 632 | 3,006 | `39.9075, 116.3972` | Legged & Humanoid Control |
| 7 | University of Genoa | IT / Genoa | 110 | 0 | 90 | 310 | 1,233 | `44.4048, 8.9444` | IIT Joint Robotics & Control |
| 8 | Zhejiang University | CN / Hangzhou | 108 | 190 | 446 | 1,464 | 4,336 | `30.2937, 120.1614` | State Key Lab of Fluid Power & Mechatronics |
| 9 | The University of Tokyo | JP / Tokyo | 106 | 32 | 338 | 662 | 2,441 | `35.6895, 139.6917` | JSK Lab (Jouhou System Kougaku) |
| 10 | AIST | JP / Tsukuba | 102 | 8 | 101 | 406 | 858 | `36.0833, 140.1167` | HRP Series Humanoid Platforms |
| 11 | Shanghai Jiao Tong University | CN / Shanghai | 95 | 235 | 423 | 1,677 | 4,630 | `31.2222, 121.4581` | MVIG, Shanghai AI Lab collab |
| 12 | University of Manchester | GB / Manchester | 93 | 9 | 114 | 209 | 1,172 | `53.4810, -2.2374` | Cognitive & Humanoid Robotics |
| 13 | CNRS-AIST JRL | JP / Tsukuba | 89 | 0 | 77 | 0 | 0 | `36.0833, 140.1167` | Joint Robotics Laboratory |
| 14 | The University of Osaka | JP / Osaka | 81 | 0 | 274 | 463 | 1,617 | `34.6938, 135.5011` | Osaka Univ. Intelligent Robotics Lab |
| 15 | USTC | CN / Hefei | 74 | 119 | 197 | 716 | 1,939 | `31.8639, 117.2808` | Multi-Agent & Robotics Lab |
| 16 | Huazhong Univ. of Sci. & Tech. | CN / Wuhan | 74 | 66 | 153 | 671 | 2,523 | `30.5833, 114.2667` | Legged & Embodied Systems |
| 17 | Karlsruhe Institute of Technology | DE / Karlsruhe | 74 | 16 | 0 | 461 | 1,121 | `49.0094, 8.4044` | KIT H2T (High Performance Humanoid Tech) |
| 18 | Technical University of Munich | DE / Munich | 70 | 34 | 207 | 1,067 | 2,701 | `48.1374, 11.5755` | MIRMI (TU Munich) |
| 19 | Univ. of Chinese Academy of Sciences | CN / Beijing | 67 | 111 | 207 | 1,111 | 3,307 | `39.9075, 116.3972` | Embodied AI & Manipulation |
| 20 | DLR | DE / Cologne | 67 | 0 | 186 | 359 | 1,256 | `50.9333, 6.9500` | Institute of Robotics and Mechatronics |

## 3. 휴머노이드 연구 패러다임 진화사 (2018 → 2026)

1. **QDD & Convex MPC 혁명 (2018–2020)**: MIT Cheetah 3 / Mini Cheetah가 유압 중심의 고가 로봇에서 **저감속비 준직접구동(QDD) + 전기식 + Convex MPC** 로 패러다임을 전환.
2. **RL Sim-to-Real 보행 (2019–2023)**: ETH Zurich(ANYmal) & KAIST(Hound)에서 대규모 병렬 강화학습 정책이 험지 보행을 정복하며 2족 휴머노이드(Digit, Unitree H1/G1)로 전이.
3. **VLM/VLA 로봇 파운데이션 모델 (2023–2025)**: RT-1 → RT-2 → Open X-Embodiment → OpenVLA → $\pi_0$ → GR00T N1으로 이어지며 언어·시각 지시를 연속 행동 토큰으로 직결.
4. **전신 모션 트래킹 & 충돌 해소 (2024–2026)**: HumanPlus, OmniH2O, ASAP를 거쳐 2026년 12월 arXiv 최신 연구(`OmniTree`, `FlashMimic`, `MimicDuo`, `HERON-E0`)는 **수만 개 이종 모션의 동시 추적, 비행(점프) 물리 감사, 미분가능 물리 공동 설계** 로 고도화 중.

## 4. 저자-소속 대학 지도 매핑 방법론 및 데이터 품질 노트

- **정확한 매핑 파이프라인**:
  1. `openalex_cli.py` 로 논문(`authorships.institutions.id`) 추출
  2. `filter institutions --filter "id:I1|I2|..."` 배치 호출로 `ror`, `geo.latitude`, `geo.longitude`, `country_code` 확보
  3. **엄격 정밀도 필터 (Strict Precision Hygiene)**: 과거 OpenAlex `--search "humanoid robot"`(`fulltext.search`)는 본문·참고문헌에 두 단어가 단순 언급된 일반 AI/로봇 논문까지 과대 집계했습니다. 현재 파이프라인(`scripts/refresh_papers.py`)은 **`title_and_abstract.search:"humanoid robot"`** 및 **`title_and_abstract.search:"vision-language-action"`** 정확 구문 필터를 적용하고, 일반 로보틱스(`title_and_abstract.search:robotics`)를 별도 벤치마크 트랙으로 분리해 과대집계를 제거했습니다.
  4. **arXiv 프리프린트 보완**: arXiv API는 기관 좌표 필드를 제공하지 않으므로 `scripts/enrich_arxiv_affiliations.py`로 OpenAlex DOI/arXiv 매칭을 수행해 1,991편의 논문을 매핑된 대학·기업·연구소에 연결했습니다.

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
