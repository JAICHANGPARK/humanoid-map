# 12. 온톨로지 & 지식 그래프 입문 가이드

> 기준일(`as_of_date`): `2026-12-30` | 스키마: `../ontology/schema.ttl` | 데이터셋: `../data/ontology.json`

## 1. 온톨로지(Ontology)가 뭔가요?

아주 쉽게 비교하면 이렇습니다.

- **일반 엑셀 / JSON 파일**: 로봇 목록, 회사 목록, 주식 목록, 논문 목록이 **각자 서랍에 따로** 들어 있습니다.
- **온톨로지(Ontology)**: 모든 데이터를 **`주어(Subject) → 관계(Predicate) → 목적어(Object)`**라는 하나의 문장(이를 **트리플, Triple**이라고 부릅니다)으로 이어 붙인 **지식 지도**입니다.

예를 들어 `humanoid-map`의 실제 데이터는 온톨로지 안에서 이런 문장으로 연결됩니다.

```text
[Optimus Gen 2 / Gen 3]  ── 개발사(developedBy) ──▶  [Tesla]
[Tesla]                  ── 상장종목(listedAs)   ──▶  [TSLA]
[Sanhua Intelligent]     ── 공급대상(suppliesTo) ──▶  [Tesla]
[Unitree G1]             ── 개발사(developedBy) ──▶  [Unitree Robotics]
[unitree_lerobot]        ── 기반 프레임워크(buildsOn) ──▶ [LeRobot]
[Figure 02 / Figure 03]  ── 연산 칩(usesComputePlatform) ──▶ [NVIDIA]
```

그래서 웹 앱의 **온톨로지 탭**에서 어떤 개체든 클릭하면 제조사 → 상장주식 → 공급망 부품사 → 오픈소스 → 투자 라운드 → 실증 공장까지 한 번에 따라가며 탐색할 수 있습니다.

---

## 2. Global Humanoid Map 온톨로지 설계도

### 핵심 클래스 14개 (데이터의 종류)

| 클래스 | 한국어 | 표준 매핑 | 설명 |
| :--- | :--- | :--- | :--- |
| `hm:Robot` | 로봇 | `schema:Product` | 휴머노이드·이족·휠형·안드로이드·사족 로봇 |
| `hm:Company` | 기업 (OEM) | `schema:Organization` | 로봇 제조사 및 피지컬 AI 기업 |
| `hm:SupplyChainVendor` | 공급망 부품사 | `schema:Organization` | 감속기·액추에이터·센서·AI 칩·배터리 공급사 |
| `hm:ResearchInstitution` | 대학·연구소 | `schema:CollegeOrUniversity` | OpenAlex/ROR 매핑 대학·국책 연구기관 |
| `hm:Investor` | 투자자 | `schema:Organization` | 주요 VC·전략적 투자자·국부펀드 |
| `hm:OpenSourceRepo` | 오픈소스 저장소 | `schema:SoftwareSourceCode` | 시뮬레이션·RL·WBC·VLA·텔레옵 저장소 |
| `hm:SoftwareLayer` | 소프트웨어 계층 | `skos:Concept` | 8계층 아키텍처 (L0–L7) |
| `hm:Paper` | 학술 논문 | `schema:ScholarlyArticle` | 핵심 학술 논문 (OpenAlex / arXiv / 큐레이션) |
| `hm:Deployment` | 실증·상용 배치 | `schema:Event` | 공장·물류·병원·훈련센터 현장 실증 |
| `hm:FundingRound` | 투자 라운드 | `schema:MonetaryGrant` | VC 투자·M&A·IPO·공공 지원 |
| `hm:PublicStock` | 상장주식 | `schema:FinancialProduct` | 증시 상장 종목 (티커 기준) |
| `hm:PolicyOrStandard` | 정책·국제표준 | `schema:Legislation` | 국가 전략·안전 규제·ISO/GB 표준 |
| `hm:Country` | 국가 | `schema:Country` | ISO 3166-1 기준 92개국 |
| `hm:Concept` | 개념·용어 | `skos:Concept` | ISO 8373 표준 용어 및 로보틱스 핵심 개념 |

### 관계 다이어그램 (핵심 Predicate)

```mermaid
flowchart LR
    Vendor["SupplyChainVendor\n(부품·AI 칩)"] -->|suppliesTo| Company["Company\n(OEM)"]
    Vendor -->|listedAs| Stock["PublicStock\n(상장주)"]
    Robot["Robot\n(로봇)"] -->|developedBy| Company
    Robot -->|developedBy| Inst["ResearchInstitution\n(대학·연구소)"]
    Robot -->|usesComputePlatform| Vendor
    Robot -->|deployedAt| Deploy["Deployment\n(공장 실증)"]
    Deploy -->|operatedBy| Company
    Company -->|listedAs| Stock
    Company -->|raisedFunding| Funding["FundingRound\n(투자 라운드)"]
    Funding -->|ledByInvestor| Investor["Investor\n(투자자)"]
    Repo["OpenSourceRepo\n(오픈소스)"] -->|maintainedBy| Company
    Repo -->|maintainedBy| Inst
    Repo -->|belongsToLayer| Layer["SoftwareLayer\n(L0-L7)"]
    Repo -->|buildsOn| Repo
    Repo -->|implementsPaper| Paper["Paper\n(논문)"]
    Paper -->|affiliatedWith| Inst
    Policy["PolicyOrStandard\n(정책·표준)"] -->|appliesToCountry| Country["Country\n(국가)"]
```

---

## 3. 생성된 파일 안내

| 파일 경로 | 형식 | 용도 |
| :--- | :--- | :--- |
| `ontology/schema.ttl` | W3C OWL 2 / Turtle | 클래스 14개·관계 16개(+역관계 `owl:inverseOf`)·IEEE 1872 CORA 정렬 정의(TBox 설계도) |
| `data/ontology/humanoid-kg.ttl` | W3C RDF / Turtle | 전체 데이터셋(2,054 노드, 18,577 트리플) 표준 지식 그래프 |
| `data/ontology/humanoid-kg.jsonld` | W3C JSON-LD 1.1 | 웹·API·AI 파이프라인용 링크드 데이터 |
| `data/ontology.json` | Compact JSON | 웹 앱 **온톨로지 탭** 인터랙티브 탐색용 경량 그래프 |

### 외부 도구 활용 팁

- **Protégé** (무료 데스크톱 온톨로지 편집기): `ontology/schema.ttl`을 열어 클래스 계층과 관계를 시각적으로 검토·확장할 수 있습니다.
- **SPARQL 엔진** (Oxigraph, Apache Jena Fuseki, GraphDB): `humanoid-kg.ttl`을 적재하면 SQL 조인 없이 멀티홉 질의가 가능합니다.
- **LLM / GraphRAG**: AI 에이전트에 JSON-LD 또는 `data/ontology.json`을 연결하면 "특정 AI 칩에 의존하는 로봇과 상장주는?" 같은 질문에 정확한 출처와 함께 답할 수 있습니다.

---

## 4. 재현 및 검증 명령어

```bash
# 1. 기존 data/*.json에서 온톨로지(TTL / JSON-LD / Web JSON) 전체 재생성
python3 scripts/build_ontology.py

# 2. 참조 무결성(dangling edge 0건) 및 JSON-LD / 30개 언어 검증
python3 scripts/validate_data.py

# 3. 웹 자산 동기화 + 타입 체크 + 프로덕션 빌드
cd web && npm run build
```

## 5. 참고 표준

- W3C OWL 2 Web Ontology Language: https://www.w3.org/TR/owl2-overview/
- W3C RDF 1.1 Turtle: https://www.w3.org/TR/turtle/
- W3C JSON-LD 1.1: https://www.w3.org/TR/json-ld11/
- IEEE Std 1872 (CORA — Core Ontology for Robotics and Automation): https://standards.ieee.org/ieee/1872/5794/
- ISO 8373:2021 Robotics — Vocabulary: https://www.iso.org/standard/75539.html
- Schema.org Vocabulary: https://schema.org/
