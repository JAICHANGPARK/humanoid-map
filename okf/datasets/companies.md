---
type: Dataset
title: "Humanoid Companies Dataset (data/companies.json)"
description: "전 세계 국가별 휴머노이드 로봇 개발 기업 92개사의 설립연도, 상장 여부, 대표 기종, 누적 투자금 및 상업 파트너 정보를 담은 마스터 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/companies.json
tags: [dataset, companies, oem, ecosystem, geo]
generated: { by: "antigravity/gemini", at: "2026-12-30T13:15:00Z" }
sources:
  - id: companies-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/companies.json
    title: "data/companies.json (92 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: doc-11
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/11-global-humanoid-companies-by-country.md
    title: "11. 글로벌 국가별 휴머노이드 로봇 기업"
    author: "team:humanoid-map"
---

`data/companies.json`은 한 행이 **휴머노이드·레그드 로봇 개발 기업 또는 연구 스핀아웃 1곳**을 나타내는 정본 디렉터리로 총 **92개사**가 수록되어 있습니다.[^companies-json]

# Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` / `name` / `native_name` | string | 식별자, 영문명, 현지어명 |
| `country_code` / `city` / `lat` / `lng` | string / number | 본사 국가코드(ISO-2), 도시, WGS84 좌표 |
| `founded_year` | integer | 설립 연도 |
| `company_type` / `stage` | string | 기업 유형 및 상용화 단계 |
| `listing_status` / `ticker` | string | 상장 여부 및 주식 티커 (상장사는 [상장 주식 데이터셋](stocks.md) 연동) |
| `flagship_robots` / `robot_ids` | array | 대표 플랫폼명 및 [로봇 데이터셋](robots.md) ID 참조 |
| `tracked_funding_usd_m` / `latest_valuation_usd_m` | number | 추적 누적 투자금 및 최근 기업가치 (USD M) |
| `commercial_partners` / `target_sectors` | array | 산업 파일럿 파트너 및 타깃 분야 |
| `opensource_repos_count` | integer | 연결된 오픈소스 저장소 수 ([오픈소스 데이터셋](opensource.md)) |

# Related Concepts

- 국가별 롤업 지표: [국가 마스터 데이터셋](countries.md).
- 개별 하드웨어 제원: [로봇 카탈로그 데이터셋](robots.md).
- 상장 기업 시세·수익률: [상장 로보틱스 주식 데이터셋](stocks.md).[^doc-11]

[^companies-json]: data/companies.json (92 records)
[^doc-11]: 11. 글로벌 국가별 휴머노이드 로봇 기업
