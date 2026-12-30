---
type: Taxonomy
title: "Robotics Morphology Taxonomy & Key Term Disambiguation"
description: "ISO 8373:2021 기반 로봇·보행·휴머노이드·안드로이드·휠드·4족·치타로이드 분류 체계 및 혼동 용어 비교 매트릭스."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/07-robotics-taxonomy-and-glossary.md
tags: [taxonomy, glossary, iso8373, humanoid, embodied-ai]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: doc-07
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/07-robotics-taxonomy-and-glossary.md
    title: "07. 로보틱스·휴머노이드·치타로이드 분류 체계 및 30개국어 용어 전략"
    author: "team:humanoid-map"
  - id: glossary-ds
    resource: /datasets/glossary-and-i18n.md
    title: "Glossary & 30-Language i18n Datasets"
---

정본 [용어사전 데이터셋](../datasets/glossary-and-i18n.md)은 총 **82개 핵심 용어**(ISO 표준 11개, 비표준/도메인 71개)를 표준 여부와 형태 계층으로 구분합니다.[^glossary-ds]

# Morphology Hierarchy

```text
Robot (ISO 8373:2021)
├── Industrial / Cobot
├── Mobile / AMR / Mobile Manipulator
├── Exoskeleton / Soft Robot
└── Legged & Bio-inspired
    ├── Humanoid Robot
    │   ├── Bipedal Humanoid (Atlas, Optimus, G1)
    │   ├── Wheeled Humanoid (Galbot G1, RB-Y1, HMND 01)
    │   ├── Android / Gynoid (Ameca, Sara)
    │   └── Centaur Robot (IIT Centauro)
    ├── Quadruped Robot
    │   └── Cheetaroid / 치타로이드 (Sogang Cheetaroid, MIT Cheetah, KAIST Hound 계보)
    └── Hexapod
```

# Core Disambiguation Table

| Term (EN / KO) | ISO Standard? | Definition | Examples |
| :--- | :---: | :--- | :--- |
| **Robot / 로봇** | `ISO 8373:2021` | 물리 세계에서 이동·조작을 수행하는 자율 구동 메커니즘 총칭 | 모든 로봇 포괄 |
| **Robotics / 로보틱스** | `ISO 8373:2021` | 기계·전자·제어·AI를 융합한 로봇공학 학문 및 산업 | 학계·산업 전체 |
| **Embodied AI / 임바디드 AI** | 비표준 (학계/정책) | 물리 신체를 통해 환경과 상호작용하며 학습하는 AI (`具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI / 피지컬 AI** | 비표준 (산업계) | 물리 법칙·동역학을 이해하는 월드 모델 및 로봇 파운데이션 AI | NVIDIA Cosmos, GR00T |
| **Humanoid / 휴머노이드** | `ISO 8373` / `25785-1` | 머리·몸통·양팔·두 다리(또는 휠) 등 인체 유사 기능 형태 로봇 | Optimus, Atlas, G1 |
| **Android / 안드로이드** | 비표준 (관용) | 피부·표정·외모까지 인간과 극도로 유사하게 만든 하위분류 | Ameca, Clone Alpha, Sara |
| **Gynoid / 가이노이드** | 비표준 (관용) | 여성형 외모를 지닌 안드로이드 | 소셜/전시 안드로이드 |
| **Wheeled Humanoid / 휠드** | 비표준 (산업) | 휴머노이드 상체 + 전방향 바퀴 하체 (단기 공장 ROI 특화) | Galbot G1, RB-Y1 |
| **Quadruped / 4족보행** | `ISO 25785-1` (CD) | 네 다리로 동적 보행하는 로봇 | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid / 치타로이드** | **비표준 (지역/계보)** | 고속 치타 모방 4족보행 ([상세 계보](cheetaroid-lineage.md)) | 서강대 치타로이드, MIT Cheetah |

# Related Concepts

- [치타로이드 계보](cheetaroid-lineage.md), [30개 언어 현지화 및 RTL 가이드](multilingual-localization.md), [로봇 데이터셋](../datasets/robots.md), [ISO 안전 표준](../policies/iso-safety-standards.md)

[^doc-07]: 07. 로보틱스·휴머노이드·치타로이드 분류 체계 및 30개국어 용어 전략
[^glossary-ds]: Glossary & 30-Language i18n Datasets
