# 08. Словник даних, запити збирання та матриця локалей 30 мовами

> Дата знімка (`as_of_date`): `2026-12-30` | Формальна JSON-схема: `../data/schema/data-schema.json`

## 1. Система координат і угоди щодо даних

- **Стандартний JSON (`data/*.json`)**: явні числові поля `lat` (`-90..90`) та `lng` (`-180..180`), система координат WGS84
- **GeoJSON (`data/geo/*.geojson`)**: суворий порядок RFC 7946: `geometry.coordinates` завжди має формат **`[lng, lat]`**
- **Коди країн**: великі літери ISO 3166-1 alpha-2, що охоплюють **92 країни** у `countries.json` (0 попереджень щодо посилальної цілісності)
- **Джерела та оцінки**: кожен запис про ринок, інвестиції та політики містить `source_url` або `sources[]`, при цьому умовні цільові показники та орієнтовні ціни явно позначені

## 2. Словник полів колекцій

| Файл | Ключ / Обов'язкові поля | Примітки |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Автоматично агрегується скриптом `build_research_datasets.py` із суворих 5-трекових підрахунків OpenAlex та інших колекцій (92 країни) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Пакетний запит до OpenAlex `institutions` API (600 установ) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): загалом 2,959 робіт |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Суворі річні підрахунки OpenAlex за 2010-2026 роки за 5 треками (humanoid, vla, locomotion, manipulation, robotics) плюс метадані запитів |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 платформ (`commercial`, `pilot`, `rd`, `historical`), 47 верифікованих фотографій продуктів |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 глобальний постачальник актуаторів, напівпровідників і датчиків |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 репозиторіїв, верифікованих через GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 угода; нерозкриті суми (наприклад, подання на IPO) залишаються `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 записи в категоріях `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 статті, 195 видань, 256 верифікованих зображень статей/роботів (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` для конференцій) | 107 YouTube-каналів, порталів лабораторій, журналів, подкастів, розсилок, спільнот і конференцій |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 терміни, що розмежовують стандарти ISO та регіональні/родові терміни (`cheetaroid`) |

## 3. Конвеєри збирання даних OpenAlex, arXiv і GitHub

Відтворювані скрипти:
- `scripts/refresh_papers.py` (річні тренди OpenAlex, підрахунки по країнах/установах, 16 тематичних сторінок, 500+ установ, а також 12 запитів arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 запитів GitHub Search API + пакетне збагачення через GraphQL для зірок, форків і локацій)
- `scripts/expand_curated_datasets.py` (ідемпотентне розширення для країн, роботів, ланцюга постачання, інвестицій, політик, медіа та глосарія)
- `scripts/build_research_datasets.py` (повторно генерує всі шари JSON і GeoJSON)

### Ідентифікатори тем OpenAlex
- `T10879`: Робототехнічна локомоція та керування (Robotic Locomotion and Control)
- `T10653`: Маніпуляції роботів і навчання (Robot Manipulation and Learning)
- `T10709`: Соціальна взаємодія з роботами та HRI (Social Robot Interaction and HRI)

### Ключові API-запити (суворе розділення 5 треків)
- Повна агрегація підрахунків за країною, установою та роком (без врахування побіжних згадок):
  - **Гуманоїди (суворий)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (суворий)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Локомоція**: `topics.id:T10879,publication_year:2020-2026`
  - **Маніпуляції**: `topics.id:T10653,publication_year:2020-2026`
  - **Загальна робототехніка (бенчмарк)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Запити найбільш цитованих статей:
  - `"humanoid robot"` (2021-2026, топ-50 за цитуваннями)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, топ-50 за цитуваннями)
  - `"vision language action robot manipulation"` (2023-2026, топ-40 за цитуваннями)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Ліцензування та умови
- **OpenAlex**: https://help.openalex.org/ (метадані CC0; окремі повні тексти за посиланнями мають ліцензії видавців або авторів).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (мінімальна затримка ввічливості 3 секунди; перевіряйте ліцензію кожного препринта).

## 4. Матриця локалей 30 мовами (`i18n/locales.json`)

| # | Код | Англійська назва | Рідна назва | Писемність | Напрямок | Резервна |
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
