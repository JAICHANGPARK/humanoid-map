---
type: Dataset
title: "Yearly Research Trends Dataset (data/trends.json)"
description: "2010년부터 2026년까지 17년간 OpenAlex 4개 트랙(휴머노이드, 보행, 조작, VLA)의 연도별 논문 출판 추이 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/trends.json
tags: [dataset, trends, openalex, time-series, vla]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: trends-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/trends.json
    title: "data/trends.json (2010–2026)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: openalex-api
    resource: https://help.openalex.org/
    title: "OpenAlex API Documentation (CC0 Metadata)"
---

`data/trends.json`은 **2010–2026년(17개 연도)** 동안 OpenAlex `publication_year` 집계로 생성된 4개 연구 트랙 시계열 데이터입니다.[^trends-json]

# Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `as_of_date` | string | 데이터 기준일 (`2026-12-30`) |
| `source` | string | 집계 출처 설명 |
| `totals` | object | 4개 트랙 17년 누적 합계 |
| `yearly[]` | array | 연도별 객체 (`year`, `humanoid`, `locomotion`, `manipulation`, `vla`) |

# 17-Year Totals & Inflection Milestones

| Track | 2010 | 2020 | 2023 | 2026 | 2010–2026 Total | Growth (2010→2026) |
| :--- | ---: | ---: | ---: | ---: | ---: | :---: |
| `humanoid` | 2,328 | 6,781 | 9,050 | 19,869 | **111,028** | 8.5x |
| `locomotion` | 3,437 | 3,479 | 3,863 | 6,591 | **68,556** | 1.9x |
| `manipulation` | 3,248 | 6,692 | 9,066 | 27,813 | **129,154** | 8.6x |
| `vla` | 2,285 | 11,033 | 17,996 | 52,413 | **213,834** | **22.9x** |

# Related Concepts

- 트랙별 쿼리 정의와 정밀도 유의사항: [4트랙 연구 성과 지표](../metrics/research-output-tracks.md).[^openalex-api]
- 패러다임 진화 해석: [글로벌 연구 지형](../research/research-landscape.md).

[^trends-json]: data/trends.json (2010–2026)
[^openalex-api]: OpenAlex API Documentation (CC0 Metadata)
