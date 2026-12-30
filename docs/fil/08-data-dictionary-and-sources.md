# 08. Diksyunaryo ng Datos, mga Query sa Pag-ani, at Matrix ng Locale sa 30 Wika

> Petsa ng snapshot (`as_of_date`): `2026-12-30` | Pormal na JSON Schema: `../data/schema/data-schema.json`

## 1. Sistema ng Coordinate at mga Kumbensyon sa Datos

- **Pamantayang JSON (`data/*.json`)**: Tahasang numerikal na field na `lat` (`-90..90`) at `lng` (`-180..180`), WGS84 datum
- **GeoJSON (`data/geo/*.geojson`)**: Mahigpit na pagkakasunud-sunod ng RFC 7946: ang `geometry.coordinates` ay palaging **`[lng, lat]`**
- **Mga code ng bansa**: Malalaking titik na ISO 3166-1 alpha-2 na sumasaklaw sa **92 bansa** sa `countries.json` (0 babala sa integridad ng sanggunian)
- **Mga sitasyon at pagtataya**: Bawat tala ng merkado, pamumuhunan, at patakaran ay may kasamang `source_url` o `sources[]`, na may malinaw na label para sa mga kondisyonal na target at tinatayang presyo

## 2. Diksyunaryo ng Field ng Koleksyon

| File | Pangunahin / Kinakailangang mga Field | Mga Tala |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Awtomatikong pinagsama-sama ng `build_research_datasets.py` mula sa mahigpit na 5-track na bilang ng OpenAlex at iba pang koleksyon (92 bansa) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Batch lookup mula sa OpenAlex `institutions` API (600 institusyon) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 2,959 kabuuang akda |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 2010-2026 mahigpit na taunang bilang ng OpenAlex sa 5 track (humanoid, vla, locomotion, manipulation, robotics) kasama ang metadata ng query |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 plataporma (`commercial`, `pilot`, `rd`, `historical`), 47 napatunayang larawan ng produkto |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 pandaigdigang supplier ng actuator, semiconductor, at sensor |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 na-verify ng GitHub GraphQL na repository (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 kasunduan; ang mga hindi isiniwalat na halaga (hal., mga paghahain ng IPO) ay nananatiling `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 tala sa `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 artikulo, 195 publisher, 256 napatunayang larawan ng artikulo/robot (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` para sa mga kumperensya) | 107 channel sa YouTube, portal ng lab, journal, podcast, newsletter, komunidad, at kumperensya |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 termino na naghihiwalay sa mga pamantayang ISO mula sa mga rehiyonal/angkang termino (`cheetaroid`) |

## 3. Mga Pipeline sa Pag-ani ng OpenAlex, arXiv at GitHub

Mga script na maaaring ulitin:
- `scripts/refresh_papers.py` (mga taunang trend sa OpenAlex, bilang ayon sa bansa/institusyon, 16 na pahina ng paksa, 500+ institusyon, kasama ang 12 query sa arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 na query sa GitHub Search API + pagpapayaman gamit ang GraphQL batch para sa mga star, fork, at lokasyon)
- `scripts/expand_curated_datasets.py` (idempotent na pagpapalawak para sa mga bansa, robot, supply chain, pamumuhunan, patakaran, media, at glosaryo)
- `scripts/build_research_datasets.py` (muling bumubuo ng lahat ng layer ng JSON at GeoJSON)

### Mga Topic ID ng OpenAlex
- `T10879`: Robotic Locomotion at Control
- `T10653`: Robot Manipulation at Learning
- `T10709`: Social Robot Interaction at HRI

### Mga Pangunahing Query sa API (Mahigpit na Paghihiwalay ng 5-Track)
- Full-counting na pagsasama-sama ayon sa bansa, institusyon, at taon (hindi kasama ang mga nabanggit lang nang pahapyaw):
  - **Humanoid (Mahigpit)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Mahigpit)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **Pangkalahatang Robotics (Benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Mga query sa pinakamaraming nasitang papel:
  - `"humanoid robot"` (2021-2026, nangungunang 50 ayon sa mga sitasyon)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, nangungunang 50 ayon sa mga sitasyon)
  - `"vision language action robot manipulation"` (2023-2026, nangungunang 40 ayon sa mga sitasyon)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Paglilisensya at mga Tuntunin
- **OpenAlex**: https://help.openalex.org/ (CC0 na metadata; ang bawat nakaugnay na buong teksto ay may sariling lisensya ng publisher/may-akda).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (hindi bababa sa 3 segundong politeness delay; beripikahin ang lisensya bawat preprint).

## 4. Matrix ng Locale sa 30 Wika (`i18n/locales.json`)

| # | Code | Pangalan sa Ingles | Katutubong Pangalan | Script | Dir | Fallback |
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
