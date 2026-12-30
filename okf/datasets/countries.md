---
type: Dataset
title: "Countries Macro Dataset (data/countries.json)"
description: "전 세계 92개국의 휴머노이드·보행·조작·VLA 연구 실적과 로봇·공급망·기관·오픈소스·투자·정책 지표를 집계한 국가 단위 마스터 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/countries.json
tags: [dataset, countries, macro, geo, openalex]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: countries-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/countries.json
    title: "data/countries.json (92 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: data-schema
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/schema/data-schema.json
    title: "Humanoid Map Canonical Data Schema v2.0.0"
    author: "team:humanoid-map"
  - id: doc-08
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/08-data-dictionary-and-sources.md
    title: "08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스"
    author: "team:humanoid-map"
---

`data/countries.json`은 한 행이 **ISO 3166-1 alpha-2 국가 하나**를 나타내는 마스터 집계 테이블로, 총 **92개국**이 수록되어 있습니다.[^countries-json] `scripts/build_research_datasets.py`가 OpenAlex 4개 연구 트랙 집계와 나머지 컬렉션([로봇](robots.md), [공급망](supply-chain.md), [대학·연구소](institutions.md), [오픈소스](opensource.md), [투자](investments.md), [정책·표준](policies.md))을 자동으로 롤업합니다.[^doc-08]

# Schema

필수 필드와 집계 필드는 정본 스키마(`data/schema/data-schema.json`)를 따릅니다.[^data-schema]

| Field | Type | Description |
| :--- | :--- | :--- |
| `country_code` | string | ISO 3166-1 alpha-2 대문자 코드 (예: `CN`, `US`, `KR`) |
| `iso3` | string | ISO 3166-1 alpha-3 코드 |
| `name_en` / `native_name` | string | 영문 정본명 및 현지어 표기 |
| `region` | string | 권역 분류 |
| `lat` / `lng` | number | WGS84 국가 중심 좌표 (`-90..90`, `-180..180`) |
| `market_tier` | string | 시장·생태계 티어 (예: `Tier 1 Leader`, `Tier 1 Challenger`) |
| `policy_maturity` | string | 거버넌스 유형 (예: `state_driven`, `market_led`, `consortium_led`) |
| `humanoid_works_2020_2026` | integer | OpenAlex 휴머노이드 검색 논문 수 |
| `locomotion_works_2020_2026` | integer | OpenAlex `T10879` 보행 제어 논문 수 |
| `manipulation_works_2020_2026` | integer | OpenAlex `T10653` 조작·학습 논문 수 |
| `vla_works_2020_2026` | integer | OpenAlex VLA·임바디드 AI 논문 수 |
| `mapped_institutions_count` | integer | 매핑된 대학·연구소 수 ([기관 데이터셋](institutions.md)) |
| `tracked_robots_count` / `tracked_companies_count` | integer | 추적 로봇 플랫폼·OEM 수 |
| `tracked_supply_chain_count` | integer | 핵심 부품 공급사 수 |
| `tracked_opensource_count` | integer | 오픈소스 리포지토리 수 |
| `tracked_policies_count` | integer | 정책·규제·표준 건수 |
| `tracked_funding_rounds_count` / `tracked_funding_usd_m` | integer / number | 투자 건수 및 누적 집계액(USD 백만 달러) |
| `as_of_date` | string | 집계 기준일 (`2026-12-30`) |

# Top 10 Countries Snapshot

| Code | Country | Humanoid | VLA | Robots | Supply Chain | OSS | Inst. | Funding ($M) |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `CN` | China | 12,674 | 26,566 | 49 | 29 | 88 | 129 | 7,297.0 |
| `US` | United States | 11,857 | 30,669 | 32 | 13 | 114 | 126 | 10,099.0 |
| `GB` | United Kingdom | 5,227 | 13,080 | 2 | 2 | 8 | 33 | 100.0 |
| `DE` | Germany | 4,844 | 8,765 | 5 | 9 | 7 | 27 | 1,765.0 |
| `JP` | Japan | 4,061 | 3,557 | 14 | 9 | 4 | 37 | 500.0 |
| `IT` | Italy | 3,639 | 6,314 | 4 | 0 | 6 | 16 | 30.0 |
| `FR` | France | 2,717 | 5,870 | 5 | 2 | 12 | 30 | 128.0 |
| `IN` | India | 2,586 | 7,062 | 4 | 0 | 1 | 12 | 1,332.0 |
| `KR` | South Korea | 2,354 | 3,793 | 15 | 11 | 5 | 23 | 3,146.0 |
| `CA` | Canada | 2,146 | 5,891 | 2 | 0 | 4 | 16 | 58.5 |

# Examples

```bash
python3 -c "import json; cs=json.load(open('data/countries.json')); print(len(cs), sum(c['tracked_robots_count'] for c in cs))"
```

# Caveats & Related Concepts

- 초기 리서치 문서(`docs/03`)의 28개국 표기는 확장 이전 시점 수치이며, 현재 정본 데이터셋은 **92개국**입니다.[^countries-json]
- 국가별 집계 KPI 정의 및 조건부 투자액 처리 규칙은 [자본 및 생태계 KPI 지표](../metrics/capital-and-ecosystem-kpis.md)를 참고하세요.
- 지도 시각화용 변환본은 [GeoJSON 통합 레이어](geojson-layers.md) (`data/geo/countries.geojson`)에 저장됩니다.
- 지역 심층 분석: [중국 생태계](../regions/china-ecosystem.md), [미국·북미](../regions/us-and-north-america.md), [한국·동아시아](../regions/korea-and-east-asia.md), [유럽·신흥 허브](../regions/europe-and-emerging-hubs.md).

[^countries-json]: data/countries.json (92 records)
[^data-schema]: Humanoid Map Canonical Data Schema v2.0.0
[^doc-08]: 08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스
