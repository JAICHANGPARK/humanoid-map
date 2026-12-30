---
type: Dataset
title: "Media Channels & Global News Datasets (data/media_channels.json, data/news.json)"
description: "공식 OEM·연구소 채널 및 학회 107건(media_channels.json)과 196개 도메인 4개국어 RSS 뉴스 564건(news.json)으로 구성된 미디어 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/news.json
tags: [dataset, media, news, rss, conferences, youtube]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: media-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/media_channels.json
    title: "data/media_channels.json (107 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: news-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/news.json
    title: "data/news.json (564 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: doc-06
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/06-social-youtube-and-media-hub.md
    title: "06. 휴머노이드·로보틱스 소셜, YouTube, 팟캐스트 및 학회 허브"
    author: "team:humanoid-map"
---

본 개념은 휴머노이드 생태계의 실시간 동향과 커뮤니티 채널을 담당하는 두 개의 정본 파일(`data/media_channels.json`, `data/news.json`)을 함께 기술합니다.[^media-json][^news-json]

# Schema: `media_channels.json` (107 records)

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` / `name` / `platform` | string | 고유 ID, 채널·행사명, 플랫폼 |
| `category` | string | `oem_official` (**36**), `research_lab` (**20**), `conference` (**17**), `media_analysis` (**12**), `academic_journal` (**7**), `community` (**5**), `creator_media` (**3**), `newsletter` (**3**), `platform` (**2**), `podcast` (**2**) |
| `country_code` / `language` / `url` / `notes` | string | 국가코드, 언어, URL, 설명 (학회는 선택적으로 `lat`, `lng` 포함) |

# Schema: `news.json` (564 records, 196 domains)

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` / `title` / `url` | string | 고유 ID, 기사 제목, 원문 URL |
| `source_name` / `source_domain` | string | 언론사명 및 정규화 도메인 (전수 196개 고유 도메인) |
| `published_at` / `language` | string | 발행 일시 및 언어 (`en` **311**, `ko` **123**, `ja` **65**, `de` **65**) |
| `category` / `country_code` / `summary` / `feed_type` | string | 분류, 관련 국가, 요약, RSS 피드 유형 |

# Related Concepts

- 미디어·학회 큐레이션 리포트: [미디어·유튜브 및 글로벌 학회 허브](../research/media-and-conferences.md).[^doc-06]
- 링크 무결성 및 도메인 감사 절차: [데이터 검증 및 URL 위생 플레이북](../playbooks/data-validation-and-url-hygiene.md).

[^media-json]: data/media_channels.json (107 records)
[^news-json]: data/news.json (564 records)
[^doc-06]: 06. 휴머노이드·로보틱스 소셜, YouTube, 팟캐스트 및 학회 허브
