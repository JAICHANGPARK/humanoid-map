---
type: Playbook
title: "Data Refresh & Build Pipeline"
description: "OpenAlex·arXiv 논문, GitHub 오픈소스 스타, RSS 뉴스를 재수집하고 정본 JSON·GeoJSON·웹 자산을 갱신하는 표준 실행 절차."
tags: [playbook, pipeline, refresh, openalex, github]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: readme
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/README.md
    title: "humanoid-map README.md"
    author: "team:humanoid-map"
  - id: doc-08
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/08-data-dictionary-and-sources.md
    title: "08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스"
    author: "team:humanoid-map"
---

# Trigger

정기 주기 업데이트(월간/분기별) 또는 신규 arXiv 프리프린트·GitHub 스타·뉴스·큐레이션 데이터를 `data/`와 GitHub Pages 웹 앱에 반영해야 할 때 사용합니다.[^readme][^doc-08]

# Steps

1. **학술 논문·기관·추이 재수집** (`uv` 필요, OpenAlex + arXiv 3초 간격 준수):
   ```bash
   python3 scripts/refresh_papers.py
   ```
   (내부적으로 OpenAlex 연도별 추이, 국가/기관 집계, 500+ 기관 메타데이터 및 arXiv `cs.RO` 쿼리를 실행.)[^doc-08]
2. **GitHub 오픈소스 라이브 메타데이터 보강** (Search API + GraphQL):
   ```bash
   python3 scripts/harvest_github_repos.py
   ```
3. **글로벌 다국어 뉴스 RSS 수집**:
   ```bash
   python3 scripts/harvest_news.py
   ```
4. **큐레이션 데이터 확장(멱등 실행)** — 필요 시:
   ```bash
   python3 scripts/expand_curated_datasets.py
   ```
5. **정본 JSON 및 RFC 7946 GeoJSON 재생성**:
   ```bash
   python3 scripts/build_research_datasets.py
   ```
6. **품질 검증 게이트 실행**: [데이터 검증 및 URL 위생 플레이북](data-validation-and-url-hygiene.md)에 따라 `python3 scripts/validate_data.py`를 통과해야 합니다.[^readme]
7. **웹 자산 동기화 및 빌드**:
   ```bash
   python3 scripts/sync_web_assets.py && cd web && npm run build
   ```
8. **OKF 번들 검증 및 그래프 재생성**:
   ```bash
   python3 scripts/build_okf_viz.py --bundle okf --out okf/viz.html --name "Global Humanoid Map OKF"
   python3 scripts/validate_okf.py okf --strict
   ```

# Related Concepts

- [데이터 검증 및 URL 위생 플레이북](data-validation-and-url-hygiene.md), [데이터 출처 및 라이선스](../references/data-sources-and-licenses.md), [생태계 총괄 요약](../research/ecosystem-overview.md)

[^readme]: humanoid-map README.md
[^doc-08]: 08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스
