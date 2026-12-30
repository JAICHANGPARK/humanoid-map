---
type: Dataset
title: "Glossary & 30-Language i18n Datasets (data/glossary.json, i18n/)"
description: "로보틱스·휴머노이드 핵심 용어 96건과 RTL 3개 언어를 포함한 30개 언어(316 UI 키) 다국어 번역 사전 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/glossary.json
tags: [dataset, glossary, i18n, rtl, taxonomy]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: glossary-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/glossary.json
    title: "data/glossary.json (96 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: locales-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/i18n/locales.json
    title: "i18n/locales.json (30 locales)"
    author: "team:humanoid-map"
  - id: ui-messages-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/i18n/ui-messages-30lang.json
    title: "i18n/ui-messages-30lang.json (316 keys x 30 locales)"
    author: "team:humanoid-map"
---

`data/glossary.json`은 한 행이 **로보틱스·휴머노이드 핵심 용어 1개**를 나타내며 총 **96개 용어**를 수록합니다.[^glossary-json] `i18n/` 디렉토리는 이를 **30개 언어**(RTL 3개 포함)로 확장한 UI·용어 번역 자산입니다.[^locales-json][^ui-messages-json]

# Schema: `data/glossary.json` (96 records)

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` / `i18n_key` | string | 고유 ID 및 다국어 사전 키 |
| `term_en` / `term_ko` | string | 영문·국문 용어명 |
| `category` | string | `ai` (**23**), `hardware` (**20**), `morphology` (**13**), `control` (**11**), `standards` (**6**), `core` (**4**), `ecosystem` (**4**), `software` (**1**) |
| `is_standard_iso` / `iso_ref` | boolean / string | ISO 표준 여부 (`true` **11**, `false` **71**) 및 표준 참조 번호 |
| `definition_en` / `definition_ko` | string | 영문·국문 정의 |
| `related_terms` | array | 연관 용어 ID 목록 |

# i18n Assets (`scripts/validate_data.py` Verified)

- `i18n/locales.json`: **30개 고유 로케일** (`ar`, `he`, `fa` RTL 포함).[^locales-json]
- `i18n/glossary-30lang.json`: `ui_labels` **15키** + `terms` **20키** × 30개 언어 (결측 0건).
- `i18n/ui-messages-30lang.json`: **316키** × 30개 언어 = **9,480개 번역 문자열** (결측 0건).[^ui-messages-json]

# Related Concepts

- 분류 체계 및 혼동 용어 비교: [로보틱스 형태별 분류 체계](../taxonomy/robotics-classification.md).
- 비표준 지역/계보 용어 사례: [치타로이드 계보](../taxonomy/cheetaroid-lineage.md).
- 현지화·RTL·BiDi 규칙: [30개 언어 현지화 및 RTL 가이드](../taxonomy/multilingual-localization.md).

[^glossary-json]: data/glossary.json (96 records)
[^locales-json]: i18n/locales.json (30 locales)
[^ui-messages-json]: i18n/ui-messages-30lang.json (316 keys x 30 locales)
