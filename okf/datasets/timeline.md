---
type: Dataset
title: "Humanoid Robotics History Timeline (data/timeline.json)"
description: "1973년부터 2026년까지 26개 연도·6개 시대 구분에 걸친 휴머노이드 로봇 역사 마일스톤 294건과 연도별 누적 스냅샷 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/timeline.json
tags: [dataset, timeline, history, milestones, eras]
generated: { by: "antigravity/gemini", at: "2026-12-30T13:15:00Z" }
sources:
  - id: timeline-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/timeline.json
    title: "data/timeline.json (294 events, 1973-2026)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: build-timeline
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/scripts/build_timeline_dataset.py
    title: "scripts/build_timeline_dataset.py"
    author: "team:humanoid-map"
---

`data/timeline.json`은 **1973년부터 2026년까지**의 휴머노이드 로보틱스 핵심 사건 **294건**과 **6개 시대(eras)**, 연도별 누적 스냅샷(`yearly_snapshots`)을 담은 시계열 역사 데이터셋입니다.[^timeline-json][^build-timeline]

# Top-Level Structure

| Field | Type | Description |
| :--- | :--- | :--- |
| `as_of_date` | string | 기준 스냅샷 날짜 |
| `min_year` / `max_year` | integer | `1973` - `2026` |
| `eras` | array | 6개 주요 기술 시대 정의 및 연도 구간 |
| `events` | array | 로봇 출시, 기업 설립, 투자, 논문, 정책·표준 마일스톤 294건 |
| `yearly_snapshots` | array | 연도별 누적 기업·로봇·투자·오픈소스 레이스 지표 |

# Related Concepts

- 연결된 원본 컬렉션: [로봇 카탈로그](robots.md), [기업 데이터셋](companies.md), [논문 카탈로그](papers.md), [투자 데이터셋](investments.md).
- 생태계 총괄 아키텍처: [생태계 총괄 요약](../research/ecosystem-overview.md).

[^timeline-json]: data/timeline.json (294 events, 1973-2026)
[^build-timeline]: scripts/build_timeline_dataset.py
