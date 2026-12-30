---
type: Dataset
title: "GeoJSON Spatial Layers (data/geo/*.geojson)"
description: "7개 지도 레이어 총 1,413개 피처를 RFC 7946 [lng, lat] 규격으로 통합한 MapLibre GL JS용 GeoJSON 컬렉션."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/geo/global_all_layers.geojson
tags: [dataset, geojson, rfc7946, maplibre, spatial]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: geo-all
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/geo/global_all_layers.geojson
    title: "data/geo/global_all_layers.geojson (1,413 features)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: data-schema
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/schema/data-schema.json
    title: "Humanoid Map Canonical Data Schema v2.0.0"
    author: "team:humanoid-map"
---

`data/geo/` 디렉토리는 정본 JSON 컬렉션을 **RFC 7946 GeoJSON `FeatureCollection`**으로 변환한 공간 데이터 계층입니다.[^geo-all] 일반 JSON의 `lat`, `lng` 필드와 달리 GeoJSON의 `geometry.coordinates`는 반드시 **`[lng, lat]`** 순서를 따릅니다.[^data-schema]

# Files & Layer Breakdown

| File | Features | Primary Layer |
| :--- | ---: | :--- |
| `data/geo/countries.geojson` | 92 | `country` |
| `data/geo/robots_and_companies.geojson` | 152 | `robot_oem` |
| `data/geo/supply_chain.geojson` | 91 | `supply_chain` |
| `data/geo/institutions.geojson` | 600 | `institution` |
| `data/geo/global_all_layers.geojson` | **1,413** | 통합 7개 레이어 |

`global_all_layers.geojson`의 레이어별 분포는 다음과 같습니다: `institution` **600**, `opensource` **305**, `robot_oem` **152**, `investment` **101**, `country` **92**, `supply_chain` **91**, `policy` **72**.[^geo-all]

# Validation Rules

- `scripts/validate_data.py`가 모든 `Point` 지오메트리의 `[lng, lat]` 범위, `properties.lat`/`properties.lng` 일치 여부(`1e-4` 허용오차), Null Island `(0, 0)` 여부, 국가 중심 좌표 대비 Haversine 거리 이상치를 검증합니다.
- 관련 문서: [데이터 검증 및 URL 위생 플레이북](../playbooks/data-validation-and-url-hygiene.md), [생태계 총괄 요약 및 아키텍처](../research/ecosystem-overview.md).

[^geo-all]: data/geo/global_all_layers.geojson (1,413 features)
[^data-schema]: Humanoid Map Canonical Data Schema v2.0.0
