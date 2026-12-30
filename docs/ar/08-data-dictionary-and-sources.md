# 08. قاموس البيانات، واستعلامات الحصاد، ومصفوفة اللغات الـ 30

> تاريخ اللقطة (`as_of_date`): `2026-12-30` | مخطط JSON الرسمي: `../data/schema/data-schema.json`

## 1. نظام الإحداثيات واتفاقيات البيانات

- **ملفات JSON القياسية (`data/*.json`)**: حقول رقمية صريحة `lat` (`-90..90`) و`lng` (`-180..180`)، حسب المرجع الجيوديسي WGS84
- **ملفات GeoJSON (`data/geo/*.geojson`)**: ترتيب RFC 7946 الصارم: تكون `geometry.coordinates` دائماً **`[lng, lat]`**
- **رموز الدول**: أحرف كبيرة حسب معيار ISO 3166-1 alpha-2 تغطي **92 دولة** في `countries.json` (0 تحذيرات للتكامل المرجعي)
- **الاستشهادات والتقديرات**: يتضمن كل سجل للسوق والاستثمار والسياسات حقل `source_url` أو `sources[]`، مع وسم الأهداف المشروطة والأسعار التقديرية بشكل صريح

## 2. قاموس حقول المجموعات

| الملف | المفاتيح / الحقول المطلوبة | الملاحظات |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | مجمعة تلقائياً بواسطة `build_research_datasets.py` من إحصاءات OpenAlex الصارمة عبر 5 مسارات والمجموعات الأخرى (92 دولة) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | بحث دفعي من واجهة OpenAlex `institutions` API (600 مؤسسة) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): إجمالي 2,959 عملاً بحثياً |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | إحصاءات OpenAlex السنوية الصارمة 2010-2026 عبر 5 مسارات (humanoid، vla، locomotion، manipulation، robotics) بالإضافة إلى بيانات وصفية للاستعلامات |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 منصة (`commercial`، `pilot`، `rd`، `historical`)، و47 صورة منتج موثقة |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 مورداً عالمياً للمشغلات وأشباه الموصلات والمستشعرات |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 مستودعاً موثقاً عبر GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 صفقة؛ تبقى المبالغ غير المعلنة (مثل ملفات الاكتتاب العام IPO) بقيمة `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 إدخالاً عبر `national_strategy`، `safety_ethics_regulation`، `international_standard`، `trade_export_control`، `public_private_consortium`، `national_rd_network`، `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 مقالاً، و195 ناشراً، و256 صورة مقال/روبوت موثقة (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` للمؤتمرات) | 107 قنوات YouTube وبوابات مختبرات ومجلات وبودكاست ونشرات إخبارية ومجتمعات ومؤتمرات |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 مصطلحاً تفصل معايير ISO عن المصطلحات الإقليمية/السلالية (`cheetaroid`) |

## 3. خطوط أنابيب حصاد OpenAlex وarXiv وGitHub

نصوص برمجية قابلة لإعادة الإنتاج:
- `scripts/refresh_papers.py` (اتجاهات OpenAlex السنوية، وإحصاءات الدول/المؤسسات، و16 صفحة موضوعية، و500+ مؤسسة، بالإضافة إلى 12 استعلام arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 استعلام GitHub Search API + إثراء دفعي عبر GraphQL للنجوم والتفريعات والمواقع)
- `scripts/expand_curated_datasets.py` (توسيع متكرر النتيجة للدول والروبوتات وسلاسل التوريد والاستثمارات والسياسات والإعلام والمعجم)
- `scripts/build_research_datasets.py` (إعادة توليد جميع طبقات JSON وGeoJSON)

### معرفات مواضيع OpenAlex
- `T10879`: التنقل الروبوتي والتحكم (Robotic Locomotion and Control)
- `T10653`: المعالجة اليدوية للروبوتات والتعلم (Robot Manipulation and Learning)
- `T10709`: التفاعل الاجتماعي مع الروبوتات وHRI (Social Robot Interaction and HRI)

### استعلامات API الرئيسية (فصل صارم عبر 5 مسارات)
- تجميع بالعد الكامل حسب الدولة والمؤسسة والسنة (باستثناء الإشارات العابرة):
  - **الروبوتات البشرية (صارم)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **نماذج VLA (صارم)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **التنقل والحركة**: `topics.id:T10879,publication_year:2020-2026`
  - **المعالجة اليدوية**: `topics.id:T10653,publication_year:2020-2026`
  - **الروبوتات العامة (معيار مرجعي)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- استعلامات الأوراق الأكثر استشهاداً:
  - `"humanoid robot"` (2021-2026، أعلى 50 ورقة حسب الاستشهادات)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026، أعلى 50 ورقة حسب الاستشهادات)
  - `"vision language action robot manipulation"` (2023-2026، أعلى 40 ورقة حسب الاستشهادات)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### التراخيص والشروط
- **OpenAlex**: https://help.openalex.org/ (بيانات وصفية CC0؛ تحمل النصوص الكاملة المرتبطة بشكل فردي تراخيص الناشر/المؤلف).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (حد أدنى لتأخير الأدب المهني 3 ثوانٍ؛ تحقق من ترخيص كل مسودة بحثية على حدة).

## 4. مصفوفة اللغات الـ 30 (`i18n/locales.json`)

| # | الرمز | الاسم بالإنجليزية | الاسم الأصلي | نظام الكتابة | الاتجاه | اللغة الاحتياطية |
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
