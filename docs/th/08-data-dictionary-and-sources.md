# 08. พจนานุกรมข้อมูล, คำสั่งสืบค้นข้อมูล และเมทริกซ์ภาษาท้องถิ่น 30 ภาษา

> วันที่เก็บข้อมูล (`as_of_date`): `2026-12-30` | สคีมา JSON มาตรฐาน: `../data/schema/data-schema.json`

## 1. ระบบพิกัดและข้อกำหนดข้อมูล

- **JSON มาตรฐาน (`data/*.json`)**: ฟิลด์ตัวเลขที่ระบุชัดเจนคือ `lat` (`-90..90`) และ `lng` (`-180..180`), ระบบอ้างอิง WGS84
- **GeoJSON (`data/geo/*.geojson`)**: ลำดับตามมาตรฐาน RFC 7946 อย่างเคร่งครัด: `geometry.coordinates` จะเป็น **`[lng, lat]`** เสมอ
- **รหัสประเทศ**: ตัวพิมพ์ใหญ่ ISO 3166-1 alpha-2 ครอบคลุม **92 ประเทศ** ใน `countries.json` (0 คำเตือนด้านความสมบูรณ์ของการอ้างอิง)
- **การอ้างอิงและค่าประมาณ**: ทุกระเบียนด้านตลาด การลงทุน และนโยบายจะมี `source_url` หรือ `sources[]` กำกับไว้ พร้อมระบุเป้าหมายแบบมีเงื่อนไขและราคาประมาณการอย่างชัดเจน

## 2. พจนานุกรมฟิลด์ของคอลเลกชันข้อมูล

| ไฟล์ | คีย์ / ฟิลด์บังคับ | หมายเหตุ |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | รวบรวมอัตโนมัติโดย `build_research_datasets.py` จากจำนวนผลงาน OpenAlex 5 ด้านอย่างเคร่งครัดและคอลเลกชันอื่น (92 ประเทศ) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | ดึงข้อมูลแบบกลุ่มจาก OpenAlex `institutions` API (600 สถาบัน) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): รวมผลงานทั้งหมด 2,959 ชิ้น |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | จำนวนผลงาน OpenAlex รายปีช่วง 2010-2026 อย่างเคร่งครัดทั้ง 5 ด้าน (humanoid, vla, locomotion, manipulation, robotics) พร้อมเมตาดาตาคำสั่งสืบค้น |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 แพลตฟอร์ม (`commercial`, `pilot`, `rd`, `historical`), ภาพถ่ายผลิตภัณฑ์ที่ตรวจสอบแล้ว 47 ภาพ |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | ซัพพลายเออร์ระดับโลกด้านแอคชูเอเตอร์ เซมิคอนดักเตอร์ และเซนเซอร์ 91 ราย |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | คลังซอฟต์แวร์ 286 แห่งที่ตรวจสอบผ่าน GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 ดีล; มูลค่าที่ไม่ได้เปิดเผย (เช่น เอกสารยื่น IPO) จะคงค่าเป็น `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 รายการครอบคลุม `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 บทความ, 195 สำนักพิมพ์, รูปภาพบทความ/หุ่นยนต์ที่ตรวจสอบแล้ว 256 ภาพ (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` สำหรับงานประชุมวิชาการ) | ช่อง YouTube, พอร์ทัลห้องปฏิบัติการ, วารสาร, พอดแคสต์, จดหมายข่าว, ชุมชน และงานประชุมวิชาการ 107 แห่ง |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 คำศัพท์ที่แยกมาตรฐาน ISO ออกจากคำเรียกเฉพาะภูมิภาค/สายตระกูล (`cheetaroid`) |

## 3. ไปป์ไลน์ดึงข้อมูล OpenAlex, arXiv และ GitHub

สคริปต์ที่รันซ้ำได้ (Reproducible scripts):
- `scripts/refresh_papers.py` (แนวโน้ม OpenAlex รายปี, จำนวนผลงานรายประเทศ/สถาบัน, หน้าหัวข้อ 16 หน้า, สถาบัน 500+ แห่ง พร้อมคำสั่งสืบค้น arXiv `cs.RO` 12 ชุด)
- `scripts/harvest_github_repos.py` (คำสั่งสืบค้น GitHub Search API 16 ชุด + การเสริมข้อมูลแบบกลุ่มผ่าน GraphQL สำหรับจำนวนดาว, fork และพิกัดตำแหน่ง)
- `scripts/expand_curated_datasets.py` (การขยายข้อมูลแบบ idempotent สำหรับประเทศ หุ่นยนต์ ห่วงโซ่อุปทาน การลงทุน นโยบาย สื่อ และอภิธานศัพท์)
- `scripts/build_research_datasets.py` (สร้างชั้นข้อมูล JSON และ GeoJSON ทั้งหมดขึ้นใหม่)

### รหัสหัวข้อ OpenAlex (Topic IDs)
- `T10879`: การเคลื่อนที่และการควบคุมหุ่นยนต์ (Robotic Locomotion and Control)
- `T10653`: การหยิบจับและการเรียนรู้ของหุ่นยนต์ (Robot Manipulation and Learning)
- `T10709`: ปฏิสัมพันธ์ระหว่างมนุษย์กับหุ่นยนต์และหุ่นยนต์เพื่อสังคม (Social Robot Interaction and HRI)

### คำสั่งสืบค้น API หลัก (แยก 5 ด้านอย่างเคร่งครัด)
- การรวบรวมแบบนับเต็ม (Full-counting) ตามประเทศ สถาบัน และปี (ไม่รวมการกล่าวถึงเพียงผิวเผิน):
  - **Humanoid (Strict)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Strict)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **General Robotics (Benchmark)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- คำสั่งสืบค้นบทความที่ถูกอ้างอิงสูงสุด:
  - `"humanoid robot"` (2021-2026, สูงสุด 50 อันดับแรกตามจำนวนการอ้างอิง)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, สูงสุด 50 อันดับแรกตามจำนวนการอ้างอิง)
  - `"vision language action robot manipulation"` (2023-2026, สูงสุด 40 อันดับแรกตามจำนวนการอ้างอิง)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### สัญญาอนุญาตและข้อกำหนด
- **OpenAlex**: https://help.openalex.org/ (เมตาดาตา CC0; เอกสารฉบับเต็มที่ลิงก์ไปอยู่ภายใต้สัญญาอนุญาตของสำนักพิมพ์/ผู้เขียนแต่ละราย)
- **arXiv API**: https://info.arxiv.org/help/api/index.html (หน่วงเวลาขั้นต่ำอย่างสุภาพ 3 วินาที; ตรวจสอบสัญญาอนุญาตของบทความฉบับก่อนตีพิมพ์แต่ละฉบับ)

## 4. เมทริกซ์ภาษาท้องถิ่น 30 ภาษา (`i18n/locales.json`)

| # | รหัส | ชื่อภาษาอังกฤษ | ชื่อภาษาท้องถิ่น | อักษร | ทิศทาง | ภาษาสำรอง |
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
