---
type: Research Report
title: "Global Investment & Capital Flows (2021–2026)"
description: "총 $33,513.5M(101건) 규모의 글로벌 휴머노이드 VC 메가 라운드·M&A·IPO·국부펀드 분석 및 크로스보더 자본 흐름."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/04-global-investment-and-funding.md
tags: [research, investment, funding, vc, ma, ipo]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: doc-04
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/04-global-investment-and-funding.md
    title: "04. 글로벌 휴머노이드 투자 규모 및 자본 흐름 (2024–2026)"
    author: "team:humanoid-map"
  - id: inv-ds
    resource: /datasets/investments.md
    title: "Investments & Capital Flows Dataset (data/investments.json)"
  - id: countries-ds
    resource: /datasets/countries.md
    title: "Countries Macro Dataset (data/countries.json)"
---

정본 [투자 데이터셋](../datasets/investments.md) 기준 **2021–2026년 101건, 총 $33,513.5M**이 트래킹되었습니다.[^inv-ds] 국가별 집계(`countries.json`)는 미국(**$10,099.0M / 29건**), 중국(**$7,297.0M / 34건**), 스위스(**$5,501.0M / 3건**, SoftBank–ABB 인수 $5,375M 포함), 한국(**$3,146.0M / 8건**, Hyundai Atlas CapEx $2,100M 및 K-Humanoid $720M 포함), 독일(**$1,765.0M / 4건**), 인도(**$1,332.0M / 2건**), 사우디아라비아(**$1,000.0M / 1건**), 이스라엘(**$917.0M / 2건**) 순입니다.[^countries-ds]

# Major Deals & Programs (Top Tracked)

| Entity | Country | Round / Type | Amount ($M) | Valuation ($M) | Date |
| :--- | :---: | :--- | ---: | ---: | :---: |
| ABB Robotics (SoftBank Deal) | CH | M&A Announcement | 5,375.0 | — | 2025-10-08 |
| Hyundai Motor Group (Atlas CapEx) | KR | Corporate Strategic | 2,100.0 | — | 2025-03-24 |
| Physical Intelligence | US | Growth | 1,500.0 | 20,600.0 | 2026-12-01 |
| Skild AI | US | Series C | 1,400.0 | 14,000.0 | 2026-01-14 |
| NEURA Robotics | DE | Series C (Conditional Target) | 1,400.0 | 7,000.0 | 2026-06-01 |
| Beijing Robotics Industry Fund | CN | Government Fund | 1,400.0 | — | 2024-01-01 |
| Shenzhen AI & Robotics Fund | CN | Government Fund | 1,400.0 | — | 2025-03-03 |
| India National Robotics & IndiaAI | IN | Public Policy Program | 1,200.0 | — | 2025-01-01 |
| EU Horizon Europe (AI/Data/Robotics) | BE | Public R&D Program | 1,200.0 | — | 2024-01-01 |
| Figure AI | US | Series C | 1,000.0 | 39,000.0 | 2025-09-15 |
| Saudi Aramco Prosperity7 | SA | Sovereign / CVC Fund | 1,000.0 | — | 2024-05-01 |
| XPeng Robotics (IRON) | CN | External Spin-out | 900.0 | 6,300.0 | 2026-06-01 |
| Mentee Robotics (Mobileye) | IL | M&A Acquisition | 900.0 | 900.0 | 2026-01-06 |

# Investor Archetypes & Cross-Border Flows

1. **빅테크 & AI 컴퓨트**: `NVIDIA`, `Google`, `OpenAI`, `Microsoft`, `Amazon`, `SoftBank`, `Alibaba`, `Tencent` — 시뮬레이션·파운데이션 모델·데이터 플라이휠 선점 목적.[^doc-04]
2. **자동차·제조 OEM**: `Tesla`, `Hyundai Motor Group`, `Mercedes-Benz`, `BMW`, `Geely`, `BAIC`, `XPeng`, `SAIC`, `CATL`, `Luxshare` — 자사 공장 실증과 부품 내재화.[^doc-04]
3. **국부펀드·공공기금**: `Prosperity7`(SA), 베이징·선전·상하이 산업기금(CN), `K-Humanoid Alliance`(KR), `NRP`(SG), `France 2030`(FR), `ARIA`(GB), `RIG`(DE).[^doc-04]
4. **주요 크로스보더 흐름**: `US/JP` → `DE`(`NEURA`)·`NO`(`1X`), `SA` → `CN`(`Fourier`), `KR` → `US`(`Boston Dynamics`)·`NO`(`1X`), `Mobileye` → `IL`(`Mentee Robotics`).[^doc-04]

# Related Concepts

- 회계 기준 및 조건부 금액 유의사항: [자본 및 생태계 KPI 지표](../metrics/capital-and-ecosystem-kpis.md).
- 지역별 분석: [중국 생태계](../regions/china-ecosystem.md), [미국·북미](../regions/us-and-north-america.md), [한국·동아시아](../regions/korea-and-east-asia.md), [유럽·신흥 허브](../regions/europe-and-emerging-hubs.md).

[^doc-04]: 04. 글로벌 휴머노이드 투자 규모 및 자본 흐름 (2024–2026)
[^inv-ds]: Investments & Capital Flows Dataset (data/investments.json)
[^countries-ds]: Countries Macro Dataset (data/countries.json)
