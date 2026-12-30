---
type: Dataset
title: "Public Robotics Stocks Dataset (data/stocks.json)"
description: "Yahoo Finance 공개 차트 API로 라이브 검증한 11개국 85개 휴머노이드·로보틱스·BOM·반도체·센서·배터리·ETF 상장 종목 스냅샷."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/stocks.json
tags: [dataset, stocks, equities, market, etf, capital]
generated: { by: "antigravity/gemini", at: "2026-12-30T13:15:00Z" }
sources:
  - id: stocks-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/stocks.json
    title: "data/stocks.json (85 live-verified stocks)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: harvest-stocks
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/scripts/harvest_stocks.py
    title: "scripts/harvest_stocks.py (Yahoo Finance chart API)"
    author: "team:humanoid-map"
---

`data/stocks.json`은 한 행이 **전 세계 주요 거래소에 상장된 휴머노이드·로보틱스 관련 종목 또는 ETF 1개**를 나타내는 실측 데이터셋으로, 총 **85개 종목(11개국·7개 섹터)**이 수록되어 있습니다.[^stocks-json][^harvest-stocks]

# Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` / `ticker` / `company` | string | 고유 ID, 거래소 티커, 기업/ETF명 |
| `country_code` / `city` / `lat` / `lng` | string / number | 본사 국가코드(ISO-2), 도시, WGS84 좌표 |
| `exchange` / `currency` | string | 상장 거래소 코드 및 현지 통화 (`USD`, `HKD`, `CNY`, `KRW`, `JPY`, `TWD`, `EUR`, `CHF`, `SEK`, `GBP`, `CAD`) |
| `sector` | string | 7개 섹터 (`humanoid_oem`, `actuators_bom`, `ai_compute`, `sensors_lidar`, `battery_power`, `industrial_robotics`, `robotics_etf`) |
| `humanoid_role` | string | 휴머노이드·로보틱스 밸류체인 내 핵심 역할 |
| `price` / `return_1y_pct` | number | 기준일 현지 통화 현재가 및 1년 수익률(%) |
| `high_52w` / `low_52w` | number | 52주 최고·최저가 |
| `sparkline_1y` | array | 최근 1년 월별 종가 시계열 |
| `price_as_of` / `yahoo_url` / `source_name` | string | 기준일, Yahoo Finance 종목 페이지 링크, 출처명 |

# Distribution

- **국가별 (11개국)**: `CN` **25**, `US` **19**, `JP` **14**, `KR` **12**, `TW` **4**, `DE` **3**, `CH` **2**, `GB` **2**, `SE` **2**, `CA` **1**, `FR` **1**.[^stocks-json]
- **섹터별 (7개)**: `actuators_bom` **28**, `humanoid_oem` **14**, `industrial_robotics` **13**, `sensors_lidar` **11**, `ai_compute` **10**, `battery_power` **5**, `robotics_etf` **4**.[^stocks-json]

# Related Concepts

- 비상장 VC·M&A·IPO 및 국부펀드: [투자·자본 흐름 데이터셋](investments.md).
- 하드웨어 부품 공급사 매핑: [공급망 데이터셋](supply-chain.md), [기업 데이터셋](companies.md).
- 국가별 거시 지표: [국가 마스터 데이터셋](countries.md).

[^stocks-json]: data/stocks.json (85 live-verified stocks)
[^harvest-stocks]: scripts/harvest_stocks.py (Yahoo Finance chart API)
