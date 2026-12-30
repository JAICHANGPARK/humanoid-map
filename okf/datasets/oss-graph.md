---
type: Dataset
title: "Open-Source Ecosystem Relationship Graph (data/oss_graph.json)"
description: "110개 핵심 저장소·논문 노드와 252개 관계 엣지(builds_on, same_ecosystem, shared_platform, shared_paper)로 구성된 오픈소스 의존성 그래프."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/oss_graph.json
tags: [dataset, opensource, graph, dependencies, papers]
generated: { by: "antigravity/gemini", at: "2026-12-30T13:15:00Z" }
sources:
  - id: oss-graph-json
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/data/oss_graph.json
    title: "data/oss_graph.json (110 nodes, 252 edges)"
    author: "team:humanoid-map"
    last_modified: "2026-12-30"
  - id: build-oss-graph
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/scripts/build_oss_graph_and_links.py
    title: "scripts/build_oss_graph_and_links.py"
    author: "team:humanoid-map"
---

`data/oss_graph.json`은 휴머노이드 오픈소스 저장소 간 기술 계보와 논문-코드 양방향 연결을 사전 계산한 그래프 데이터셋입니다.[^oss-graph-json][^build-oss-graph]

# Graph Statistics

- **노드 (`nodes`)**: **110개** (논문 연결 저장소 **70개**, GitHub 링크 논문 **102편**)
- **엣지 (`edges`)**: **252개** (`builds_on` **180**, `same_ecosystem` **35**, `shared_platform` **24**, `shared_paper` **13**)
- **양방향 검증 쌍 (`bidirectional_pairs`)**: **24쌍**[^oss-graph-json]

# Related Concepts

- 전체 오픈소스 저장소 카탈로그: [오픈소스 데이터셋](opensource.md) (**305개**).
- 논문 및 기관 연결: [논문 카탈로그](papers.md), [대학·연구소 데이터셋](institutions.md).
- 풀스택 해설: [오픈소스 풀스택 생태계](../research/opensource-stack.md).

[^oss-graph-json]: data/oss_graph.json (110 nodes, 252 edges)
[^build-oss-graph]: scripts/build_oss_graph_and_links.py
