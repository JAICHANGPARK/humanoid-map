# 08. 数据字典、采集查询与 30 语言区域矩阵

> 截至日期 (`as_of_date`)：`2026-12-30` | 正式 JSON Schema：`../data/schema/data-schema.json`

## 1. 坐标系与数据规范

- **标准 JSON (`data/*.json`)**：显式数值字段 `lat` (`-90..90`) 与 `lng` (`-180..180`)，采用 WGS84 基准面
- **GeoJSON (`data/geo/*.geojson`)**：严格遵循 RFC 7946 顺序：`geometry.coordinates` 始终为 **`[lng, lat]`**
- **国家/地区代码**：大写 ISO 3166-1 alpha-2 代码，覆盖 `countries.json` 中的 **92 个国家/地区**（0 条引用完整性警告）
- **引用与估算**：每条市场、投资和政策记录均包含 `source_url` 或 `sources[]`，且对条件目标及估算价格进行显式标注

## 2. 数据集字段字典

| 文件 | 主键 / 必填字段 | 说明 |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | 由 `build_research_datasets.py` 根据严格的 5 轨道 OpenAlex 计数及其他数据集自动聚合生成（92 个国家/地区） |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | 通过 OpenAlex `institutions` API 批量查询获得（600 所机构） |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`：`curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946)：总计 2,959 篇文献 |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 2010-2026 年 5 个轨道（humanoid、vla、locomotion、manipulation、robotics）的严格年度 OpenAlex 计数及查询元数据 |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 个平台（`commercial`、`pilot`、`rd`、`historical`），含 47 张经核验的产品图片 |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 家全球执行器、半导体与传感器供应商 |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 个经 GitHub GraphQL 核验的仓库（`scripts/harvest_github_repos.py`） |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 笔交易；未披露金额（例如部分 IPO 申报文件）保留为 `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 个条目，涵盖 `national_strategy`、`safety_ethics_regulation`、`international_standard`、`trade_export_control`、`public_private_consortium`、`national_rd_network`、`industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 篇文章、195 家媒体机构、256 张经核验的文章/机器人配图（`scripts/harvest_news.py`、`scripts/fetch_news_images.py`） |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes`（会议额外包含 `city`、`lat`、`lng`） | 107 个 YouTube 频道、实验室门户、期刊、播客、简报、开发者社区与会议 |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 个术语，区分 ISO 标准与区域/谱系术语（`cheetaroid`） |

## 3. OpenAlex、arXiv 与 GitHub 采集管线

可复现脚本：
- `scripts/refresh_papers.py`（OpenAlex 年度趋势、国家/机构计数、16 个主题分页、500+ 所机构，以及 12 个 arXiv `cs.RO` 查询）
- `scripts/harvest_github_repos.py`（16 个 GitHub Search API 查询 + GraphQL 批量补全星标数、Fork 数与地理位置）
- `scripts/expand_curated_datasets.py`（面向国家、机器人、供应链、投资、政策、媒体与术语表的幂等扩展）
- `scripts/build_research_datasets.py`（重新生成全部 JSON 与 GeoJSON 图层）

### OpenAlex 主题 ID
- `T10879`：机器人运动与控制（Robotic Locomotion and Control）
- `T10653`：机器人操作与学习（Robot Manipulation and Learning）
- `T10709`：社交机器人交互与人机交互（Social Robot Interaction and HRI）

### 核心 API 查询（严格 5 轨道分离）
- 按国家、机构和年份进行全量计数聚合（排除顺带提及的文献）：
  - **Humanoid (Strict)**：`title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Strict)**：`title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**：`topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**：`topics.id:T10653,publication_year:2020-2026`
  - **General Robotics (Benchmark)**：`title_and_abstract.search:robotics,publication_year:2020-2026`
- 高被引论文查询：
  - `"humanoid robot"`（2021-2026，按引用量排名前 50）
  - `"bipedal locomotion reinforcement learning humanoid"`（2022-2026，按引用量排名前 50）
  - `"vision language action robot manipulation"`（2023-2026，按引用量排名前 40）
- arXiv `cs.RO`：
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### 许可协议与条款
- **OpenAlex**：https://help.openalex.org/ （元数据采用 CC0 协议；各个链接全文受出版商/作者各自许可协议约束）。
- **arXiv API**：https://info.arxiv.org/help/api/index.html （最低 3 秒礼貌请求间隔；请核验各预印本的具体许可协议）。

## 4. 30 语言区域矩阵 (`i18n/locales.json`)

| # | 代码 | 英文名称 | 本地名称 | 文字系统 | 书写方向 | 回退语言 |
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
