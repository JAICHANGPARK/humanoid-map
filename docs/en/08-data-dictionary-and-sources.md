# 08. Data Dictionary, Harvest Queries, and 30-Language Locale Matrix

> As-of date (`as_of_date`): `2026-12-30` | Formal JSON Schema: `../data/schema/data-schema.json`

## 1. Coordinate System & Data Conventions

- **Standard JSON (`data/*.json`)**: Explicit numeric fields `lat` (`-90..90`) and `lng` (`-180..180`), WGS84 datum
- **GeoJSON (`data/geo/*.geojson`)**: Strict RFC 7946 ordering: `geometry.coordinates` is always **`[lng, lat]`**
- **Country codes**: Uppercase ISO 3166-1 alpha-2 covering **92 countries** in `countries.json` (0 referential integrity warnings)
- **Citations and estimates**: Every market, investment, and policy record includes `source_url` or `sources[]`, with conditional targets and estimated prices explicitly labeled

## 2. Collection Field Dictionary

| File | Key / Required Fields | Notes |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Auto-aggregated by `build_research_datasets.py` from strict 5-track OpenAlex counts and other collections (92 countries) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Batch lookup from OpenAlex `institutions` API (600 institutions) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 2,959 total works |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 2010-2026 strict yearly OpenAlex counts across 5 tracks (humanoid, vla, locomotion, manipulation, robotics) plus query metadata |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 platforms (`commercial`, `pilot`, `rd`, `historical`), 47 verified product photos |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 global actuator, semiconductor, and sensor suppliers |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 GitHub GraphQL-verified repositories (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 deals; undisclosed amounts (e.g., IPO filings) remain `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 entries across `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 articles, 195 publishers, 256 verified article/robot images (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` for conferences) | 107 YouTube channels, lab portals, journals, podcasts, newsletters, communities, and conferences |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 terms separating ISO standards from regional/lineage terms (`cheetaroid`) |

## 3. OpenAlex, arXiv & GitHub Harvest Pipelines

Reproducible scripts:
- `scripts/refresh_papers.py` (OpenAlex yearly trends, country/institution counts, 16 topic pages, 500+ institutions, plus 12 arXiv `cs.RO` queries)
- `scripts/harvest_github_repos.py` (16 GitHub Search API queries + GraphQL batch enrichment for stars, forks, and locations)
- `scripts/expand_curated_datasets.py` (idempotent expansion for countries, robots, supply chain, investments, policies, media, and glossary)
- `scripts/build_research_datasets.py` (regenerates all JSON and GeoJSON layers)

### OpenAlex Topic IDs
- `T10879`: Robotic Locomotion and Control
- `T10653`: Robot Manipulation and Learning
- `T10709`: Social Robot Interaction and HRI

### Key API Queries (Strict 5-Track Separation)
- Full-counting aggregation by country, institution, and year (excluding passing mentions):
  - **Humanoid (Strict)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Strict)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **General Robotics (Benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Top cited paper queries:
  - `"humanoid robot"` (2021-2026, top 50 by citations)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, top 50 by citations)
  - `"vision language action robot manipulation"` (2023-2026, top 40 by citations)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Licensing & Terms
- **OpenAlex**: https://help.openalex.org/ (CC0 metadata; individual linked full texts carry publisher/author licenses).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (3-second minimum politeness delay; verify per-preprint license).

## 4. 30-Language Locale Matrix (`i18n/locales.json`)

| # | Code | English Name | Native Name | Script | Dir | Fallback |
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
