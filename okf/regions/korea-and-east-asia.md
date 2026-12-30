---
type: Regional Analysis
title: "Korea, Japan & Taiwan East Asia Ecosystem (KR, JP, TW)"
description: "K-휴머노이드 얼라이언스와 제조 OEM 결합형 한국(15대·$3,146M), 정밀 부품·연구 강국 일본(14대·37기관), AI 칩·부품 허브 대만 생태계 분석."
tags: [region, korea, japan, taiwan, east-asia]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: countries-ds
    resource: /datasets/countries.md
    title: "Countries Macro Dataset (data/countries.json)"
  - id: doc-03
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/03-global-market-size-and-robots.md
    title: "03. 글로벌 휴머노이드 시장 규모 전망 및 지역별 로봇 카탈로그"
    author: "team:humanoid-map"
  - id: doc-05
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/05-global-policies-and-regulations.md
    title: "05. 글로벌 휴머노이드 로봇 정책, 안전·윤리 규제 및 국제표준"
    author: "team:humanoid-map"
---

동아시아(중국 제외)는 **한국(`KR`)**의 자동차·반도체·배터리 기반 민관 연합형 확장, **일본(`JP`)**의 정밀 감속기·센서·학계 축적, **대만(`TW`)**의 AI 반도체·전자 제조 공급망으로 역할이 뚜렷하게 분화되어 있습니다.[^countries-ds][^doc-03]

# Quantitative Comparison (`data/countries.json`)

| Country | Humanoid | Locomotion | VLA | Institutions | Robots | Supply Chain | OSS | Policies | Funding ($M) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **South Korea (`KR`)** | 2,354 | 960 | 3,793 | 23 | **15** | **11** | 5 | **5** | **3,146.0** |
| **Japan (`JP`)** | **4,061** | **3,228** | 3,557 | **37** | 14 | 9 | 4 | 3 | 500.0 |
| **Taiwan (`TW`)** | 629 | 215 | 981 | 1 | 0 | 4 | 1 | 1 | 0.0 |

# Country Highlights

- **한국 (`KR`)**:
  - **플랫폼**: `Rainbow Robotics RB-Y1`(대전, 삼성전자 35% 자회사), `ROBOTIS AI Worker / AI Sapiens`(서울, DYNAMIXEL), `WIRobotics ALLEX`(용인), `Holiday Robotics Friday`(서울, Series A $103M), `AeiRobot Alice 4 / M1`(안산) *(참조: `KAIST Hound`, 서강대 `Cheetaroid`)*.[^doc-03]
  - **자본·정책**: 현대차그룹 Atlas CapEx($2,100M), **K-Humanoid Alliance**(산업부 주도 40+ 산학연, 2030년까지 ~$720M / 1조 원+ 민관 계획), 2026년 무펜스 협업용 국내 첫 휴머노이드 안전 지침 마련.[^doc-05][^countries-ds]
- **일본 (`JP`)**:
  - **플랫폼·연구**: `Kawasaki Heavy Industries Kaleido 8/9`, `Toyota/TRI Punyo / T-HR3`, `AIST HRP-5P`, `Tokyo Robotics Torobo`; Top 대학으로 `The University of Tokyo`(JSK Lab, 670편), `The University of Osaka`(470편).[^doc-03]
  - **정책·강점**: 고령화 사회 대응 장기 R&D(`Moonshot Goal 3`, `NEDO`), 정밀 감속기·센서 등 글로벌 핵심 부품 우위 유지.[^doc-05]
- **대만 (`TW`)**:
  - 완성품 OEM보다는 **AI 칩(`TSMC`)과 정밀 베어링·액추에이터·센서 생산 인프라(`Foxconn`, `Delta`)**를 제공하는 핵심 글로벌 기지입니다.[^doc-03]

# Related Concepts

- [치타로이드 계보](../taxonomy/cheetaroid-lineage.md), [중국 생태계](china-ecosystem.md), [국가별 정책 전략](../policies/national-strategies-matrix.md), [글로벌 자본 흐름](../research/global-capital-flows.md)

[^countries-ds]: Countries Macro Dataset (data/countries.json)
[^doc-03]: 03. 글로벌 휴머노이드 시장 규모 전망 및 지역별 로봇 카탈로그
[^doc-05]: 05. 글로벌 휴머노이드 로봇 정책, 안전·윤리 규제 및 국제표준
