---
type: Dataset
title: "Open-Source Repositories Dataset (data/opensource.json)"
description: "GitHub GraphQL API로 스타·포크·푸시 일자를 라이브 검증한 305개 휴머노이드·로보틱스 오픈소스 저장소 데이터셋."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/opensource.json
tags: [dataset, opensource, github, vla, simulation]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: oss-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/opensource.json
    title: "data/opensource.json (305 records)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: doc-02
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/02-opensource-and-repositories.md
    title: "02. 휴머노이드 로봇 오픈소스 생태계 및 리포지토리 가이드"
    author: "team:humanoid-map"
---

`data/opensource.json`은 한 행이 **GitHub 오픈소스 저장소 1개**를 나타내는 데이터셋으로, `scripts/harvest_github_repos.py`를 통해 **305개 저장소**의 메타데이터와 스타/포크를 라이브 검증했습니다.[^oss-json]

# Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` / `name` / `repo_url` | string | 고유 ID, 이름, GitHub URL |
| `category` | string | 6개 스택 분류 (`simulation_rl`, `vla_models`, `wbc_control`, `teleoperation`, `open_hardware`, `datasets`) |
| `license` / `org` | string | 라이선스(SPDX 또는 `Custom`) 및 주도 기관 |
| `country_code` / `city` / `lat` / `lng` | string / number | ISO-2 국가코드, 도시, WGS84 좌표 |
| `language` / `platforms` / `topics` | string / array | 구현 언어, 지원 플랫폼, GitHub 토픽 |
| `stars` / `forks` / `pushed_at` | integer / string | 라이브 스타·포크 수 및 최종 푸시 일시 |
| `summary` | string | 저장소 핵심 역할 요약 |

# Distribution & Top Repos by Stars

- **카테고리별**: `simulation_rl` **111**, `vla_models` **48**, `wbc_control` **42**, `teleoperation` **38**, `open_hardware` **29**, `datasets` **18**.[^oss-json]
- **상위 국가**: `US` **114**, `CN` **88**, `FR` **12**, `CH` **11**, `GB` **8**, `DE` **7**, `IT` **6**, `SG` **6**, `HK` **6**, `KR` **5**.[^oss-json]

| Repository | Org / Country | Category | License | Stars |
| :--- | :--- | :--- | :--- | ---: |
| `Genesis` | Genesis Embodied AI / CMU / UMass (`US`) | `simulation_rl` | Apache-2.0 | 30,583 |
| `LeRobot` | Hugging Face (`FR`) | `vla_models` | Apache-2.0 | 29,799 |
| `taichi` | Taichi Graphics (`CN`) | `simulation_rl` | Apache-2.0 | 28,524 |
| `MuJoCo` | Google DeepMind (`GB`) | `simulation_rl` | Apache-2.0 | 19,451 |
| `Embodied-AI-Guide` | Tianxing Chen (`HK`) | `vla_models` | Custom | 17,348 |
| `openpi` | Physical Intelligence (`US`) | `vla_models` | Apache-2.0 | 15,128 |
| `bullet3` | Google / Bullet Physics (`US`) | `simulation_rl` | Custom | 15,036 |
| `Gymnasium` | Farama Foundation (`US`) | `simulation_rl` | MIT | 12,966 |
| `cosmos` | NVIDIA (`US`) | `datasets` | Custom | 12,744 |
| `rerun` | Rerun (`SE`) | `wbc_control` | Apache-2.0 | 12,066 |

# Related Concepts

- 초기 리서치 문서(`docs/02`)는 확장 전 36개 저장소 기준이며 현재 정본은 **305개**입니다.[^doc-02][^oss-json]
- 저장소 간 의존성 및 논문 연결 그래프: [오픈소스 관계 그래프](oss-graph.md).
- 스택 계층별 해설: [오픈소스 풀스택 생태계](../research/opensource-stack.md).
- 갱신 절차: [데이터 갱신 파이프라인](../playbooks/data-refresh-pipeline.md).

[^oss-json]: data/opensource.json (305 records)
[^doc-02]: 02. 휴머노이드 로봇 오픈소스 생태계 및 리포지토리 가이드
