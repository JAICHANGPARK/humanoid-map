---
type: Metric
title: "Market Size & Hardware BOM Share Benchmarks"
description: "Goldman Sachs·Morgan Stanley·TrendForce 시장 규모 전망 지표와 액추에이터·핸드·컴퓨팅 BOM 원가 비중 벤치마크 정의."
tags: [metric, market, bom, forecast, benchmark]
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
---

# Market Forecast Benchmarks

| Metric | Horizon | Value | Source Basis |
| :--- | :---: | :--- | :--- |
| Goldman Sachs Base Case | 2035 | **$38B** (~1.4M units) | BOM 40% 하락·로봇 LLM 가정[^doc-03] |
| Goldman Sachs Blue-Sky | 2035 | **$205B** | 가사·돌봄 조기 개화 시나리오[^doc-03] |
| Morgan Stanley Long-Term | 2050 | **$5T** (~1B installed) | 고령화·미·중 산업 육성 가정[^doc-03] |
| TrendForce Near-Term | 2025–2026 | 실매출 $1B 미만 / 5~9만 대 시범·초기 출하 | 파일럿·부품 표준화 검증기[^doc-03] |

# BOM Cost Share Definition

- **액추에이터(모터·감속기·볼/롤러 스크류·인코더)**: 전체 BOM의 약 **50–60%** (중국 공급망 합성 기준 ~**55%**).[^doc-03][^doc-09]
- **덱스터러스 핸드 & 촉각 센서**: 약 **15–20%** (합성 기준 ~**18%**).[^doc-03][^doc-09]
- **AI 컴퓨팅·비전/LiDAR·배터리·외장 프레임**: 나머지 **약 20–30%** (합성 기준 연산·센서·배터리 ~17%, 구조물 등 기타 잔여).[^doc-03][^doc-09]

# Related Concepts

- [글로벌 시장 규모 및 BOM 구조](../research/market-and-bom.md), [공급망 데이터셋](../datasets/supply-chain.md), [로봇 데이터셋](../datasets/robots.md)

[^doc-03]: 03. 글로벌 휴머노이드 시장 규모 전망 및 지역별 로봇 카탈로그
[^doc-09]: 09. 중국 휴머노이드 로봇 생태계 심층 분석
