---
type: Dataset
title: "Robots Catalog Dataset (data/robots.json)"
description: "전 세계 152종의 휴머노이드·휠드·상체형·안드로이드·치타로이드 로봇 플랫폼 제원과 상용화 단계를 담은 카탈로그."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/robots.json
tags: [dataset, robots, hardware, catalog, oem]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: robots-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/robots.json
    title: "data/robots.json (152 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: doc-03
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/03-global-market-size-and-robots.md
    title: "03. 글로벌 휴머노이드 시장 규모 전망 및 지역별 로봇 카탈로그"
    author: "team:humanoid-map"
---

`data/robots.json`은 한 행이 **개별 로봇 플랫폼 모델 하나**를 나타내는 카탈로그로, 현역 상용·파일럿·R&D 및 역사적 랜드마크까지 총 **152종**을 수록합니다.[^robots-json]

# Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` / `name` / `company` | string | 식별자, 모델명, 제조사/개발기관 |
| `country_code` / `city` | string | 본사·개발지 ISO-2 코드 및 도시 |
| `lat` / `lng` | number | WGS84 좌표 |
| `form_factor` | string | 형태 분류 (`bipedal_humanoid`, `wheeled_humanoid`, `quadruped_cheetahroid`, `upper_body_humanoid`, `android`) |
| `dof` / `height_cm` / `weight_kg` / `payload_kg` | number | 자유도, 신장, 중량, 가반하중 |
| `estimated_price_usd` | string/number | 추정 또는 공개 단가 (USD) |
| `commercialization_stage` | string | 단계 (`commercial`, `pilot`, `rd`, `historical`) |
| `official_url` / `video_url` | string | 공식 페이지 및 데모 영상 URL |
| `image_url` / `image_source` / `image_credit` | string | 대표 이미지 URL 및 출처 표기 |
| `notes` | string | 주요 특징 및 맥락 설명 |

# Distribution

- **상용화 단계**: `commercial` **46**, `pilot` **41**, `rd` **41**, `historical` **17**.[^robots-json]
- **폼팩터**: `bipedal_humanoid` **88**, `wheeled_humanoid` **29**, `quadruped_cheetahroid` **13**, `upper_body_humanoid` **11**, `android` **4**.[^robots-json]
- **상위 국가**: `CN` **49**, `US` **32**, `KR` **15**, `JP` **14**, `DE` **5**, `FR` **5**.[^robots-json]

# Related Concepts

- 시장 전망 및 단가 압축 분석: [글로벌 시장 규모 및 BOM 구조](../research/market-and-bom.md).[^doc-03]
- `quadruped_cheetahroid` 태깅 근거: [치타로이드 계보](../taxonomy/cheetaroid-lineage.md) 및 [로보틱스 분류 체계](../taxonomy/robotics-classification.md).
- 지역별 상세 플랫폼 지형: [중국 생태계](../regions/china-ecosystem.md), [미국·북미](../regions/us-and-north-america.md), [한국·동아시아](../regions/korea-and-east-asia.md).

[^robots-json]: data/robots.json (152 records)
[^doc-03]: 03. 글로벌 휴머노이드 시장 규모 전망 및 지역별 로봇 카탈로그
