# 05. 글로벌 휴머노이드 로봇 정책, 안전·윤리 규제 및 국제표준

> 구조화 데이터: [`data/policies.json`](../data/policies.json) (총 72개 정책·연합·국가/국제표준)
> 심층 레퍼런스: [10-standards-and-core-technologies.md](./10-standards-and-core-technologies.md) (`MIIT/TC8 · HEIS 2026`, `GB/T 48316–48317`, `SJ/T 12353–12357`, `OpenLoong`/`Tiangong`/`Lingxi X1`, 7계층 기술 스택)

## 1. 국제 안전 표준 (ISO/TC 299, 제네바 본부)

| 표준 번호 | 상태 | 핵심 내용 및 휴머노이드 의미 |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Parts 1 & 2) | **발행 (2025)** | 2011년 이후 첫 전면 개정. 단품 로봇이 아닌 **적용 환경 전체 안전(Application-Safety Principle)** 도입, 협동로봇(`ISO/TS 15066`) 흡수, 로봇 사이버보안 요구 포함. 미국 채택본: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **초안 (CD)** | 기존 바퀴형 AGV/AMR 표준의 사각지대를 메우는 **동적 안정형 산업 모바일 로봇**(2족·4족·균형형 휴머노이드) 전용 표준. 전원 상실 시 쓰러짐(collapse) 위험, 충돌 허용 하중, **동적 안전 구역(Dynamic Zoning)** 정의. |

## 2. 국가·권역별 정책 전략 비교 매트릭스

| 국가/권역 | 대표 정책·기관 | 거버넌스 모델 | 핵심 특징 (2024–2027) |
| :--- | :--- | :--- | :--- |
| **중국 (`CN`)** | MIIT 가이드라인, `MIIT/TC8 · HEIS 2026` (`GB/T 48316–48317`, `SJ/T 12353–12357`) | 국가 주도 양산·풀스택 표준화 | 2028년까지 100+ 국가표준 수립 목표; **L0–L5 지능 등급, 일체형 관절·로봇손·훈련장·데이터 규격**, 윤리 규정(기계 신원 표시, 정서적 의존 방지) 및 `OpenLoong`/`Tiangong` 오픈 플랫폼 연계. |
| **한국 (`KR`)** | K-Humanoid Alliance (M.AX), 휴머노이드 안전 가이드라인 | 민관 컨소시엄형 | 산업부(MOTIE) 주도 40+ 산학연(현대·삼성·LG·레인보우·KAIST·서울대) 2030년까지 **1조원+ 투입**. 2026년 무펜스 협업 허용을 위한 국내 첫 휴머노이드 안전 지침 마련. |
| **미국 (`US`)** | 시장 주도 + NSF/DARPA + 리쇼어링 | 민간 VC·듀얼유즈형 | 빅테크/스타트업 중심 빠른 파운데이션 모델 상용화 + 공급망 리쇼어링 및 `ANSI/A3 R15.06-2025` 도입. |
| **일본 (`JP`)** | Moonshot Goal 3, NEDO | 사회 문제 해결형 | 고령화 사회에서 인간과 공생·진화하는 AI 로봇 장기 R&D(2050 목표), 정밀 감속기·센서 강점 유지. |
| **유럽연합 (`EU/BE`)** | 기계류 규정 `(EU) 2023/1230`, EU AI Act | 규제·인간중심형 | **2027년 1월 20일 전면 의무 시행**. AI 기반 안전 기능 및 사이버안전 법적 인증 의무화; AI Omnibus로 고위험 임바디드 AI 심사를 기계류 규정으로 일원화. |
| **독일 (`DE`)** | Robotics Institute Germany (RIG) | 분산형 국가 R&D 네트워크 | BMBF €20M+ 초기 지원으로 TUM·KIT·TU Berlin·DLR·DFKI·Fraunhofer·Max Planck 14개 기관 결집. |
| **영국 (`GB`)** | ARIA (Robot Dexterity & Locomotion) | 고위험·고보상 R&D | 촉각 기반 정밀 매니퓰레이션·보행 돌파 기술 및 상용화 전환 허브 집중 지원. |
| **프랑스 (`FR`)** | France 2030 / PEPR Robotics | 기술 주권형 | CNRS·Inria·CEA 중심 절전형 임바디드 AI 및 유럽 독자 휴머노이드 생태계 구축. |
| **싱가포르 (`SG`)** | National Robotics Programme (NRP) | 테스트베드·상호운용성형 | `Open-RMF` 다중 로봇 플릿 표준 주도, 병원·물류 실증 및 MOM 작업장 안전 연계. |
| **인도 (`IN`)** | MeitY 국가 로보틱스 전략 & IndiaAI | 제조·생태계 육성형 | 2030년 글로벌 Physical AI 허브 목표, BIS 표준·규제 샌드박스·공공조달 수요 집적. |
| **사우디·UAE (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | 국부펀드·스마트시티형 | 대규모 자본 투자(Prosperity7) + MBZUAI 연구 + NEOM·스마트시티 실증 테스트베드. |
| **캐나다 (`CA`)** | Pan-Canadian AI Strategy | 민관 결합 R&D | BDC/InBC 공공 자본의 상업 휴머노이드(Sanctuary AI 등) 직접 투자. |
| **호주 (`AU`)** | National Robotics Strategy (DISR) | 필드 로보틱스 특화 | 광업·농업 등 극한 환경 필드 로봇과 안전 전환 강조. |
| **대만 (`TW`)** | 반도체·스마트기계 공급망 정책 | 글로벌 부품 허브 | AI 칩(TSMC) + 정밀 베어링·센서·Foxconn/Delta 생산 인프라 지원. |

## 3. 지정학·수출 통제 체크포인트

- **공급망 이원화**: 중국의 레어어스·영구자석·저가 액추에이터·보행 하드웨어 수출 통제 vs 미국·동맹국의 AI 칩·시뮬레이션·첨단 센서 기술 안보 조치.
- **웹 서비스 지도 활용 아이디어**: `policies.json`의 `policy_type` 필터(`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`)로 규제가 강한 권역(EU/CN/KR)과 시장 자율 권역(US/NO)을 시각적으로 대비.
