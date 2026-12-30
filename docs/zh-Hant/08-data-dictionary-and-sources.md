# 08. 資料字典、資料採集查詢與 30 種語言區域設定矩陣

> 基準日期（`as_of_date`）：`2026-12-30` | 正式 JSON Schema：`../data/schema/data-schema.json`

## 1. 座標系統與資料慣例

- **標準 JSON（`data/*.json`）**：明確的數值欄位 `lat`（`-90..90`）與 `lng`（`-180..180`），採用 WGS84 大地基準
- **GeoJSON（`data/geo/*.geojson`）**：嚴格遵循 RFC 7946 順序：`geometry.coordinates` 永遠為 **`[lng, lat]`**
- **國家代碼**：大寫 ISO 3166-1 alpha-2，涵蓋 `countries.json` 中的 **92 個國家**（0 個參照完整性警告）
- **引用來源與預估值**：每筆市場、投資與政策記錄皆包含 `source_url` 或 `sources[]`，並明確標註附帶條件的目標與預估價格

## 2. 資料集合欄位字典

| 檔案 | 主要 / 必填欄位 | 說明 |
| :--- | :--- | :--- |
| `countries.json` | `country_code`、`iso3`、`name_en`、`native_name`、`region`、`lat`、`lng`、`market_tier`、`policy_maturity`、`humanoid_works_2020_2026`、`vla_works_2020_2026`、`locomotion_works_2020_2026`、`manipulation_works_2020_2026`、`robotics_works_2020_2026`、`mapped_institutions_count`、`tracked_robots_count`、`tracked_supply_chain_count`、`tracked_funding_usd_m` | 由 `build_research_datasets.py` 根據嚴格的 5 軌道 OpenAlex 計數與其他資料集合自動彙總（92 個國家） |
| `institutions.json` | `openalex_id`、`ror`、`name`、`country_code`、`city`、`lat`、`lng`、`type`、`humanoid_works_2020_2026`、`vla_works_2020_2026`、`locomotion_works_2020_2026`、`manipulation_works_2020_2026`、`robotics_works_2020_2026`、`total_works_count`、`total_cited_by_count`、`notable_labs`、`notable_researchers`、`homepage_url` | 透過 OpenAlex `institutions` API 批次查詢取得（600 所機構） |
| `papers.json` | `id`、`title`、`year`、`published_date`、`citations`、`url`、`doi`、`arxiv_id`、`category`、`venue`、`authors`、`institution_ids`、`country_codes`、`source` | `source`：`curated_landmark`（31）/ `openalex`（982）/ `arxiv`（1,946），共計 2,959 篇文獻 |
| `trends.json` | `as_of_date`、`source`、`methodology`、`totals`、`yearly[]` | 2010-2026 年跨 5 大軌道（humanoid、vla、locomotion、manipulation、robotics）的嚴格年度 OpenAlex 計數與查詢中繼資料 |
| `robots.json` | `id`、`name`、`company`、`country_code`、`city`、`lat`、`lng`、`form_factor`、`dof`、`height_cm`、`weight_kg`、`payload_kg`、`estimated_price_usd`、`commercialization_stage`、`release_year`、`actuator_type`、`official_url` | 145 個平台（`commercial`、`pilot`、`rd`、`historical`），附帶 47 張已驗證產品照片 |
| `supply_chain.json` | `id`、`company`、`country_code`、`city`、`lat`、`lng`、`category`、`tier`、`flagship_products[]`、`used_by[]`、`official_url`、`notes` | 91 家全球致動器、半導體與感測器供應商 |
| `opensource.json` | `id`、`name`、`repo_url`、`category`、`license`、`org`、`country_code`、`city`、`lat`、`lng`、`language`、`platforms`、`summary`、`stars`、`forks`、`pushed_at`、`topics[]` | 286 個經 GitHub GraphQL 驗證的儲存庫（`scripts/harvest_github_repos.py`） |
| `investments.json` | `id`、`entity`、`country_code`、`city`、`lat`、`lng`、`round_type`、`amount_usd_m`、`valuation_usd_m`、`date`、`lead_investors`、`source_url` | 101 筆交易；未公開金額（例如 IPO 申報案件）維持為 `null` |
| `policies.json` | `id`、`title`、`country_code`、`lat`、`lng`、`policy_type`、`year`、`status`、`summary`、`source_url` | 62 筆條目，涵蓋 `national_strategy`、`safety_ethics_regulation`、`international_standard`、`trade_export_control`、`public_private_consortium`、`national_rd_network`、`industrial_policy` |
| `news.json` | `id`、`title`、`url`、`source_name`、`source_domain`、`published_at`、`language`、`category`、`country_code`、`summary`、`feed_type`、`image_url` | 564 篇新聞報導、195 家出版機構、256 張已驗證文章/機器人圖片（`scripts/harvest_news.py`、`scripts/fetch_news_images.py`） |
| `media_channels.json` | `id`、`name`、`platform`、`category`、`country_code`、`language`、`url`、`notes`（研討會另含 `city`、`lat`、`lng`） | 107 個 YouTube 頻道、實驗室入口網站、期刊、Podcast、電子報、社群與研討會 |
| `glossary.json` | `id`、`i18n_key`、`term_en`、`term_ko`、`category`、`is_standard_iso`、`iso_ref`、`regional_note`、`definition_en`、`definition_ko`、`related_terms` | 82 個術語，區分 ISO 標準術語與區域/技術譜系用語（`cheetaroid`） |

## 3. OpenAlex、arXiv 與 GitHub 資料採集管線

可重現執行腳本：
- `scripts/refresh_papers.py`（OpenAlex 年度趨勢、國家/機構計數、16 個主題頁面、500+ 所機構，以及 12 組 arXiv `cs.RO` 查詢）
- `scripts/harvest_github_repos.py`（16 組 GitHub Search API 查詢 + GraphQL 批次補充星標數、Fork 數與地理位置）
- `scripts/expand_curated_datasets.py`（針對國家、機器人、供應鏈、投資、政策、媒體與詞彙表的冪等擴充腳本）
- `scripts/build_research_datasets.py`（重新產生所有 JSON 與 GeoJSON 圖層）

### OpenAlex 主題 ID
- `T10879`：機器人移動控制（Robotic Locomotion and Control）
- `T10653`：機器人操作與學習（Robot Manipulation and Learning）
- `T10709`：社交機器人互動與人機互動（Social Robot Interaction and HRI）

### 核心 API 查詢（嚴格 5 軌道分離）
- 依國家、機構與年份進行全計數彙總（排除僅順帶提及的文獻）：
  - **Humanoid（嚴格）**：`title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA（嚴格）**：`title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**：`topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**：`topics.id:T10653,publication_year:2020-2026`
  - **General Robotics（基準對照）**：`title_and_abstract.search:robotics,publication_year:2020-2026`
- 高引用論文查詢：
  - `"humanoid robot"`（2021-2026 年，依引用數排序前 50 篇）
  - `"bipedal locomotion reinforcement learning humanoid"`（2022-2026 年，依引用數排序前 50 篇）
  - `"vision language action robot manipulation"`（2023-2026 年，依引用數排序前 40 篇）
- arXiv `cs.RO`：
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### 授權與使用條款
- **OpenAlex**：https://help.openalex.org/ （CC0 中繼資料；各別連結的全文受原出版商或作者授權條款規範）。
- **arXiv API**：https://info.arxiv.org/help/api/index.html （最低 3 秒禮貌性請求間隔；請依個別預印本確認授權條款）。

## 4. 30 種語言區域設定矩陣（`i18n/locales.json`）

| # | 代碼 | 英文名稱 | 原生名稱 | 文字系統 | 方向 | 備援語系 |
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
