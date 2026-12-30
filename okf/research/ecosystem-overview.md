---
type: Research Report
title: "Global Humanoid Ecosystem Overview & Architecture"
description: "글로벌 휴머노이드 로봇 생태계 6대 축의 통합 지도 비전, 총 5,333건 정본 데이터 아키텍처 및 30개 언어 웹 플랫폼 설계 요약."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/00-executive-summary-and-architecture.md
tags: [research, architecture, overview, geojson, i18n]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: doc-00
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/00-executive-summary-and-architecture.md
    title: "00. 글로벌 휴머노이드 맵: 총괄 요약 및 아키텍처 설계"
    author: "team:humanoid-map"
  - id: readme
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/README.md
    title: "humanoid-map README.md"
    author: "team:humanoid-map"
  - id: validate-py
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/scripts/validate_data.py
    title: "scripts/validate_data.py (live counts: 5,333 records)"
    author: "team:humanoid-map"
---

**Global Humanoid Map (`humanoid-map`)**은 전 세계 휴머노이드 로봇 생태계를 하나의 인터랙티브 세계지도 위에 통합 시각화하는 30개 언어 지원 웹 플랫폼이자 구조화 딥리서치 저장소입니다.[^doc-00][^readme]

# Six Ecosystem Pillars

1. **연구 및 논문**: [논문 데이터셋](../datasets/papers.md) (**2,959편**), [기관 데이터셋](../datasets/institutions.md) (**600개**), [연구 지형](research-landscape.md)
2. **오픈소스 생태계**: [오픈소스 데이터셋](../datasets/opensource.md) (**305개**), [오픈소스 관계 그래프](../datasets/oss-graph.md), [오픈소스 풀스택](opensource-stack.md)
3. **시장 규모 및 로봇·기업·공급망**: [로봇 데이터셋](../datasets/robots.md) (**152종**), [기업 데이터셋](../datasets/companies.md) (**92개사**), [공급망 데이터셋](../datasets/supply-chain.md) (**91개사**), [시장 및 BOM 구조](market-and-bom.md)
4. **투자·주식 및 자본 흐름**: [투자 데이터셋](../datasets/investments.md) (**101건 / $33,513.5M**), [상장 주식 데이터셋](../datasets/stocks.md) (**85종 / 11개국**), [글로벌 자본 흐름](global-capital-flows.md)
5. **정책 및 국제표준**: [정책 데이터셋](../datasets/policies.md) (**72건**), [ISO 안전 표준](../policies/iso-safety-standards.md), [국가별 정책 전략](../policies/national-strategies-matrix.md)
6. **소셜·미디어·뉴스·학회**: [미디어 및 뉴스 데이터셋](../datasets/media-and-news.md) (채널 **107개**, 뉴스 **564건**), [미디어·학회 허브](media-and-conferences.md)

# Data Architecture & Current Totals

`scripts/build_research_datasets.py`가 OpenAlex/arXiv 원천 데이터와 큐레이션 데이터를 단일 진실 공급원(Single Source of Truth)인 `data/*.json`과 `data/geo/*.geojson`으로 빌드하며, `scripts/validate_data.py` 기준 총 **5,333건**이 검증 완료되었습니다(추가 포함: [역사 타임라인](../datasets/timeline.md) **294건**).[^validate-py]

- 통합 공간 피처: [GeoJSON 통합 레이어](../datasets/geojson-layers.md) (**1,413개 피처**, 7개 레이어)
- 다국어 체계: [30개 언어 현지화 및 RTL 가이드](../taxonomy/multilingual-localization.md) (**30개 언어**, RTL 3개)
- 라이브 웹 앱: Vite + React 19 + TypeScript + `MapLibre GL JS` (GitHub Pages 자동 배포), `docs/00`에는 차세대 확장 옵션으로 Next.js + Deck.gl + Pagefind/Meilisearch가 함께 제안되어 있습니다.[^doc-00][^readme]

# Related Concepts

- 파이프라인 운영: [데이터 갱신 파이프라인](../playbooks/data-refresh-pipeline.md), [데이터 검증 및 URL 위생](../playbooks/data-validation-and-url-hygiene.md)
- 출처·라이선스 고지: [데이터 출처 및 라이선스](../references/data-sources-and-licenses.md)

[^doc-00]: 00. 글로벌 휴머노이드 맵: 총괄 요약 및 아키텍처 설계
[^readme]: humanoid-map README.md
[^validate-py]: scripts/validate_data.py (live counts: 5,333 records)
