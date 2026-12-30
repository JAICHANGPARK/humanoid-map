---
type: Dataset
title: "Investments & Capital Flows Dataset (data/investments.json)"
description: "2021–2026년 글로벌 휴머노이드 VC 라운드, M&A, IPO, 국부펀드·공공 R&D 101건(집계 총액 $33,513.5M)의 출처 명시 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/investments.json
tags: [dataset, investments, funding, vc, ma, ipo]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: inv-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/investments.json
    title: "data/investments.json (101 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: doc-04
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/04-global-investment-and-funding.md
    title: "04. 글로벌 휴머노이드 투자 규모 및 자본 흐름 (2024–2026)"
    author: "team:humanoid-map"
---

`data/investments.json`은 한 행이 **개별 투자 라운드·M&A·IPO·전략적 CapEx·국책 펀드 1건**을 나타내는 데이터셋으로, 총 **101건**, 집계 합계 **$33,513.5M** 규모입니다.[^inv-json] 모든 레코드는 `source_url`과 명시적 `source_name` 출처 표기를 의무화합니다.[^inv-json]

# Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` / `entity` | string | 고유 ID 및 기업·프로그램명 |
| `country_code` / `city` / `lat` / `lng` | string / number | ISO-2 국가코드, 도시, WGS84 좌표 |
| `round_type` | string | 유형 (`Series A`, `Series B`, `M&A Acquisition`, `IPO`, `Government Fund`, `Public R&D Program` 등) |
| `amount_usd_m` | number / null | 공개 금액(USD 백만 달러, 미공개 시 `null`) |
| `valuation_usd_m` | number / null | 기업가치(USD 백만 달러, 미공개 시 `null`) |
| `date` | string | 발표·완료 일자 |
| `lead_investors` | string | 주요 투자자·주도 기관 |
| `source_url` / `source_name` | string | 검증 출처 URL 및 출처 기관명 |

# Caveats & Related Concepts

- 다년간 공공 프로그램(예: `K-Humanoid Alliance $720M by 2030`, `IndiaAI $1,200M`), 조건부 목표액(예: `NEURA Series C $1,400M`), 초대형 M&A(예: `SoftBank-ABB $5,375M`)가 동일 금액 합산에 포함되어 있으므로 해석 시 [자본 및 생태계 KPI 지표](../metrics/capital-and-ecosystem-kpis.md)의 회계 주석을 확인하세요.[^inv-json][^doc-04]
- 초기 문서(`docs/04`)의 36건 수치는 확장 이전 기준입니다.
- 자본 흐름 심층 분석: [글로벌 투자 및 자본 흐름](../research/global-capital-flows.md).

[^inv-json]: data/investments.json (101 records)
[^doc-04]: 04. 글로벌 휴머노이드 투자 규모 및 자본 흐름 (2024–2026)
