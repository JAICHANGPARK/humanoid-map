---
type: Metric
title: "OpenAlex 4-Track Research Output Metrics"
description: "휴머노이드·보행(T10879)·조작(T10653)·VLA 4개 OpenAlex 연구 트랙 지표 정의, 2010–2026년 기준치 및 키워드 노이즈 주의사항."
tags: [metric, openalex, research, topics, precision]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: trends-ds
    resource: /datasets/trends.md
    title: "Yearly Research Trends Dataset (data/trends.json)"
  - id: doc-01
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/01-research-landscape-and-papers.md
    title: "01. 휴머노이드·로보틱스 연구 지형 및 논문 지도 매핑 분석"
    author: "team:humanoid-map"
  - id: doc-08
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/08-data-dictionary-and-sources.md
    title: "08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스"
    author: "team:humanoid-map"
---

# Definition

국가별·기관별·연도별 연구 생산량은 OpenAlex API의 4개 독립 트랙으로 측정합니다.[^doc-08][^trends-ds]

| Track Key | OpenAlex Basis | 2010–2026 Total | Growth (2010→2026) |
| :--- | :--- | ---: | :---: |
| `humanoid` | `--search "humanoid robot"` | 111,028 | 8.5x (2,328→19,869) |
| `locomotion` | `topics.id:T10879` (Robotic Locomotion and Control) | 68,556 | 1.9x (3,437→6,591) |
| `manipulation` | `topics.id:T10653` (Robot Manipulation and Learning) | 129,154 | 8.6x (3,248→27,813) |
| `vla` | OpenAlex VLA / Embodied AI query | 213,834 | **22.9x** (2,285→52,413) |

# Precision Hygiene Caveat

- `humanoid` 자유 텍스트 검색은 본문에 해당 키워드를 언급한 범용 AI 모델(`GPT-4`, `Qwen2-VL` 등)을 일부 포함합니다.[^doc-01]
- 순수 로보틱스 논문 정밀도를 높이려면 `topics.id:T10879|T10653|T10709` 토픽 필터를 병합해 해석해야 합니다.[^doc-01][^doc-08]
- 승인된 Attested Computation/attester 바이너리는 본 저장소에 존재하지 않으므로 지표 정의만 문서화하고 실행 검증은 [데이터 갱신 파이프라인](../playbooks/data-refresh-pipeline.md)으로 수행합니다.

# Related Concepts

- [연도별 연구 추이 데이터셋](../datasets/trends.md), [국가 데이터셋](../datasets/countries.md), [기관 데이터셋](../datasets/institutions.md), [글로벌 연구 지형](../research/research-landscape.md)

[^trends-ds]: Yearly Research Trends Dataset (data/trends.json)
[^doc-01]: 01. 휴머노이드·로보틱스 연구 지형 및 논문 지도 매핑 분석
[^doc-08]: 08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스
