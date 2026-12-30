---
type: Metric
title: "Country Ecosystem & Tracked Capital KPIs"
description: "scripts/build_research_datasets.py가 국가 단위로 롤업하는 생태계 KPI와 조건부 목표액·공공 프로그램·미공개 금액(null) 회계 규칙."
tags: [metric, kpi, funding, rollup, accounting]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: countries-ds
    resource: /datasets/countries.md
    title: "Countries Macro Dataset (data/countries.json)"
  - id: inv-ds
    resource: /datasets/investments.md
    title: "Investments & Capital Flows Dataset (data/investments.json)"
  - id: doc-08
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/08-data-dictionary-and-sources.md
    title: "08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스"
    author: "team:humanoid-map"
---

# Rollup KPI Definitions (`data/countries.json`)

| KPI Field | Definition | Global Sum (Live) |
| :--- | :--- | ---: |
| `mapped_institutions_count` | 해당 국가에 매핑된 OpenAlex 대학·연구소 수 | 600 |
| `tracked_robots_count` | 해당 국가에 등록된 로봇 플랫폼 수 | 145 |
| `tracked_supply_chain_count` | 해당 국가에 등록된 핵심 부품 공급사 수 | 91 |
| `tracked_opensource_count` | 해당 국가에 귀속된 GitHub 오픈소스 저장소 수 | 286 |
| `tracked_policies_count` | 해당 국가 관할 정책·규제·표준 건수 | 62 |
| `tracked_funding_rounds_count` | 해당 국가 투자·M&A·IPO·공공 프로그램 건수 | 101 |
| `tracked_funding_usd_m` | `amount_usd_m`가 수치로 공개된 레코드 단순 합산 (USD 백만 달러) | **$33,513.5M** |

# Accounting Rules & Caveats

- **미공개 금액 처리**: IPO 등 금액이 공개되지 않은 레코드는 `0`이 아니라 `null`로 유지합니다.[^doc-08][^inv-ds]
- **조건부·다년간 프로그램 합산 주의**: `tracked_funding_usd_m`은 민간 확정 VC 라운드뿐 아니라 **조건부 목표액**(예: `NEURA Series C $1,400M`), **다년간 공공/컨소시엄 예산**(예: `K-Humanoid Alliance $720M by 2030`, `IndiaAI $1,200M`), **대형 M&A 발표액**(예: `SoftBank-ABB $5,375M`), **기업 CapEx**(`Hyundai Atlas $2,100M`)를 포괄하므로, 순수 민간 VC 비교 시 `round_type` 필터링이 필수입니다.[^inv-ds][^countries-ds]

# Related Concepts

- [국가 데이터셋](../datasets/countries.md), [투자 데이터셋](../datasets/investments.md), [글로벌 자본 흐름](../research/global-capital-flows.md)

[^countries-ds]: Countries Macro Dataset (data/countries.json)
[^inv-ds]: Investments & Capital Flows Dataset (data/investments.json)
[^doc-08]: 08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스
