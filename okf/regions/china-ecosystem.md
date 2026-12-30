---
type: Regional Analysis
title: "China Humanoid Ecosystem Deep Dive (CN)"
description: "4대 클러스터(선전·베이징·항저우·상하이), 49개 플랫폼, 29개 부품 공급사, 129개 기관, 88개 오픈소스, $7,297M 자본 구조를 분석한 중국 심층 리포트."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/09-china-humanoid-deep-dive.md
tags: [region, china, clusters, supply-chain, embodied-ai]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: doc-09
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/09-china-humanoid-deep-dive.md
    title: "09. 중국 휴머노이드 로봇 생태계 심층 분석"
    author: "team:humanoid-map"
  - id: countries-ds
    resource: /datasets/countries.md
    title: "Countries Macro Dataset (data/countries.json)"
  - id: robots-ds
    resource: /datasets/robots.md
    title: "Robots Catalog Dataset (data/robots.json)"
---

중국(`CN`)은 **하드웨어 플랫폼(49대), 핵심 부품 공급망(29개사), 매핑 대학·연구소(129개), 보행(8,064)·조작(24,264)·휴머노이드(12,674) 논문 규모**에서 세계 1위를 기록하고 있습니다.[^countries-ds] 반면 **VLA 논문(26,566 vs 30,669), 오픈소스(88 vs 114), 트래킹 투자 총액($7,297M vs $10,099M)**은 미국이 근소하게 앞섭니다.[^countries-ds] (초기 `docs/09`의 기관 수 107개는 현재 정본 129개로 확장됨.)

# "1+N" Four Regional Clusters (43 of 49 Platforms = 87.8%)

| Cluster | Robots | Identity & Anchor Infrastructure | Representative OEMs & Supply Chain |
| :--- | ---: | :--- | :--- |
| **Shenzhen** (난산 로봇밸리) | 15 | 양산·부품·수출 심장부, 선전 AI·로보틱스 펀드($1.4B), 3시간 부품 조달권 | `UBTECH`, `LimX`, `EngineAI`, `Leju`, `Pudu`, `Dobot`, `Astribot`, `PaXini`, `Zhaowei`, `Inovance`, `RoboSense`, `Livox`, `Orbbec` |
| **Beijing** (이좡·하이뎬) | 11 | 국가 브레인(`X-Humanoid/Tiangong`)·대학 스핀오프·표준, 베이징 로보틱스 펀드($1.4B) | `Galbot`, `RobotEra`, `Booster`, `Noetix`, `Galaxea`, `Xiaomi`, `Inspire Robots`, `D-Robotics` |
| **Hangzhou** (저장성) | 9 | 민간 주도 가격 파괴("항저우 육소룡"), 저장대 인재망 | `Unitree`, `DEEP Robotics`, `MirrorMe`, `BrainCo`, `Sanhua`, `Shuanghuan` |
| **Shanghai** (장장 로봇밸리) | 8 | 5,000m²+ 국가 이기종 훈련장(약 100대 동시 수집), `OpenLoong/Qinglong`, `Shanghai AI Lab` | `AgiBot`, `Fourier`, `Kepler`, `DroidUp`, `Moons' Industries`, `Hesai` |
| **Other Hubs** | 6 | EV 크로스오버·감속기·보행 원천연구 (광저우·쑤저우·우후·하얼빈) | `XPeng IRON`, `GAC GoMate`, `MagicLab`, `Leaderdrive`, `Chery Mornine`, `HIT` |

# R&D, Platforms & Supply Chain Density

- **Top 대학·연구소**: `Tsinghua`(휴머노이드 1,258 / 조작 2,349 / VLA 3,247), `SJTU`(811), `ZJU`(782), `CAS`(769, 피인용 39.2M), `PKU`(663), `HIT`(보행 **661편** 1위).[^doc-09]
- **4티어 플랫폼(49대)**: Tier 1 양산 리더(`Unitree R1/G1/H2`, `AgiBot A2/G1/X1`, `UBTECH Walker S1/S2`), Tier 2 임바디드 AI 스타트업(`Galbot`, `RobotEra`, `LimX`, `EngineAI`, `Fourier`, `Kepler`), Tier 3 EV/가전 크로스오버(`XPeng IRON` $900M 스핀아웃, `GAC GoMate`, `Chery`, `Xiaomi`), Tier 4 국가 오픈 레퍼런스(`Tiangong`, `Qinglong/OpenLoong`).[^doc-09][^robots-ds]
- **수직 계열화 BOM(29개사)**: 감속기(`Leaderdrive`, `Shuanghuan`), 스크류·액추에이터(`Sanhua`, `Tuopu`, `Hengli`), 모터(`Moons'`, `Zhaowei`, `Inovance`), 핸드·촉각(`Inspire`, `BrainCo`, `PaXini`, `Keli`), LiDAR·비전(`Hesai`, `RoboSense`, `Livox`, `Orbbec`), AI SoC(`D-Robotics`, `Black Sesame`), 배터리(`CATL`, `EVE`).[^doc-09]
- **오픈소스(88개)**: `taichi`(28,524★), `tianshou`, `RLinf`, `starVLA`, `unitree_rl_gym`, `AgiBot-World`, `Humanoid-Gym`, `RoboticsDiffusionTransformer`, `InternNav`, `UniVLA`.[^doc-09]

# Capital, Standards & CN–US–KR Comparison

- **자본 구조($7,297M / 34건)**: 베이징($1.4B)·선전($1.4B)·상하이($140M) 국유 펀드 약 **40%** + 민간 메가 라운드(`XPeng IRON` $900M, `Galbot`, `LimX`, `RobotEra`, `EngineAI`) + IPO(`UBTECH` HKEX:9880, `RoboSense` HKEX:2498, `Dobot` HKEX:2432).[^doc-09]
- **정책·표준**: `MIIT` 지도의견(2023), `SAC/TC591` **2028년 100개+ 국가표준**(기계 신원 고지·감정 오프스위치 포함), 2026년 보행 제어 하드웨어·임바디드 AI 표적 수출통제.[^doc-09]

| Axis | China (`CN`) | United States (`US`) | South Korea (`KR`) |
| :--- | :--- | :--- | :--- |
| Core Strength | 수직 부품 공급망 · 최저가 양산 · 최대 대학/논문 밀도 | 최상위 VLA · $10B+ 민간 VC · GPU/시뮬(NVIDIA) | 배터리·자동차·반도체 · Hyundai–BD · 정밀 액추에이터 |
| Bottleneck | 첨단 AI 학습 칩 제재 · 수출통제/관세 | 고가 부품 의존 · 양산 공급망 역외 분산 | 내수 VC 규모 · 논문 절대량 · 글로벌 오픈소스 영향력 |

# Related Concepts

- [미국·북미](us-and-north-america.md), [한국·동아시아](korea-and-east-asia.md), [공급망 데이터셋](../datasets/supply-chain.md), [국가별 정책 전략](../policies/national-strategies-matrix.md), [지정학·수출 통제](../policies/geopolitics-and-export-controls.md)

[^doc-09]: 09. 중국 휴머노이드 로봇 생태계 심층 분석
[^countries-ds]: Countries Macro Dataset (data/countries.json)
[^robots-ds]: Robots Catalog Dataset (data/robots.json)
