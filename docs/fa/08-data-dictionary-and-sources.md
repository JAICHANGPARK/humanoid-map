# 08. واژه‌نامه داده، پرس‌وجوهای جمع‌آوری و ماتریس زبان‌های 30 گانه

> تاریخ تصویر وضعیت (`as_of_date`): `2026-12-30` | طرح‌واره رسمی JSON: `../data/schema/data-schema.json`

## 1. سامانه مختصات و قراردادهای داده

- **JSON استاندارد (`data/*.json`)**: فیلدهای عددی صریح `lat` (`-90..90`) و `lng` (`-180..180`)، مبدأ مختصات WGS84
- **GeoJSON (`data/geo/*.geojson`)**: ترتیب دقیق RFC 7946: مقدار `geometry.coordinates` همیشه **`[lng, lat]`** است
- **کدهای کشور**: حروف بزرگ ISO 3166-1 alpha-2 شامل **92 کشور** در `countries.json` (0 هشدار یکپارچگی ارجاعی)
- **استنادها و برآوردها**: هر رکورد بازار، سرمایه‌گذاری و سیاست شامل `source_url` یا `sources[]` است و اهداف مشروط و قیمت‌های برآوردی به‌صراحت برچسب‌گذاری شده‌اند

## 2. واژه‌نامه فیلدهای مجموعه‌ها

| فایل | کلید / فیلدهای الزامی | توضیحات |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | تجمیع خودکار توسط `build_research_datasets.py` از شمارش‌های دقیق 5 مسیره OpenAlex و سایر مجموعه‌ها (92 کشور) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | استعلام دسته‌ای از API `institutions` در OpenAlex (600 نهاد) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): مجموع 2,959 اثر |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | شمارش‌های دقیق سالانه 2010-2026 در OpenAlex در 5 مسیر (humanoid، vla، locomotion، manipulation، robotics) به همراه فراداده پرس‌وجو |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 پلتفرم (`commercial`، `pilot`، `rd`، `historical`)، 47 تصویر محصول تاییدشده |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 تأمین‌کننده جهانی عملگر، نیمه‌هادی و حسگر |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 مخزن تاییدشده با GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 معامله؛ مبالغ افشانشده (مانند پرونده‌های IPO) به‌صورت `null` باقی می‌مانند |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 مدخل در دسته‌های `national_strategy`، `safety_ethics_regulation`، `international_standard`، `trade_export_control`، `public_private_consortium`، `national_rd_network`، `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 مقاله، 195 ناشر، 256 تصویر تاییدشده مقاله/ربات (`scripts/harvest_news.py`، `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` برای کنفرانس‌ها) | 107 کانال YouTube، درگاه آزمایشگاه، ژورنال، پادکست، خبرنامه، جامعه کاربری و کنفرانس |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 اصطلاح که استانداردهای ISO را از اصطلاحات منطقه‌ای/تباری (`cheetaroid`) تفکیک می‌کند |

## 3. خطوط لوله جمع‌آوری OpenAlex، arXiv و GitHub

اسکریپت‌های بازتولیدپذیر:
- `scripts/refresh_papers.py` (روندهای سالانه OpenAlex، آمار کشورها و نهادها، 16 صفحه موضوعی، بیش از 500+ نهاد، به‌علاوه 12 پرس‌وجوی `cs.RO` در arXiv)
- `scripts/harvest_github_repos.py` (16 پرس‌وجوی GitHub Search API + غنی‌سازی دسته‌ای GraphQL برای ستاره‌ها، فورک‌ها و موقعیت‌ها)
- `scripts/expand_curated_datasets.py` (گسترش تکرارپذیر برای کشورها، ربات‌ها، زنجیره تأمین، سرمایه‌گذاری‌ها، سیاست‌ها، رسانه‌ها و واژه‌نامه)
- `scripts/build_research_datasets.py` (بازتولید تمامی لایه‌های JSON و GeoJSON)

### شناسه‌های موضوعی OpenAlex
- `T10879`: جابه‌جایی و کنترل رباتیک (Robotic Locomotion and Control)
- `T10653`: دست‌کاری و یادگیری ربات (Robot Manipulation and Learning)
- `T10709`: تعامل اجتماعی ربات و HRI

### پرس‌وجوهای کلیدی API (تفکیک دقیق 5 مسیره)
- تجمیع تمام‌شمار بر اساس کشور، نهاد و سال (با حذف اشاره‌های گذرا):
  - **انسان‌نما (دقیق)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (دقیق)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **جابه‌جایی**: `topics.id:T10879,publication_year:2020-2026`
  - **دست‌کاری**: `topics.id:T10653,publication_year:2020-2026`
  - **رباتیک عمومی (معیار پایه)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- پرس‌وجوهای مقالات پراستناد برتر:
  - `"humanoid robot"` (2021-2026، 50 مقاله برتر بر اساس استناد)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026، 50 مقاله برتر بر اساس استناد)
  - `"vision language action robot manipulation"` (2023-2026، 40 مقاله برتر بر اساس استناد)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### مجوزها و شرایط استفاده
- **OpenAlex**: https://help.openalex.org/ (فراداده CC0؛ متن کامل پیوندداده‌شده هر مقاله تابع مجوز ناشر یا نویسنده است).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (حداقل تاخیر مودبانه 3 ثانیه؛ مجوز هر پیش‌چاپ را به‌صورت جداگانه بررسی کنید).

## 4. ماتریس زبان‌های 30 گانه (`i18n/locales.json`)

| # | کد | نام انگلیسی | نام بومی | خط | جهت | جایگزین |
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
