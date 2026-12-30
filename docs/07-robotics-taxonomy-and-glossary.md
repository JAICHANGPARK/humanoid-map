# 07. 로보틱스·휴머노이드·치타로이드 분류 체계 및 30개국어 용어 전략

> 구조화 데이터: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (36개 핵심 용어), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30개 언어 × 35키 = 1,050개 번역)

## 1. 로보틱스 형태별 분류 체계 (Taxonomy)

```mermaid
flowchart TD
  R["Robot (로봇, ISO 8373:2021)"] --> IND["Industrial / Cobot\n(산업용 · 협동로봇)"]
  R --> MOB["Mobile / AMR / Mobile Manipulator"]
  R --> LEG["Legged & Bio-inspired\n(보행 · 생체모방 로봇)"]
  R --> WEAR["Exoskeleton / Soft Robot\n(외골격 · 소프트 로봇)"]

  LEG --> HUM["Humanoid Robot\n(휴머노이드 로봇)"]
  LEG --> QUAD["Quadruped Robot\n(4족보행 로봇)"]
  LEG --> HEX["Hexapod\n(6족보행 로봇)"]

  HUM --> BIP["Bipedal Humanoid\n(2족보행: Atlas, Optimus, G1)"]
  HUM --> WHL["Wheeled Humanoid\n(휠드: Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid\n(외모·표정 모사: Ameca, Sara)"]
  HUM --> CEN["Centaur Robot\n(양팔 상체 + 4족: IIT Centauro)"]

  QUAD --> CHT["Cheetaroid / 치타로이드\n(치타 모방 고속 4족: Sogang Cheetaroid,\nMIT Cheetah, KAIST Hound 계보)"]
```

## 2. 혼동하기 쉬운 핵심 용어 비교

| 용어 (EN / KO) | ISO 표준 여부 | 핵심 정의 | 대표 사례 |
| :--- | :---: | :--- | :--- |
| **Robot / 로봇** | `ISO 8373:2021` | 물리 세계에서 이동·매니퓰레이션을 수행하는 자율 구동 메커니즘 총칭 | 모든 로봇 포괄 |
| **Robotics / 로보틱스** | `ISO 8373:2021` | 기계·전자·제어·AI를 융합한 로봇공학 학문 및 산업 | 학계·산업 전체 |
| **Embodied AI / 임바디드 AI** | 비표준 (학계/정책) | 물리 신체를 통해 환경과 상호작용하며 학습하는 AI (중국: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI / 피지컬 AI** | 비표준 (산업계) | 물리 법칙·동역학을 이해하는 월드 모델 및 로봇 파운데이션 AI | NVIDIA Cosmos, GR00T |
| **Humanoid / 휴머노이드** | `ISO 8373` / `25785-1` | 머리·몸통·양팔·두 다리(또는 휠) 등 **인체 유사 기능 형태** 로봇 | Optimus, Atlas, Unitree G1, Figure |
| **Android / 안드로이드** | 비표준 (관용) | 피부·표정·외모까지 인간과 극도로 유사하게 만든 휴머노이드 하위분류 | Ameca, Clone Alpha, Sara |
| **Gynoid / 가이노이드** | 비표준 (관용) | 여성형 외모를 지닌 안드로이드 | 소셜/전시 안드로이드 |
| **Wheeled Humanoid / 휠드 휴머노이드** | 비표준 (산업) | 휴머노이드 상체 + 전방향 바퀴 하체 (단기 공장 ROI 특화) | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Quadruped / 4족보행** | `ISO 25785-1` (CD) | 네 다리로 동적 보행하는 로봇 | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid / 치타로이드** | **비표준 (한국 프로젝트/관용)** | 아래 별도 섹션 참조 | 서강대 치타로이드, MIT Cheetah 계보 |

## 3. 왜 휴머노이드 지도에 '치타로이드(Cheetaroid)'가 중요한가?

1. **용어의 정확한 기원**:
   - **치타로이드(Cheetaroid)** 는 한국에서 **서강대학교 공경철 교수 연구팀**이 개발한 재난대응 생체모방 고속 4족보행 로봇 프로젝트명으로 널리 알려졌습니다.
   - 대중적으로도 MIT Cheetah(김상배 교수팀), KAIST Hound(박해원 교수팀) 등 **치타 근골격·고속 주행을 모방한 4족보행 계보**를 아우르는 직관적 표현으로 사용되기도 합니다. 단, **ISO 국제표준 용어는 아니므로** 웹 서비스 UI에서는 `비표준/지역·계보 용어` 배지를 표시하고 상위 표준 분류(`Quadruped Robot`)와 연결하는 것이 정확합니다.
2. **현대 전기식 휴머노이드의 기술적 어머니**:
   - MIT Cheetah 계열이 개척한 **준직접구동(QDD, Quasi-Direct Drive) 액추에이터** 와 **Convex MPC**, 그리고 ETH ANYmal / KAIST Hound의 **대규모 병렬 강화학습(RL) Sim-to-Real** 파이프라인이 그대로 Unitree H1/G1, Berkeley Humanoid, Digit 등 **현대 전기식 2족 휴머노이드 폭발 성장의 직접적 기반**이 되었습니다.
   - 따라서 `data/robots.json`에서도 4족보행 대표 플랫폼을 `form_factor: "quadruped_cheetahroid"` 로 명확히 분리 태깅해 필터로 켜고 끌 수 있도록 설계했습니다.

## 4. 30개 언어 다국어 용어현지화 가이드라인

- **음역/원어 유지 vs 현지화**: `VLA`, `QDD`, `Sim2Real`, `WBC` 같은 국제 약어는 **현지어 번역 + `(VLA)` 원어 약어 병기** 전략을 채택해 개발자 검색성과 일반 독자 가독성을 동시에 확보합니다(예: 한국어 `비전-언어-행동 모델 (VLA)`, 아랍어 `نموذج الرؤية واللغة والفعل (VLA)`).
- **지역 특화 개념 주석 유지**: 중국의 `具身智能(Embodied AI)`, 한국의 `치타로이드(Cheetaroid)` 처럼 특정 문화권에서 탄생한 용어는 영문/다국어 UI에서도 원어 맥락을 설명하는 `regional_note`를 제공합니다.
- **RTL(우→좌) UI 검증**: 아랍어(`ar`), 히브리어(`he`), 페르시아어(`fa`) 화면에서 약어(`(VLA)`, `(QDD)`)와 숫자가 섞일 때 양방향(BiDi) 렌더링 깨짐을 방지하기 위해 `<bdi>` 태그 또는 CSS `unicode-bidi: isolate`를 적용합니다.
