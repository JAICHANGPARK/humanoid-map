---
type: Dataset
title: "Institutions Dataset (data/institutions.json)"
description: "OpenAlex ROR ID와 WGS84 좌표가 검증된 전 세계 600개 휴머노이드·로보틱스 대학 및 연구소 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/institutions.json
tags: [dataset, institutions, openalex, ror, geo]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: institutions-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/institutions.json
    title: "data/institutions.json (600 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: openalex-api
    resource: https://help.openalex.org/
    title: "OpenAlex API Documentation (CC0 Metadata)"
  - id: doc-01
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/01-research-landscape-and-papers.md
    title: "01. 휴머노이드·로보틱스 연구 지형 및 논문 지도 매핑 분석"
    author: "team:humanoid-map"
---

`data/institutions.json`은 한 행이 **전 세계 대학 또는 연구기관 하나**를 나타내는 데이터셋으로, 총 **600개 기관**이 수록되어 있습니다.[^institutions-json] 모든 레코드는 OpenAlex Institutions API에서 일괄 조회한 ROR ID와 WGS84 좌표를 포함합니다.[^openalex-api]

# Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `openalex_id` | string | OpenAlex 기관 고유 ID (예: `I99065089`) |
| `ror` | string | Research Organization Registry URI |
| `name` | string | 기관 영문 정본명 |
| `country_code` / `country_name` / `city` | string | ISO-2 국가코드, 국가명, 도시 |
| `lat` / `lng` | number | WGS84 좌표 |
| `type` | string | 기관 유형 (대학, 연구소 등) |
| `humanoid_works_2020_2026` | integer | 휴머노이드 검색 논문 수 |
| `locomotion_works_2020_2026` | integer | 보행 제어 논문 수 (`T10879`) |
| `manipulation_works_2020_2026` | integer | 조작·학습 논문 수 (`T10653`) |
| `vla_works_2020_2026` | integer | VLA·임바디드 AI 논문 수 |
| `total_works_count` / `total_cited_by_count` | integer | 누적 전체 논문 수 및 피인용 수 |
| `notable_labs` / `notable_researchers` | array | 주요 연구실 및 연구자 |
| `homepage_url` | string | 공식 홈페이지 URL |

# Distribution & Top 10

국가별 매핑 기관 수는 `CN` **129**, `US` **126**, `JP` **37**, `GB` **33**, `FR` **30**, `DE` **27**, `KR` **23**, `AU` **21**, `ES` **17**, `IT` **16**, `CA` **16** 순입니다.[^institutions-json]

| Rank | Institution | Country / City | Humanoid | Locomotion | Manipulation | VLA |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: |
| 1 | Tsinghua University | CN / Beijing | 1,258 | 384 | 2,349 | 3,247 |
| 2 | CNRS (incl. LAAS-CNRS) | FR / Paris | 1,095 | 397 | 718 | 1,398 |
| 3 | Italian Institute of Technology | IT / Genoa | 888 | 308 | 547 | 290 |
| 4 | Carnegie Mellon University | US / Pittsburgh | 818 | 275 | 1,222 | 1,800 |
| 5 | Shanghai Jiao Tong University | CN / Shanghai | 811 | 423 | 1,677 | 2,004 |
| 6 | Zhejiang University | CN / Hangzhou | 782 | 446 | 1,464 | 1,810 |
| 7 | Chinese Academy of Sciences | CN / Beijing | 769 | 408 | 1,801 | 1,799 |
| 8 | The University of Tokyo | JP / Tokyo | 670 | 338 | 662 | 666 |
| 9 | Peking University | CN / Beijing | 663 | 125 | 1,119 | 1,928 |
| 10 | Stanford University | US / Stanford | 654 | 142 | 1,001 | 1,672 |

# Caveats & Related Concepts

- 초기 보고서(`docs/00`, `docs/01`)에는 확장 이전 수치(500개, 100개)가 언급되나 현재 정본 데이터는 **600개**입니다.[^doc-01][^institutions-json]
- 논문과의 연결 구조는 [논문 데이터셋](papers.md), 국가별 롤업은 [국가 데이터셋](countries.md), 연구 지형 분석은 [글로벌 연구 지형](../research/research-landscape.md) 및 [4트랙 연구 성과 지표](../metrics/research-output-tracks.md)를 참고하세요.

[^institutions-json]: data/institutions.json (600 records)
[^openalex-api]: OpenAlex API Documentation (CC0 Metadata)
[^doc-01]: 01. 휴머노이드·로보틱스 연구 지형 및 논문 지도 매핑 분석
