---
type: Research Report
title: "Global Humanoid Market Forecasts & BOM Structure"
description: "Goldman Sachs·Morgan Stanley·TrendForce 시장 규모 전망 비교, 액추에이터·핸드 중심 BOM 원가 하락 곡선 및 폼팩터 분화 분석."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/03-global-market-size-and-robots.md
tags: [research, market, bom, pricing, form-factor]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: doc-03
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/03-global-market-size-and-robots.md
    title: "03. 글로벌 휴머노이드 시장 규모 전망 및 지역별 로봇 카탈로그"
    author: "team:humanoid-map"
  - id: doc-09
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/09-china-humanoid-deep-dive.md
    title: "09. 중국 휴머노이드 로봇 생태계 심층 분석"
    author: "team:humanoid-map"
  - id: robots-ds
    resource: /datasets/robots.md
    title: "Robots Catalog Dataset (data/robots.json)"
---

# Market Size Forecasts

| Institution | Target Year | Forecast Market Size | Volume / Adoption | Key Assumptions |
| :--- | :---: | :--- | :--- | :--- |
| **Goldman Sachs (Base)** | 2035 | **$38B** (기존 $6B 대비 6배 상향) | ~140만 대 | BOM 원가 40% 조기 하락, 로봇 LLM 발전 |
| **Goldman Sachs (Blue-Sky)** | 2035 | 최대 **$205B** | 다산업 범용 상용화 | 가사·돌봄 시장 조기 개화 |
| **Morgan Stanley** | 2050 | **$5T** | 약 **10억 대** 운용 | 고령화·노동력 부족, 미·중 산업 육성 |
| **TrendForce / 업계 컨센서스** | 2025–2026 | 실매출 $1B 미만 → 양산 검증기 | 연간 5~9만 대 시범·초기 출하 | 자동차·물류 파일럿, 부품 표준화 |

위 수치는 공개 보고서·기관 추정치 기반이며 가정에 따른 변동 폭이 큽니다.[^doc-03]

# BOM Cost Breakdown & Unit Price Compression

- **원가 비중(추정 합의)**: 액추에이터(모터·감속기·볼/롤러 스크류·인코더)가 약 **50–60%**(중국 심층 합성 기준 ~55%), 다자유도 덱스터러스 핸드와 촉각 센서가 **15–20%**(합성 기준 ~18%), 온보드 AI 컴퓨팅·센서·배터리·외장 프레임이 나머지를 차지합니다.[^doc-03][^doc-09]
- **단가 압축**: 과거 연구용 플랫폼($150,000–$250,000)에서 2024–2026년 양산형 플랫폼 기준 **$12,000–$30,000대**로 하락했고, 초저가 라인업(`Unitree R1` $5,900+, `Noetix N2/Bumi` $1,400–$5,500, `EngineAI SA01` ~$5,300)까지 등장했습니다.[^doc-03][^doc-09]

# Form-Factor Divergence

정본 [로봇 데이터셋](../datasets/robots.md)(145종) 기준 **2족보행(`bipedal_humanoid`, 88종)**은 계단·험지 등 범용성에서 강점을 보이며, **휠드 휴머노이드(`wheeled_humanoid`, 29종)**(`Galbot G1`, `RB-Y1`, `HMND 01 Wheeled`, `AI Worker`)는 2025–2027년 단기 공장·물류 ROI를 빠르게 선점하고 있습니다.[^robots-ds][^doc-03]

# Related Concepts

- [공급망 데이터셋](../datasets/supply-chain.md), [시장 및 BOM 벤치마크 지표](../metrics/market-and-bom-benchmarks.md)
- 지역별 분석: [중국 생태계](../regions/china-ecosystem.md), [미국·북미](../regions/us-and-north-america.md), [한국·동아시아](../regions/korea-and-east-asia.md), [유럽·신흥 허브](../regions/europe-and-emerging-hubs.md)

[^doc-03]: 03. 글로벌 휴머노이드 시장 규모 전망 및 지역별 로봇 카탈로그
[^doc-09]: 09. 중국 휴머노이드 로봇 생태계 심층 분석
[^robots-ds]: Robots Catalog Dataset (data/robots.json)
