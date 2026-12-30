# 00. 글로벌 휴머노이드 맵 — 총괄 요약 및 아키텍처 설계

> 기준일(as_of_date): `2026-12-30` | 대상: Phase 1 사전 딥리서치 · 구조화 데이터셋 · 30개 언어 i18n 기반

## 1. 프로젝트 비전

**Global Humanoid Map (`humanoid-map`)** 은 전 세계 휴머노이드 로봇 생태계를 하나의 인터랙티브 세계지도 위에 시각화하는 **다국적·30개 언어 지원 웹 플랫폼**입니다. 사용자가 국가나 도시, 대학, 기업, 오픈소스 저장소를 클릭하면 다음 6개 축의 검증된 데이터를 즉시 교차 탐색할 수 있습니다.

1. **연구 및 논문 (Research & Papers)**: OpenAlex/arXiv 기반 논문 메타데이터, 저자 소속 대학/연구소(ROR ID + WGS84 좌표) 매핑
2. **오픈소스 생태계 (Open Source)**: 오픈 하드웨어, 시뮬레이터/RL, 전신제어(WBC), VLA 모델, 데이터셋, 텔레오퍼레이션 GitHub 저장소
3. **시장 규모 및 로봇 카탈로그 (Market & Robots)**: 글로벌 기관별 시장 전망(Goldman Sachs, Morgan Stanley, TrendForce) 및 국가별 휴머노이드 하드웨어 디렉토리
4. **투자 및 자본 흐름 (Investments)**: 글로벌 VC 라운드, M&A, IPO, 국부펀드·정부 R&D 투자 내역
5. **정책 및 국제표준 (Policies & Standards)**: 각국 전략·규제(중국 MIIT, 한국 K-휴머노이드 얼라이언스, EU 기계류 규정 2023/1230, ISO 10218:2025, ISO 25785-1)
6. **소셜·유튜브·컨퍼런스 (Media & Community)**: 공식 OEM 채널, 대학 랩 채널, 팟캐스트, 뉴스레터, 주요 학회 및 전시회

![VLA and manipulation research drove a 23x publication surge from 2010 to 2026](visuals/02_research_surge_small_multiples.png)
*Sources: OpenAlex API indexed works (2010 to 2026), aggregated in `data/trends.json`.*

![Annual humanoid funding jumped 32x from 2023 to 2025 as China and the US split leadership](visuals/04_global_capital_and_leadership.png)
*Sources: Global Humanoid Atlas investment tracker (101 rounds, IPOs, and state programs in `data/investments.json`) and OpenAlex/Atlas country metrics (`data/countries.json`).*

## 2. 데이터 아키텍처 (Multi-Layer GeoJSON + Canonical JSON)

```mermaid
flowchart LR
  OA["OpenAlex API\n(works/institutions/ROR/geo)"] --> RAW["data/raw/*.json"]
  AX["arXiv API\n(cs.RO preprints)"] --> RAW
  CUR["Curated Global Datasets\n(robots/opensource/investments/policies/media/glossary)"] --> BUILD["scripts/build_research_datasets.py"]
  RAW --> BUILD
  BUILD --> JSON["data/*.json\n(canonical English + i18n_key + provenance)"]
  BUILD --> GEO["data/geo/*.geojson\n(RFC 7946 [lng, lat])"]
  I18N["i18n/\n(30 locales + RTL + glossary)"] --> WEB["Phase 2 Web App\n(Next.js + MapLibre GL JS + Deck.gl)"]
  JSON --> WEB
  GEO --> WEB
```

### 핵심 데이터셋 요약 (`scripts/validate_data.py` 검증 완료 — 총 5,006건)

| 파일 | 레코드 수 | 설명 |
| :--- | ---: | :--- |
| `data/countries.json` | 92 | 전 세계 92개국 매크로 지표 (OpenAlex 4트랙 논문 수, 공급망·투자·로봇·기관 자동 집계) |
| `data/institutions.json` | 500 | OpenAlex 검증 ROR ID 및 WGS84 좌표 포함 글로벌 대학·연구소 |
| `data/papers.json` | 2,959 | 큐레이션 랜드마크 31편 + OpenAlex 고인용 982편 + arXiv 최신 프리프린트 1,946편 |
| `data/news.json` | 564 | 195개 언론사 · 한/영/일/독 RSS 기반 글로벌 휴머노이드 뉴스 (`source_name`/`source_domain` 명시) |
| `data/trends.json` | 17년 | 2010–2026 연도별 OpenAlex 출판 추이 (휴머노이드 111k, 보행 68k, 조작 129k, VLA 213k) |
| `data/robots.json` | 145 | 현역 상용·파일럿·R&D 및 역사적 랜드마크(ASIMO, 유압 Atlas 등) 글로벌 로봇 카탈로그 |
| `data/supply_chain.json` | 91 | 감속기·롤러스크루·모터·로봇 손·촉각/힘토크 센서·AI 반도체·라이다·배터리 Tier-1/2 공급망 |
| `data/opensource.json` | 286 | GitHub GraphQL API 라이브 스타/포크 검증 오픈소스 저장소 (6개 카테고리) |
| `data/investments.json` | 101 | 2021–2026 글로벌 VC 라운드, M&A, IPO, 국책/지방정부 펀드 |
| `data/policies.json` | 62 | 국가·도시 전략, 윤리/안전 규제, 수출 통제, ISO/IEC/IEEE/ANSI 국제표준 |
| `data/media_channels.json` | 107 | YouTube(OEM/연구실), 학술지, 팟캐스트, 뉴스레터, 커뮤니티, 글로벌 학회/전시회 |
| `data/glossary.json` | 82 | 하드웨어·제어·RL/VLA·안전표준·생태계 용어 (30개 언어 매트릭스 포함) |
| `data/geo/global_all_layers.geojson` | 1,277 | 7개 레이어 통합 RFC 7946 GeoJSON FeatureCollection |

## 3. 30개 언어 글로벌 i18n 아키텍처

글로벌 동시 오픈을 위해 [`i18n/locales.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/locales.json), [`i18n/ui-strings.schema.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/ui-strings.schema.json), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) 을 설계했습니다.

- **지원 로케일 (30개)**: `en, ko, zh-Hans, zh-Hant, ja, de, fr, es, pt, it, nl, sv, no, da, fi, pl, cs, ru, uk, tr, ar, he, fa, hi, bn, vi, th, id, ms, fil`
- **RTL(우→좌) 지원**: `ar`(아랍어), `he`(히브리어), `fa`(페르시아어) → `<html dir="rtl">` 및 CSS Logical Properties (`margin-inline-start`, `inset-inline-end`) 필수
- **Fallback 체인**: `zh-Hant → zh-Hans → en`, `ms → id → en`, 나머지 로케일 → `en`
- **포맷팅 규칙**: JSON에는 raw 수치(USD, cm, kg, ISO-8601)만 저장하고 클라이언트에서 `Intl.NumberFormat` / `Intl.DateTimeFormat`으로 현지화 표기
- **지도 라벨 현지화**: MapLibre 벡터 타일(OpenFreeMap / Protomaps)에서 `coalesce(["get", "name:" + locale], ["get", "name:en"], ["get", "name"])` 스타일 표현식으로 국가·도시 라벨을 30개 언어 자동 전환

## 4. Phase 2 웹 서비스 권장 기술 스택

| 영역 | 권장 스택 | 선정 이유 |
| :--- | :--- | :--- |
| 프론트엔드 | Next.js (App Router) + TypeScript | 30개 언어 SSR/ISR SEO, 국가/로봇별 정적 상세 페이지 생성 |
| 지도 엔진 | MapLibre GL JS + Deck.gl | 오픈소스 WebGL 벡터 지도(벤더 락인 없음), 3D 글로브, ArcLayer(투자/공동연구 흐름선), Heatmap/Cluster |
| 다국어 | `next-intl` + Crowdin/Weblate | `locales.json` 및 `ui-strings.schema.json`과 1:1 매칭, RTL 자동화 |
| 백엔드/갱신 | GitHub Actions Cron + `scripts/refresh_papers.py` | 주기적 OpenAlex/arXiv 논문 자동 수집 및 PR 검증 |
| 검색 | Pagefind / Meilisearch | 30개 언어 다국어 용어·로봇·논문 통합 검색 |

## 5. 상세 리포트 목차

1. [01-research-landscape-and-papers.md](file:///Users/jaichang/Documents/GitHub/humanoid-map/docs/01-research-landscape-and-papers.md) — 글로벌 연구 지형, OpenAlex/arXiv 계량분석, 논문 URL 전체 출처
2. [02-opensource-and-repositories.md](file:///Users/jaichang/Documents/GitHub/humanoid-map/docs/02-opensource-and-repositories.md) — 오픈소스 휴머노이드 풀스택 저장소 가이드
3. [03-global-market-size-and-robots.md](file:///Users/jaichang/Documents/GitHub/humanoid-map/docs/03-global-market-size-and-robots.md) — 글로벌 시장 규모 전망 및 지역별 로봇 카탈로그
4. [04-global-investment-and-funding.md](file:///Users/jaichang/Documents/GitHub/humanoid-map/docs/04-global-investment-and-funding.md) — 글로벌 투자 자본 흐름, 메가 라운드, M&A/IPO
5. [05-global-policies-and-regulations.md](file:///Users/jaichang/Documents/GitHub/humanoid-map/docs/05-global-policies-and-regulations.md) — 각국 정책, 안전/윤리 규제 및 ISO 국제표준
6. [06-social-youtube-and-media-hub.md](file:///Users/jaichang/Documents/GitHub/humanoid-map/docs/06-social-youtube-and-media-hub.md) — YouTube, 팟캐스트, 뉴스레터, 커뮤니티, 글로벌 학회
7. [07-robotics-taxonomy-and-glossary.md](file:///Users/jaichang/Documents/GitHub/humanoid-map/docs/07-robotics-taxonomy-and-glossary.md) — 로봇·로보틱스·휴머노이드·치타로이드 분류 체계 및 30개국어 전략
