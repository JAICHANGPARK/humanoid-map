---
type: Dataset
title: "Papers Dataset (data/papers.json)"
description: "큐레이션 랜드마크 31편, OpenAlex 고인용 982편, arXiv cs.RO 프리프린트 1,946편으로 구성된 총 2,959편의 논문 카탈로그."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/papers.json
tags: [dataset, papers, openalex, arxiv, research]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: papers-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/papers.json
    title: "data/papers.json (2,959 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: arxiv-api
    resource: https://info.arxiv.org/help/api/index.html
    title: "arXiv API Terms of Use"
  - id: doc-08
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/08-data-dictionary-and-sources.md
    title: "08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스"
    author: "team:humanoid-map"
---

`data/papers.json`은 한 행이 **학술 논문 또는 프리프린트 1편**을 나타내는 총 **2,959편**의 compact JSON 카탈로그입니다.[^papers-json] 이 중 **1,991편**이 [기관 데이터셋](institutions.md)의 매핑 대학·연구소(`institution_ids`)와 직접 연결됩니다.[^papers-json]

# Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | string | 고유 식별자 |
| `title` | string | 논문 제목 |
| `year` / `published_date` | integer / string | 출판 연도 및 일자 |
| `citations` | integer | 피인용 수 (OpenAlex 기준) |
| `url` / `doi` / `arxiv_id` | string | 원문 링크, DOI, arXiv ID |
| `category` | string | 연구 카테고리 (아래 8종) |
| `venue` | string | 학회·저널명 또는 프리프린트 구분 |
| `authors` | array | 저자 목록 |
| `institution_ids` | array | [기관 데이터셋](institutions.md)의 `openalex_id` 외래키 목록 |
| `country_codes` | array | 저자 소속 ISO-2 국가코드 목록 |
| `source` | string | 수집 출처 (`curated_landmark`, `openalex`, `arxiv`) |

# Breakdown

- **출처별 분포**: `arxiv` **1,946편**, `openalex` **982편**, `curated_landmark` **31편**.[^papers-json]
- **카테고리별 분포**: `bipedal_rl_locomotion` **604**, `vla_embodied_ai` **575**, `humanoid_arxiv_recent` **573**, `dexterous_manipulation` **544**, `humanoid_wbc_teleop` **328**, `humanoid_general` **226**, `quadruped_qdd_mpc` **93**, `safety_hri` **16**.[^papers-json]

# Caveats & Related Concepts

- arXiv API는 기관 좌표 필드를 제공하지 않으므로 `scripts/enrich_arxiv_affiliations.py` 및 OpenAlex 인덱싱을 병행해 소속 기관을 보강합니다.[^arxiv-api][^doc-08]
- 메타데이터 라이선스와 API 준수 사항은 [데이터 출처 및 라이선스](../references/data-sources-and-licenses.md)를 확인하세요.
- 관련 분석: [글로벌 연구 지형](../research/research-landscape.md), [연도별 연구 추이 데이터셋](trends.md), [데이터 갱신 플레이북](../playbooks/data-refresh-pipeline.md).

[^papers-json]: data/papers.json (2,959 records)
[^arxiv-api]: arXiv API Terms of Use
[^doc-08]: 08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스
