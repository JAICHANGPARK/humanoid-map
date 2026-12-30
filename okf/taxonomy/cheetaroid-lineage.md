---
type: Reference
title: "Cheetaroid Term Origin & Technical Lineage to Humanoids"
description: "서강대 치타로이드 용어의 정확한 기원(비표준)과 MIT Cheetah·ANYmal·KAIST Hound의 QDD/RL 기술이 현대 전기식 휴머노이드로 이어진 계보 설명."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/07-robotics-taxonomy-and-glossary.md
tags: [reference, cheetaroid, qdd, mpc, rl, quadruped]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: doc-07
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/07-robotics-taxonomy-and-glossary.md
    title: "07. 로보틱스·휴머노이드·치타로이드 분류 체계 및 30개국어 용어 전략"
    author: "team:humanoid-map"
  - id: robots-ds
    resource: /datasets/robots.md
    title: "Robots Catalog Dataset (data/robots.json)"
---

# Term Origin & Standards Status

- **치타로이드(Cheetaroid)**는 한국에서 **서강대학교 공경철 교수 연구팀**이 개발한 재난대응 생체모방 고속 4족보행 로봇 프로젝트명으로 널리 알려졌습니다.[^doc-07]
- 대중적으로는 `MIT Cheetah`(김상배 교수팀), `KAIST Hound`(박해원 교수팀) 등 치타 근골격·고속 주행을 모방한 4족보행 계보를 아우르는 표현으로도 쓰입니다.
- **ISO 국제표준 용어는 아니므로** UI·데이터에서는 `비표준/지역·계보 용어` 배지를 표시하고 상위 표준 분류(`Quadruped Robot`)에 연결합니다.[^doc-07]

# Why Cheetaroids Matter for a Humanoid Map

1. **QDD 액추에이터 & Convex MPC**: `MIT Cheetah 3` / `Mini Cheetah`가 개척한 저감속비 준직접구동(QDD)과 Convex MPC 제어 패러다임이 고가 유압식에서 저비용 전기식 2족 휴머노이드(`Unitree H1/G1`, `Berkeley Humanoid`)로의 전환을 직접 촉발했습니다.[^doc-07]
2. **RL Sim-to-Real**: `ETH ANYmal`과 `KAIST Hound`의 대규모 병렬 강화학습 험지 보행 파이프라인이 현대 휴머노이드 보행 제어의 기반이 되었습니다.[^doc-07]
3. **데이터 태깅 규칙**: [로봇 데이터셋](../datasets/robots.md)(145종)에서 4족보행 참조 플랫폼 **13종**을 `form_factor: "quadruped_cheetahroid"`로 분리 태깅해 지도 필터로 토글할 수 있습니다.[^robots-ds]

# Related Concepts

- [로보틱스 형태별 분류 체계](robotics-classification.md), [글로벌 연구 지형](../research/research-landscape.md), [한국·동아시아 생태계](../regions/korea-and-east-asia.md)

[^doc-07]: 07. 로보틱스·휴머노이드·치타로이드 분류 체계 및 30개국어 용어 전략
[^robots-ds]: Robots Catalog Dataset (data/robots.json)
