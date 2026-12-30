# 08. Словарь данных, запросы сбора и матрица 30 языков

> Дата снимка (`as_of_date`): `2026-12-30` | Формальная схема JSON: `../data/schema/data-schema.json`

## 1. Система координат и соглашения

- **Обычный JSON (`data/*.json`)**: явные числовые поля `lat` (`-90..90`) и `lng` (`-180..180`), датум WGS84
- **GeoJSON (`data/geo/*.geojson`)**: строгий порядок RFC 7946: `geometry.coordinates` всегда **`[lng, lat]`**
- **Коды стран**: заглавный ISO 3166-1 alpha-2, охватывающий **92 страны** в `countries.json` (0 предупреждений ссылочной целостности)
- **Источники и оценки**: каждая запись о рынке, инвестициях и политике включает `source_url` или `sources[]`; условные цели и оценочные цены явно помечены

## 2. Словарь полей по коллекциям

| Файл | Ключевые / обязательные поля | Примечания |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Автоматически агрегируется скриптом `build_research_datasets.py` (92 страны) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Пакетная выборка из OpenAlex `institutions` API (600 организаций) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): всего 2,959 работ |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Годовые строгие счетчики OpenAlex за 2010-2026 годы по 5 трекам |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 платформ (`commercial`, `pilot`, `rd`, `historical`), 47 проверенных фото |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 мировой поставщик приводов, чипов и сенсоров |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 репозиториев, проверенных через GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 сделка; нераскрытые суммы (например, заявки IPO) хранятся как `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 записи по типам `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 статьи, 195 изданий, 256 проверенных изображений |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` для конференций) | 107 каналов YouTube, порталов лабораторий, журналов, подкастов, рассылок, сообществ и конференций |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 термина с разделением стандартов ISO и региональных терминов (`cheetaroid`) |

## 3. Пайплайны сбора OpenAlex, arXiv и GitHub

Воспроизводимые скрипты:
- `scripts/refresh_papers.py` (годовые тренды OpenAlex, счетчики стран/организаций, 16 страниц тем, 500+ организаций и 12 запросов arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 поисковых запросов GitHub + пакетное обогащение GraphQL)
- `scripts/expand_curated_datasets.py` (идемпотентное расширение кураторских датасетов)
- `scripts/build_research_datasets.py` (перегенерация всех слоев JSON и GeoJSON)

### Идентификаторы тем OpenAlex
- `T10879`: Robotic Locomotion and Control
- `T10653`: Robot Manipulation and Learning
- `T10709`: Social Robot Interaction and HRI

### Основные запросы API (строгое разделение 5 треков)
- Полный подсчет (full counting) по странам, организациям и годам (исключая случайные упоминания):
  - **Humanoid (Strict)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Strict)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **General Robotics (Benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Запросы самых цитируемых работ:
  - `"humanoid robot"` (2021-2026, топ-50 по цитированиям)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, топ-50 по цитированиям)
  - `"vision language action robot manipulation"` (2023-2026, топ-40 по цитированиям)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Лицензии и условия
- **OpenAlex**: https://help.openalex.org/ (метаданные CC0; полные тексты статей подчиняются лицензиям издателей и авторов).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (минимальная пауза 3 секунды; проверяйте лицензию каждого препринта).

## 4. Матрица 30 поддерживаемых языков (`i18n/locales.json`)

| # | Код | Английское название | Родное название | Письменность | Направление | Fallback |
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
