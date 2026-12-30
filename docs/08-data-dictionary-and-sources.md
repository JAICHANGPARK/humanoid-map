# 08. 데이터 사전, 수집 쿼리 및 30개 언어 로케일 매트릭스

> 기준일(`as_of_date`): `2026-12-30` | 정식 JSON 스키마: `../data/schema/data-schema.json`

## 1. 좌표계 및 데이터 규약

- **일반 JSON (`data/*.json`)**: 명시적 숫자 필드 `lat` (`-90..90`), `lng` (`-180..180`), WGS84 기준
- **GeoJSON (`data/geo/*.geojson`)**: RFC 7946 규격 엄수 — `geometry.coordinates`는 반드시 **`[lng, lat]`** 순서
- **국가 코드**: ISO 3166-1 alpha-2 대문자 (`US`, `CN`, `KR`, `JP`, `DE`, `GB`, `FR`, `IT`, `CH`, `NO`, `ES`, `NL`, `PL`, `SE`, `FI`, `BE`, `CA`, `SG`, `TW`, `HK`, `IN`, `AU`, `IL`, `SA`, `AE`, `TR`, `BR`, `MX`)
- **출처 및 추정치 표기**: 모든 시장/투자/정책 레코드는 `source_url` 또는 `sources[]`를 포함하며, 조건부 목표액·추정 가격은 문자열/노트로 명시

## 2. 컬렉션별 필드 사전

| 파일 | 필수/핵심 필드 | 비고 |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_funding_usd_m` | `build_research_datasets.py`가 OpenAlex 집계와 타 컬렉션을 자동 합산 |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `locomotion_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | OpenAlex `institutions` API 배치 조회 결과 |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` / `openalex` / `arxiv` |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `official_url`, `video_url` | `form_factor`: `bipedal_humanoid`, `wheeled_humanoid`, `upper_body_humanoid`, `android`, `quadruped_cheetahroid` |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary` | `category`: `open_hardware`, `simulation_rl`, `wbc_control`, `vla_models`, `datasets`, `teleoperation` |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 금액 미공개(IPO 등)는 `null`로 유지 |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | `policy_type`: `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ 학회는 `city`, `lat`, `lng`) | YouTube, 팟캐스트, 뉴스레터, 커뮤니티, 학회 |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | ISO 표준 용어와 지역/계보 용어(`cheetaroid`) 구분 |

## 3. OpenAlex & arXiv 수집 쿼리 및 이용약관

재현 스크립트: `scripts/refresh_papers.py`

### OpenAlex Topic IDs
- `T10879` — Robotic Locomotion and Control
- `T10653` — Robot Manipulation and Learning
- `T10709` — Social Robot Interaction and HRI

### 주요 API 쿼리
- 국가별 집계:
  - `topics.id:T10879,publication_year:2020-2026` (`group-by: authorships.institutions.country_code`)
  - `topics.id:T10653,publication_year:2020-2026` (`group-by: authorships.institutions.country_code`)
  - `--search "humanoid robot" --filter "publication_year:2020-2026"` (`group-by: authorships.institutions.country_code`)
- 상위 논문:
  - `"humanoid robot"` (2021–2026, top 50 by citations)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022–2026, top 50 by citations)
  - `"vision language action robot manipulation"` (2023–2026, top 40 by citations)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)` (latest 30)
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)` (latest 25)

### 약관 및 라이선스 고지
- **OpenAlex**: https://help.openalex.org/ — 메타데이터는 CC0, 링크된 개별 논문 원문은 출판사/저자 라이선스 적용.
- **arXiv API**: https://info.arxiv.org/help/api/index.html — 최소 3초 간격 호출 준수, 각 프리프린트의 라이선스 별도 확인 필요.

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
