---
type: Reference
title: "30-Language Localization, RTL & BiDi Guidelines"
description: "아랍어·히브리어·페르시아어 RTL을 포함한 30개 지원 언어 로케일 매트릭스, fallback 체인, 약어 병기 및 MapLibre 라벨 현지화 규칙."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/08-data-dictionary-and-sources.md
tags: [reference, i18n, rtl, bidi, localization]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: doc-08
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/08-data-dictionary-and-sources.md
    title: "08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스"
    author: "team:humanoid-map"
  - id: doc-07
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/07-robotics-taxonomy-and-glossary.md
    title: "07. 로보틱스·휴머노이드·치타로이드 분류 체계 및 30개국어 용어 전략"
    author: "team:humanoid-map"
  - id: glossary-ds
    resource: /datasets/glossary-and-i18n.md
    title: "Glossary & 30-Language i18n Datasets"
---

`humanoid-map`은 `i18n/locales.json`에 정의된 **30개 언어**를 동시 지원합니다.[^doc-08][^glossary-ds]

# Locale Coverage & RTL

- **전체 30개 로케일**: `en, ko, zh-Hans, zh-Hant, ja, de, fr, es, pt, it, nl, sv, no, da, fi, pl, cs, ru, uk, tr, ar, he, fa, hi, bn, vi, th, id, ms, fil`.[^doc-08]
- **RTL(우→좌) 3개**: `ar`(아랍어), `he`(히브리어), `fa`(페르시아어) — `<html dir="rtl">` 및 CSS Logical Properties(`margin-inline-start`, `inset-inline-end`) 필수.[^doc-08]
- **Fallback 체인**: `zh-Hant → zh-Hans → en`, `ms → id → en`, 나머지 로케일 → `en`.[^doc-08]

# Localization & Rendering Rules

- **국제 약어 병기**: `VLA`, `QDD`, `Sim2Real`, `WBC` 같은 약어는 현지어 번역 + 원어 약어 병기 (예: `비전-언어-행동 모델 (VLA)`).[^doc-07]
- **BiDi 깨짐 방지**: RTL 화면에서 영문 약어와 숫자가 섞일 때 `<bdi>` 태그 또는 CSS `unicode-bidi: isolate` 적용.[^doc-07]
- **지역 맥락 주석**: `具身智能(Embodied AI)`, `치타로이드(Cheetaroid)` 등은 `regional_note`로 원어 맥락을 유지.[^doc-07]
- **raw 수치 원칙 & 지도 라벨**: JSON에는 raw 수치(USD, cm, kg, ISO-8601)만 저장하고 클라이언트에서 `Intl.NumberFormat` / `Intl.DateTimeFormat` 처리. MapLibre 벡터 타일 라벨은 `coalesce(["get", "name:" + locale], ["get", "name:en"], ["get", "name"])` 표현식 사용.[^doc-08]

# Related Concepts

- [용어사전 및 i18n 데이터셋](../datasets/glossary-and-i18n.md), [생태계 총괄 요약 및 아키텍처](../research/ecosystem-overview.md), [로보틱스 분류 체계](robotics-classification.md)

[^doc-08]: 08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스
[^doc-07]: 07. 로보틱스·휴머노이드·치타로이드 분류 체계 및 30개국어 용어 전략
[^glossary-ds]: Glossary & 30-Language i18n Datasets
