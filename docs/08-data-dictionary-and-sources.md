# 08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스

> 기준일(`as_of_date`): `2026-12-30` | 정식 JSON 스키마: `../data/schema/data-schema.json`

## 1. 좌표계 및 데이터 규약

- **일반 JSON (`data/*.json`)**: 명시적 숫자 필드 `lat` (`-90..90`), `lng` (`-180..180`), WGS84 기준
- **GeoJSON (`data/geo/*.geojson`)**: RFC 7946 규격 엄수: `geometry.coordinates`는 반드시 **`[lng, lat]`** 순서
- **국가 코드**: ISO 3166-1 alpha-2 대문자: 전 세계 **92개국** (`countries.json` 수록, 참조 무결성 경고 0건)
- **출처 및 추정치 표기**: 모든 시장/투자/정책 레코드는 `source_url` 또는 `sources[]`를 포함하며, 조건부 목표액·추정 가격은 문자열/노트로 명시

## 2. 컬렉션별 필드 사전

| 파일 | 필수/핵심 필드 | 비고 |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | `build_research_datasets.py`가 OpenAlex 엄격 5트랙 집계와 타 컬렉션을 자동 합산 (92개국) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | OpenAlex `institutions` API 배치 조회 결과 (600개 기관) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark`(31) / `openalex`(982) / `arxiv`(1,946): 총 2,959편, compact JSON |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 2010–2026 OpenAlex 엄격 연도별 출판 집계 (5트랙: humanoid/vla/locomotion/manipulation/robotics) 및 쿼리 메타데이터 |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145종 (`commercial`, `pilot`, `rd`, `historical`) |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91개 글로벌 핵심 부품/반도체/센서 공급사 |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]`, `tech_stack[]`, `sw_layer` | 315개 GitHub API 라이브 검증 저장소 + 37개 기술 스택 태그 및 8계층(`L0`–`L7`) 분류 |
| `software_stack.json` | `as_of_date`, `total_repos`, `tech_counts[]`, `layers[]` | 휴머노이드 8계층 소프트웨어 아키텍처(`L0` 오픈 하드웨어 → `L7` 데이터/벤치마크/시각화) 및 기술별 채택 집계 |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 금액 미공개(IPO 등)는 `null`로 유지 |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | `policy_type`: `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `deployments.json` | `id`, `customer`, `sector`, `robot_id`, `robot_name`, `oem`, `site_name`, `city`, `country_code`, `lat`, `lng`, `status`, `start_year`, `task_summary`, `verified_metrics`, `source_url`, `source_name` | 22개 검증된 글로벌 공장·물류·병원 휴머노이드 실증 사이트 (`commercial_contract`, `active_pilot`, `training_center`) |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type` | 564건 · 195개 언론사 (직접 RSS + 다국어 Google News RSS, `scripts/harvest_news.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ 학회는 `city`, `lat`, `lng`) | YouTube, 연구실 포털, 학술지, 팟캐스트, 뉴스레터, 커뮤니티, 학회 (전수 링크 감사 완료) |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | ISO 표준 용어와 지역/계보 용어(`cheetaroid`) 구분 |

## 3. OpenAlex, arXiv & GitHub 빅데이터 수집 파이프라인

재현 스크립트:
- `scripts/refresh_papers.py` (OpenAlex 연도별 추이·국가/기관 집계·16개 토픽 페이지·500기관 + arXiv `cs.RO` 12개 쿼리)
- `scripts/harvest_github_repos.py` (GitHub Search API 16개 쿼리 + GraphQL 배치 메타데이터/스타/포크/위치 보강)
- `scripts/expand_curated_datasets.py` (국가·로봇·공급망·투자·정책·미디어·용어사전 멱등 확장)
- `scripts/build_research_datasets.py` (전체 JSON/GeoJSON 재생성)

### OpenAlex Topic IDs
- `T10879`: Robotic Locomotion and Control
- `T10653`: Robot Manipulation and Learning
- `T10709`: Social Robot Interaction and HRI

### 주요 API 쿼리 (엄격 5트랙 분리 집계)
- 국가별·기관별·연도별 집계 (full counting, 본문 단순 언급 제외):
  - **Humanoid (Strict)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Strict)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **General Robotics (Benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
  - (`group_by`: `authorships.institutions.country_code`, `authorships.institutions.id`, `publication_year`)
- 상위 논문:
  - `"humanoid robot"` (2021–2026, top 50 by citations)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022–2026, top 50 by citations)
  - `"vision language action robot manipulation"` (2023–2026, top 40 by citations)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)` (latest 30)
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)` (latest 25)

### 약관 및 라이선스 고지
- **OpenAlex**: https://help.openalex.org/: 메타데이터는 CC0, 링크된 개별 논문 원문은 출판사/저자 라이선스 적용.
- **arXiv API**: https://info.arxiv.org/help/api/index.html: 최소 3초 간격 호출 준수, 각 프리프린트의 라이선스 별도 확인 필요.

## 4. 30개 지원 언어 로케일 매트릭스 (`i18n/locales.json`)

| # | 코드 | 영어명 | 원어명 | 문자 | 방향 | Fallback |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `en` | English | English | Latn | LTR | `en` |
| 2 | `ko` | Korean | 한국어 | Hang | LTR | `en` |
| 3 | `zh-Hans` | Chinese (Simplified) | 简体中文 | Hans | LTR | `en` |
| 4 | `zh-Hant` | Chinese (Traditional) | 繁體中文 | Hant | LTR | `zh-Hans` |
| 5 | `ja` | Japanese | 日本語 | Jpan | LTR | `en` |
| 6 | `de` | German | Deutsch | Latn | LTR | `en` |
| 7 | `fr` | French | Français | Latn | LTR | `en` |
| 8 | `es` | Spanish | Español | Latn | LTR | `en` |
| 9 | `pt` | Portuguese | Português | Latn | LTR | `en` |
| 10 | `it` | Italian | Italiano | Latn | LTR | `en` |
| 11 | `nl` | Dutch | Nederlands | Latn | LTR | `en` |
| 12 | `sv` | Swedish | Svenska | Latn | LTR | `en` |
| 13 | `no` | Norwegian | Norsk | Latn | LTR | `en` |
| 14 | `da` | Danish | Dansk | Latn | LTR | `en` |
| 15 | `fi` | Finnish | Suomi | Latn | LTR | `en` |
| 16 | `pl` | Polish | Polski | Latn | LTR | `en` |
| 17 | `cs` | Czech | Čeština | Latn | LTR | `en` |
| 18 | `ru` | Russian | Русский | Cyrl | LTR | `en` |
| 19 | `uk` | Ukrainian | Українська | Cyrl | LTR | `en` |
| 20 | `tr` | Turkish | Türkçe | Latn | LTR | `en` |
| 21 | `ar` | Arabic | العربية | Arab | **RTL** | `en` |
| 22 | `he` | Hebrew | עברית | Hebr | **RTL** | `en` |
| 23 | `fa` | Persian | فارسی | Arab | **RTL** | `en` |
| 24 | `hi` | Hindi | हिन्दी | Deva | LTR | `en` |
| 25 | `bn` | Bengali | বাংলা | Beng | LTR | `en` |
| 26 | `vi` | Vietnamese | Tiếng Việt | Latn | LTR | `en` |
| 27 | `th` | Thai | ไทย | Thai | LTR | `en` |
| 28 | `id` | Indonesian | Bahasa Indonesia | Latn | LTR | `en` |
| 29 | `ms` | Malay | Bahasa Melayu | Latn | LTR | `id` |
| 30 | `fil` | Filipino | Filipino | Latn | LTR | `en` |
