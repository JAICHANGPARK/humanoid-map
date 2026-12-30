---
type: Standard
title: "ISO Safety Standards for Humanoid Robots (ISO 10218:2025, ISO 25785-1)"
description: "ISO/TC 299가 제정한 산업·협동로봇 통합 안전표준 ISO 10218:2025와 동적 안정형 보행 로봇 전용 초안 ISO 25785-1 핵심 요약."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/05-global-policies-and-regulations.md
tags: [standard, iso, safety, regulation, dynamic-stability]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: doc-05
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/05-global-policies-and-regulations.md
    title: "05. 글로벌 휴머노이드 로봇 정책, 안전·윤리 규제 및 국제표준"
    author: "team:humanoid-map"
  - id: pol-ds
    resource: /datasets/policies.md
    title: "Policies & Standards Dataset (data/policies.json)"
---

**ISO/TC 299**(제네바 본부)는 기존 산업용 고정 로봇 중심의 안전 규격을 무펜스 협업과 2족·4족 동적 보행 환경으로 확장하고 있습니다.[^doc-05] 정본 [정책·표준 데이터셋](../datasets/policies.md)에는 국제표준 **10건**, 국가표준 **3건**이 수록되어 있습니다.[^pol-ds]

# Core ISO Standards

| Standard | Status | Key Provisions & Significance for Humanoids |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Parts 1 & 2) | **발행 (2025)** | 2011년 이후 첫 전면 개정. 단품 로봇이 아닌 **적용 환경 전체 안전(Application-Safety Principle)** 도입, 협동로봇(`ISO/TS 15066`) 흡수, 로봇 사이버보안 요구 포함. 미국 채택본: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **초안 (CD)** | 기존 바퀴형 AGV/AMR 표준의 사각지대를 메우는 **동적 안정형 산업 모바일 로봇**(2족·4족·균형형 휴머노이드) 전용 표준. 전원 상실 시 쓰러짐(collapse) 위험, 충돌 허용 하중, **동적 안전 구역(Dynamic Zoning)** 정의. |

# Related Concepts

- [국가·권역별 정책 전략 매트릭스](national-strategies-matrix.md)
- [로보틱스 형태별 분류 체계](../taxonomy/robotics-classification.md) (`ISO 8373:2021` 용어 연계)
- [유럽·신흥 허브](../regions/europe-and-emerging-hubs.md)

[^doc-05]: 05. 글로벌 휴머노이드 로봇 정책, 안전·윤리 규제 및 국제표준
[^pol-ds]: Policies & Standards Dataset (data/policies.json)
