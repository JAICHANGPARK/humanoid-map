# Global Humanoid Map: 전체 리서치 문서 인덱스 (`docs/`)

> 라이브 웹 서비스 (GitHub Pages): **https://jaichangpark.github.io/humanoid-map/**  
> GitHub 저장소: **https://github.com/JAICHANGPARK/humanoid-map**  
> 데이터 기준일(`as_of_date`): `2026-12-30`

이 폴더에는 **전 세계 휴머노이드 로봇 생태계 지도** 구축을 위해 수행한 모든 사전 딥리서치 보고서, 출처·데이터 사전, 분류 체계가 정리되어 있습니다.

## 1. 리서치 보고서 목록

| 번호 | 문서 | 핵심 내용 |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | 총괄 요약, 6개 레이어 지도 설계, GeoJSON 아키텍처, 30개 언어 i18n 전략 |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv 실측 국가·기관별 논문 통계, Top 20 대학·연구소 좌표, 인용 논문 URL |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | 오픈 하드웨어, 시뮬레이션/RL, WBC, VLA, 데이터셋, 텔레옵 36개 저장소 |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Goldman Sachs·Morgan Stanley·TrendForce 시장 전망, BOM 구조, 51개 로봇 디렉토리 |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | 글로벌 메가 라운드·M&A·IPO·국부펀드 36건 및 크로스보더 자본 흐름 |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | 각국 정책(중국 MIIT, 한국 K-휴머노이드, EU 2023/1230 등) 및 `ISO 10218:2025` / `ISO 25785-1` |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | 공식 OEM·연구소 YouTube, 팟캐스트, 뉴스레터, 커뮤니티, Tier-1 학회/서밋 42개 |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | 로봇·로보틱스·휴머노이드·안드로이드·**치타로이드(Cheetaroid)** 분류 체계 및 다국어 전략 |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON 전체 데이터 사전, OpenAlex/arXiv 수집 쿼리·약관, 30개 언어 로케일 매트릭스 |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | 중국 휴머노이드 생태계 심층 분석(4대 지역 클러스터, Top 15 대학, 49개 로봇, 29개 공급망, 오픈소스 VLA, 표준·수출통제) |
| 10 | [10-standards-and-core-technologies.md](./10-standards-and-core-technologies.md) | 중국 공통 규격(`MIIT/TC8 · HEIS 2026`, `GB/T 48316–48317`, `SJ/T 12353–12357`), 오픈소스 플랫폼(`OpenLoong`, `Tiangong`, `Lingxi X1`), 국제표준 및 7계층 기술 스택 |
| 11 | [11-global-humanoid-companies-by-country.md](./11-global-humanoid-companies-by-country.md) | 전 세계 19개국 92개 휴머노이드·피지컬 AI 기업 디렉토리(티커, 투자, 파트너십, 핵심 기술, 대표 플랫폼) |
| 12 | [12-hardware-compute-and-deployments-deep-dive.md](./12-hardware-compute-and-deployments-deep-dive.md) | 온보드 컴퓨팅(CPU/GPU/SoC/TOPS), BOM, 가격대, 22개 공장·물류 실증, 시뮬·벤치마크, 2025–2027 규제 종합 딥리서치 |

## 2. 데이터셋 요약 (`data/`, `i18n/`)

| 항목 | 건수 | 연동 파일 |
| :--- | ---: | :--- |
| 국가 (Macro Indicators) | 92 | `../data/countries.json`, `../data/geo/countries.geojson` |
| 휴머노이드 & 피지컬 AI 기업 디렉토리 | 92 | `../data/companies.json` |
| 휴머노이드 & 치타로이드 참조 로봇 | 152 | `../data/robots.json`, `../data/geo/robots_and_companies.geojson` |
| 하드웨어 핵심 부품 공급망 | 91 | `../data/supply_chain.json`, `../data/geo/supply_chain.geojson` |
| 대학 및 연구소 (OpenAlex ROR + WGS84) | 600 | `../data/institutions.json`, `../data/geo/institutions.geojson` |
| 논문 (Curated + OpenAlex + arXiv) | 2,959 | `../data/papers.json` |
| 연도별 연구 추이 (2010–2026) | 17 | `../data/trends.json` |
| 오픈소스 리포지토리 | 305 | `../data/opensource.json` |
| 투자 라운드 · M&A · IPO · 공공 프로그램 | 101 | `../data/investments.json` |
| 정책 · 규제 · 국제표준 | 72 | `../data/policies.json` |
| 소셜 · YouTube · 팟캐스트 · 학회 | 107 | `../data/media_channels.json` |
| 로보틱스 용어사전 | 96 | `../data/glossary.json` |
| 지원 언어 (RTL 3개 포함) | 30 | `../i18n/locales.json`, `../i18n/glossary-30lang.json`, `../i18n/ui-messages-30lang.json` |
| 통합 GeoJSON 피처 | 1,413 | `../data/geo/global_all_layers.geojson` |

## 3. 자동 검증 및 재현

```bash
python3 scripts/build_research_datasets.py
python3 scripts/validate_data.py
```

라이브 웹 서비스(`web/`) 빌드 시 `scripts/sync_web_assets.py`가 `data/`, `i18n/`, `docs/`를 단일 진실 공급원(Single Source of Truth)으로 삼아 자동 동기화합니다.
