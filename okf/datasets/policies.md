---
type: Dataset
title: "Policies & Standards Dataset (data/policies.json)"
description: "각국 휴머노이드 전략, 안전·윤리 규제, 수출통제, ISO/IEC/ANSI 국제표준 72건을 출처와 함께 정리한 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/policies.json
tags: [dataset, policies, regulations, standards, iso]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: pol-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/policies.json
    title: "data/policies.json (72 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: doc-05
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/05-global-policies-and-regulations.md
    title: "05. 글로벌 휴머노이드 로봇 정책, 안전·윤리 규제 및 국제표준"
    author: "team:humanoid-map"
---

`data/policies.json`은 한 행이 **국가·지역 정책, 법령 규제, 수출통제, 또는 국제·국가표준 1건**을 나타내는 데이터셋으로 총 **72건**이 수록되어 있습니다.[^pol-json]

# Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` / `title` | string | 고유 ID 및 정책·표준명 |
| `country_code` / `lat` / `lng` | string / number | 관할 국가/본부 ISO-2 코드 및 WGS84 좌표 |
| `policy_type` | string | 정책 유형 (아래 12종) |
| `year` / `status` | integer / string | 제정·기준 연도 및 시행 상태 |
| `summary` | string | 핵심 요약 |
| `source_url` / `source_name` | string | 원문/공식 출처 URL 및 기관명 |

# Breakdown

- **유형별 (`policy_type`)**: `national_strategy` **20**, `international_standard` **10**, `regional_strategy` **8**, `national_rd_network` **6**, `safety_ethics_regulation` **4**, `regulation` **4**, `national_standard` **3**, `industrial_policy` **2**, `safety_framework` **2**, `trade_export_control` **1**, `public_private_consortium` **1**, `export_control` **1**.[^pol-json]
- **상태별 (`status`)**: `active` **45**, `published` **10**, `enacted` **3**, `draft_cd` **1**, `enforcing_2027` **1**, `under_revision` **1**, `absorbed_by_10218` **1**.[^pol-json]

# Related Concepts

- 표준 상세 해설: [ISO 휴머노이드 안전 표준](../policies/iso-safety-standards.md).
- 국가별 비교 및 지정학: [국가·권역별 정책 전략 매트릭스](../policies/national-strategies-matrix.md), [지정학·수출 통제 및 HRI 윤리](../policies/geopolitics-and-export-controls.md).[^doc-05]

[^pol-json]: data/policies.json (72 records)
[^doc-05]: 05. 글로벌 휴머노이드 로봇 정책, 안전·윤리 규제 및 국제표준
