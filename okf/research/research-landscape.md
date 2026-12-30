---
type: Research Report
title: "Global Research Landscape & Paradigm Evolution (2018–2026)"
description: "OpenAlex·arXiv 실측 기반 국가·Top 20 대학별 연구 생산량, 2018–2026년 4단계 연구 패러다임 진화사 및 랜드마크 논문 분석."
resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/01-research-landscape-and-papers.md
tags: [research, openalex, arxiv, paradigms, universities]
generated: { by: "antigravity/gemini", at: "2026-12-30T10:58:58Z" }
sources:
  - id: doc-01
    resource: https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/01-research-landscape-and-papers.md
    title: "01. 휴머노이드·로보틱스 연구 지형 및 논문 지도 매핑 분석"
    author: "team:humanoid-map"
  - id: countries-ds
    resource: /datasets/countries.md
    title: "Countries Macro Dataset (data/countries.json)"
  - id: papers-ds
    resource: /datasets/papers.md
    title: "Papers Dataset (data/papers.json)"
---

OpenAlex(2020–2026) 실측 집계에서 **중국(`CN`)과 미국(`US`)이 명확한 양강 체제**를 형성하고 있습니다.[^doc-01][^countries-ds] 휴머노이드(12,674 vs 11,857)·보행(8,064 vs 4,973)·조작(24,264 vs 13,879) 논문 수는 중국이 앞서고, **VLA·임바디드 AI** 트랙은 미국(30,669 vs 26,566)이 선두입니다.[^countries-ds] 유럽(영국·독일·이탈리아·프랑스·네덜란드·스위스)과 동아시아(일본·한국·홍콩·싱가포르), 인도·캐나다·호주가 뒤를 잇습니다.[^doc-01]

# Paradigm Evolution (2018 → 2026)

1. **QDD & Convex MPC 혁명 (2018–2020)**: MIT Cheetah 3 / Mini Cheetah가 유압 중심 고가 플랫폼에서 **저감속비 준직접구동(QDD) + 전기식 + Convex MPC**로 패러다임을 전환했습니다.[^doc-01] ([치타로이드 계보](../taxonomy/cheetaroid-lineage.md) 참조)
2. **RL Sim-to-Real 보행 (2019–2023)**: ETH Zurich(ANYmal)와 KAIST(Hound)에서 대규모 병렬 강화학습 정책이 험지 보행을 정복하며 2족 휴머노이드(Digit, Unitree H1/G1)로 전이되었습니다.[^doc-01]
3. **VLM/VLA 로봇 파운데이션 모델 (2023–2025)**: RT-1 → RT-2 → Open X-Embodiment → OpenVLA → pi0 → GR00T N1으로 이어지며 언어·시각 지시를 연속 행동 토큰으로 직결했습니다.[^doc-01]
4. **전신 모션 트래킹 & 물리 검증 (2024–2026)**: HumanPlus, OmniH2O, ASAP를 거쳐 2026년 12월 arXiv `cs.RO` 최신 연구(`OmniTree`, `FlashMimic`, `MimicDuo`, `HERON-E0`)는 이종 모션 대량 추적, 비행(점프) 물리 감사, 미분가능 물리 공동 설계로 고도화되고 있습니다.[^doc-01]

# Selected Landmark Papers

- **제어/보행**: *MIT Cheetah 3 Convex MPC* (IROS 2018), *Mini Cheetah* (ICRA 2019), *Learning agile and dynamic motor skills for legged robots* (Science Robotics 2019), *HOUND* (KAIST 2023).[^doc-01]
- **VLA/전신 제어**: *Open X-Embodiment / RT-X* (2023), *OpenVLA* (2024), *pi0* (2024/RSS 2025), *HumanPlus* (Stanford 2024), *OmniH2O* (CMU 2024), *ASAP* (CMU 2025), *AgiBot World Colosseo* (2025), *GR00T N1* (NVIDIA 2025).[^doc-01]

# Author-Institution Mapping Methodology & Hygiene

- OpenAlex `authorships.institutions.id`를 추출해 Institutions API 배치 조회로 `ror`, `geo.latitude`, `geo.longitude`, `country_code`를 결합합니다.[^doc-01]
- **정밀도 주의사항**: 자유 텍스트 검색(`"humanoid robot"`)에는 범용 VLM/LLM 논문(`GPT-4`, `Qwen2-VL` 등)이 일부 혼입될 수 있어 `topics.id:T10879|T10653|T10709` 토픽 필터 병합이 권장됩니다.[^doc-01] 상세 정의는 [4트랙 연구 성과 지표](../metrics/research-output-tracks.md)를 확인하세요.[^papers-ds]

# Related Concepts

- [기관 데이터셋](../datasets/institutions.md) (Top 10 대학·연구소), [연도별 연구 추이](../datasets/trends.md)
- 지역 심층: [중국 생태계](../regions/china-ecosystem.md), [미국·북미](../regions/us-and-north-america.md), [한국·동아시아](../regions/korea-and-east-asia.md)

[^doc-01]: 01. 휴머노이드·로보틱스 연구 지형 및 논문 지도 매핑 분석
[^countries-ds]: Countries Macro Dataset (data/countries.json)
[^papers-ds]: Papers Dataset (data/papers.json)
