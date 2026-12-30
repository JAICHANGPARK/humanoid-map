# 08. מילון נתונים, שאילתות איסוף ומטריצת 30 שפות

> תאריך תמונת מצב (`as_of_date`): `2026-12-30` | סכמת JSON רשמית: `../data/schema/data-schema.json`

## 1. מערכת קואורדינטות ומוסכמות נתונים

- **JSON תקני (`data/*.json`)**: שדות מספריים מפורשים `lat` (`-90..90`) ו-`lng` (`-180..180`), דאטום WGS84
- **GeoJSON (`data/geo/*.geojson`)**: סדר מחמיר לפי RFC 7946: `geometry.coordinates` הוא תמיד **`[lng, lat]`**
- **קודי מדינות**: אותיות גדולות בתקן ISO 3166-1 alpha-2 המכסות **92 מדינות** בקובץ `countries.json` (0 אזהרות שלמות הפניות)
- **ציטוטים והערכות**: כל רשומת שוק, השקעה ומדיניות כוללת `source_url` או `sources[]`, עם תיוג מפורש של יעדים מותנים ומחירים משוערים

## 2. מילון שדות אוספים

| קובץ | מפתחות / שדות חובה | הערות |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | נאסף אוטומטית על ידי `build_research_datasets.py` מתוך ספירות OpenAlex מחמירות ב-5 מסלולים ואוספים נוספים (92 מדינות) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | שליפת אצווה מ-API של `institutions` ב-OpenAlex (600 מוסדות) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): סה"כ 2,959 עבודות |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | ספירות שנתיות מחמירות ב-OpenAlex לשנים 2010-2026 על פני 5 מסלולים (humanoid, vla, locomotion, manipulation, robotics) בתוספת מטא-נתוני שאילתות |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 פלטפורמות (`commercial`, `pilot`, `rd`, `historical`), 47 תמונות מוצר מאומתות |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 ספקים גלובליים של מפעילים, מוליכים למחצה וחיישנים |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 מאגרים מאומתים באמצעות GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 עסקאות; סכומים חסויים (לדוגמה, הגשות IPO) נשארים `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 רשומות על פני `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 כתבות, 195 מו"לים, 256 תמונות כתבה/רובוט מאומתות (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` עבור כנסים) | 107 ערוצי YouTube, פורטלי מעבדות, כתבי עת, פודקאסטים, ניוזלטרים, קהילות וכנסים |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 מונחים המפרידים בין תקני ISO למונחים אזוריים/שושלתיים (`cheetaroid`) |

## 3. צינורות איסוף מ-OpenAlex, arXiv ו-GitHub

סקריפטים לשחזור:
- `scripts/refresh_papers.py` (מגמות שנתיות ב-OpenAlex, ספירות מדינה/מוסד, 16 עמודי נושאים, 500+ מוסדות, בתוספת 12 שאילתות arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 שאילתות GitHub Search API + העשרת אצווה ב-GraphQL עבור כוכבים, פיצולים ומיקומים)
- `scripts/expand_curated_datasets.py` (הרחבה אידמפוטנטית עבור מדינות, רובוטים, שרשרת אספקה, השקעות, מדיניות, מדיה ומילון מונחים)
- `scripts/build_research_datasets.py` (מחולל מחדש את כל שכבות ה-JSON וה-GeoJSON)

### מזהי נושאים ב-OpenAlex
- `T10879`: תנועה ובקרה רובוטית (Robotic Locomotion and Control)
- `T10653`: מניפולציה ולמידה ברובוטים (Robot Manipulation and Learning)
- `T10709`: אינטראקציה חברתית עם רובוטים ו-HRI (Social Robot Interaction and HRI)

### שאילתות API עיקריות (הפרדה מחמירה ל-5 מסלולים)
- צבירה בספירה מלאה לפי מדינה, מוסד ושנה (ללא אזכורים אגביים):
  - **הומנואיד (קפדני)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (קפדני)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **תנועה (Locomotion)**: `topics.id:T10879,publication_year:2020-2026`
  - **מניפולציה**: `topics.id:T10653,publication_year:2020-2026`
  - **רובוטיקה כללית (אמת מידה)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- שאילתות למאמרים המצוטטים ביותר:
  - `"humanoid robot"` (2021-2026, 50 המובילים לפי ציטוטים)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, 50 המובילים לפי ציטוטים)
  - `"vision language action robot manipulation"` (2023-2026, 40 המובילים לפי ציטוטים)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### רישוי ותנאים
- **OpenAlex**: https://help.openalex.org/ (מטא-נתונים ברישיון CC0; טקסטים מלאים מקושרים נושאים את רישיונות המו"ל/המחבר).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (השהיית נימוס מינימלית של 3 שניות; יש לאמת רישיון לכל טרום-פרסום).

## 4. מטריצת 30 שפות (`i18n/locales.json`)

| # | קוד | שם באנגלית | שם בשפת המקור | כתב | כיוון | חלופה |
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
