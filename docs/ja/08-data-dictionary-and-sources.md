# 08. データディクショナリ、収集クエリ、および30言語ロケールマトリックス

> 基準日 (`as_of_date`): `2026-12-30` | 正式な JSON Schema: `../data/schema/data-schema.json`

## 1. 座標系およびデータ規約

- **標準 JSON (`data/*.json`)**: 明示的な数値フィールド `lat` (`-90..90`) および `lng` (`-180..180`)、WGS84 測地系
- **GeoJSON (`data/geo/*.geojson`)**: 厳格な RFC 7946 順序に従い、`geometry.coordinates` は常に **`[lng, lat]`**
- **国コード**: `countries.json` 内の **92か国** を網羅する大文字の ISO 3166-1 alpha-2（参照整合性エラー 0 件）
- **出典と推定値**: すべての市場、投資、および政策レコードには `source_url` または `sources[]` が含まれており、条件付き目標値および推定価格には明示的なラベルが付与されています

## 2. コレクション別フィールドディクショナリ

| ファイル | キー / 必須フィールド | 備考 |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | 厳格な 5 トラックの OpenAlex 論文数および他コレクションから `build_research_datasets.py` により自動集計（92か国） |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | OpenAlex `institutions` API からのバッチ取得（600機関） |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): 合計 2,959 件 |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | 5 トラック（humanoid、vla、locomotion、manipulation、robotics）の 2010-2026 年の厳格な年次 OpenAlex 論文数およびクエリメタデータ |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 プラットフォーム（`commercial`、`pilot`、`rd`、`historical`）、検証済み製品写真 47 点 |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 世界 91 社のアクチュエータ、半導体、センサーサプライヤー |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | GitHub GraphQL で検証済みの 286 リポジトリ（`scripts/harvest_github_repos.py`） |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 件のディール。非公開金額（IPO 申請など）は `null` のまま保持 |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | `national_strategy`、`safety_ethics_regulation`、`international_standard`、`trade_export_control`、`public_private_consortium`、`national_rd_network`、`industrial_policy` にわたる 62 件 |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 件の記事、195 媒体、検証済み記事・ロボット画像 256 点（`scripts/harvest_news.py`、`scripts/fetch_news_images.py`） |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes`（カンファレンスには + `city`, `lat`, `lng`） | 107 件の YouTube チャンネル、研究室ポータル、学術誌、ポッドキャスト、ニュースレター、コミュニティ、カンファレンス |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | ISO 標準規格と地域・系譜用語（`cheetaroid`）を分離した 82 用語 |

## 3. OpenAlex、arXiv、および GitHub 収集パイプライン

再現可能なスクリプト:
- `scripts/refresh_papers.py`（OpenAlex 年次トレンド、国・機関別件数、16 トピックページ、500 機関以上、および 12 件の arXiv `cs.RO` クエリ）
- `scripts/harvest_github_repos.py`（16 件の GitHub Search API クエリ + スター数、フォーク数、所在地を補完する GraphQL バッチ処理）
- `scripts/expand_curated_datasets.py`（国、ロボット、サプライチェーン、投資、政策、メディア、および用語集のべき等な拡張処理）
- `scripts/build_research_datasets.py`（すべての JSON および GeoJSON レイヤーを再生成）

### OpenAlex トピック ID
- `T10879`: ロボットのロコモーションと制御 (Robotic Locomotion and Control)
- `T10653`: ロボットのマニピュレーションと学習 (Robot Manipulation and Learning)
- `T10709`: ソーシャルロボットインタラクションと HRI (Social Robot Interaction and HRI)

### 主要 API クエリ（厳格な 5 トラック分離）
- 国別、機関別、および年別のフルカウント集計（単なる言及のみの論文を除外）:
  - **Humanoid（厳格）**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA（厳格）**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **汎用ロボティクス（ベンチマーク）**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- 高被引用論文クエリ:
  - `"humanoid robot"`（2021-2026、被引用数上位 50 件）
  - `"bipedal locomotion reinforcement learning humanoid"`（2022-2026、被引用数上位 50 件）
  - `"vision language action robot manipulation"`（2023-2026、被引用数上位 40 件）
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### ライセンスおよび利用規約
- **OpenAlex**: https://help.openalex.org/（CC0 メタデータ。リンク先の各全文ファイルには出版社・著者のライセンスが適用されます）。
- **arXiv API**: https://info.arxiv.org/help/api/index.html（最小 3 秒のポライトネス遅延を遵守し、各プレプリントのライセンスを確認してください）。

## 4. 30言語ロケールマトリックス (`i18n/locales.json`)

| # | コード | 英語名 | 現地語名 | 文字体系 | 書字方向 | フォールバック |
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
