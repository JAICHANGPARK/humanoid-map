---
type: Reference
title: "Data Sources, API Terms & Licensing Notices"
description: "OpenAlex(CC0 메타데이터), arXiv API, GitHub GraphQL API, RSS 뉴스 196개 도메인, 공개 시장/투자 발표의 출처 및 라이선스 고지."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/README.md
tags: [reference, license, provenance, openalex, arxiv]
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
  - id: openalex-help
    resource: https://help.openalex.org/
    title: "OpenAlex Terms & Documentation"
  - id: arxiv-terms
    resource: https://info.arxiv.org/help/api/index.html
    title: "arXiv API Terms of Use"
---

본 저장소의 모든 리서치 데이터는 아래의 공식 API 및 공개 출처에서 수집되었으며, 개별 원문 콘텐츠의 라이선스는 각 원출처를 따릅니다.[^readme][^doc-08]

# Primary Sources & Terms

| Source | Scope | License / Rate-Limit Notes | Reference |
| :--- | :--- | :--- | :--- |
| **OpenAlex** | 국가/기관 집계, 600개 대학 ROR/좌표, 982편 논문, 2010–2026 추이 | 메타데이터는 CC0, 링크된 개별 논문 원문은 출판사/저자 라이선스 적용. 고지 파일: `.licenses/literature_search_openalex_LICENSE.txt` | [help.openalex.org](https://help.openalex.org/)[^openalex-help] |
| **arXiv API** | 1,946편 `cs.RO` 최신 프리프린트 | 최소 **3초 간격** 호출 준수, 각 프리프린트 라이선스 별도 확인. 고지 파일: `.licenses/literature_search_arxiv_LICENSE.txt` | [info.arxiv.org/help/api](https://info.arxiv.org/help/api/index.html)[^arxiv-terms] |
| **GitHub GraphQL / Search API** | 286개 오픈소스 저장소 메타데이터·스타·포크 | 각 저장소의 SPDX/Custom 라이선스를 `opensource.json`에 별도 기록 | [오픈소스 데이터셋](../datasets/opensource.md) |
| **RSS / Google News RSS** | 564건 글로벌 뉴스 (196개 고유 도메인, `en/ko/ja/de`) | 원문 URL과 `source_name`/`source_domain` 명시 | [미디어·뉴스 데이터셋](../datasets/media-and-news.md) |
| **Public Disclosures & Reports** | 시장 전망, 투자 라운드, M&A/IPO, 정책·표준 | 기준일 `2026-12-30`; 조건부 목표액·추정치는 별도 표기 | [투자 데이터셋](../datasets/investments.md) |

# Repository License Gap

- 본 저장소 루트에는 별도의 `LICENSE` 파일이 존재하지 않으므로 OKF 번들 루트 `index.md`의 `license` 필드는 추측하지 않고 생략했습니다.

# Related Concepts

- [데이터 갱신 파이프라인](../playbooks/data-refresh-pipeline.md), [데이터 검증 및 URL 위생](../playbooks/data-validation-and-url-hygiene.md), [생태계 총괄 요약](../research/ecosystem-overview.md)

[^readme]: humanoid-map README.md
[^doc-08]: 08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스
[^openalex-help]: OpenAlex Terms & Documentation
[^arxiv-terms]: arXiv API Terms of Use
