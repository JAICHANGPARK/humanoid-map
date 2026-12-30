---
type: Dataset
title: "Hardware Supply Chain Dataset (data/supply_chain.json)"
description: "감속기·스크류·모터·핸드·촉각센서·비전/LiDAR·AI 칩·배터리 등 91개 글로벌 핵심 부품 공급사 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/supply_chain.json
tags: [dataset, supply-chain, bom, hardware, actuators]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: sc-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/supply_chain.json
    title: "data/supply_chain.json (91 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: doc-09
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/09-china-humanoid-deep-dive.md
    title: "09. 중국 휴머노이드 로봇 생태계 심층 분석"
    author: "team:humanoid-map"
---

`data/supply_chain.json`은 한 행이 **휴머노이드 핵심 부품·반도체 공급사 1곳**을 나타내는 데이터셋으로, 총 **91개사**가 수록되어 있습니다.[^sc-json]

# Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` / `company` | string | 고유 식별자 및 기업명 |
| `country_code` / `city` | string | ISO-2 국가코드 및 거점 도시 |
| `lat` / `lng` | number | WGS84 좌표 |
| `category` | string | BOM 부품 카테고리 (8종) |
| `tier` | string | 공급망 계층 (`Tier 1`, `Tier 2`, `Silicon / AI`) |
| `flagship_products` | array | 대표 부품·제품군 |
| `used_by` | array | 주요 채택 OEM |
| `official_url` / `notes` | string | 공식 사이트 URL 및 기술 비고 |

# Breakdown

- **티어별**: `Tier 1` **55**, `Tier 2` **22**, `Silicon / AI` **14**.[^sc-json]
- **카테고리별**: `motors_actuators` **16**, `compute_silicon` **14**, `linear_screws` **13**, `tactile_ft_sensors` **11**, `vision_lidar` **11**, `reducers_gears` **10**, `dexterous_hands` **10**, `battery_power` **6**.[^sc-json]
- **상위 국가**: `CN` **29**, `US` **13**, `KR` **11**, `JP` **9**, `DE` **9**, `CH` **5**, `TW` **4**.[^sc-json]

# Related Concepts

- BOM 원가 비중과 단가 하락: [글로벌 시장 규모 및 BOM 구조](../research/market-and-bom.md), [시장 및 BOM 벤치마크 지표](../metrics/market-and-bom-benchmarks.md).
- 중국의 수직 계열화 공급망: [중국 생태계](../regions/china-ecosystem.md).[^doc-09]
- 지정학적 이원화 리스크: [지정학·수출 통제 및 HRI 윤리](../policies/geopolitics-and-export-controls.md).

[^sc-json]: data/supply_chain.json (91 records)
[^doc-09]: 09. 중국 휴머노이드 로봇 생태계 심층 분석
