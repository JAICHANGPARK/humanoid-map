# 08. Từ điển Dữ liệu, Truy vấn Thu thập và Ma trận 30 Ngôn ngữ

> Ngày chụp dữ liệu (`as_of_date`): `2026-12-30` | Lược đồ JSON chính thức: `../data/schema/data-schema.json`

## 1. Hệ tọa độ & Quy ước Dữ liệu

- **JSON chuẩn (`data/*.json`)**: Các trường số tường minh `lat` (`-90..90`) và `lng` (`-180..180`), hệ quy chiếu WGS84
- **GeoJSON (`data/geo/*.geojson`)**: Thứ tự chuẩn RFC 7946 nghiêm ngặt: `geometry.coordinates` luôn là **`[lng, lat]`**
- **Mã quốc gia**: Mã ISO 3166-1 alpha-2 viết hoa bao phủ **92 quốc gia** trong `countries.json` (0 cảnh báo toàn vẹn tham chiếu)
- **Trích dẫn và ước tính**: Mọi bản ghi thị trường, đầu tư và chính sách đều bao gồm `source_url` hoặc `sources[]`, với các mục tiêu có điều kiện và giá ước tính được gắn nhãn rõ ràng

## 2. Từ điển Trường Dữ liệu Bộ sưu tập

| Tệp | Khóa / Trường Bắt buộc | Ghi chú |
| :--- | :--- | :--- |
| `countries.json` | `country_code`, `iso3`, `name_en`, `native_name`, `region`, `lat`, `lng`, `market_tier`, `policy_maturity`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `mapped_institutions_count`, `tracked_robots_count`, `tracked_supply_chain_count`, `tracked_funding_usd_m` | Được tổng hợp tự động bởi `build_research_datasets.py` từ số liệu OpenAlex nghiêm ngặt theo 5 tuyến và các bộ sưu tập khác (92 quốc gia) |
| `institutions.json` | `openalex_id`, `ror`, `name`, `country_code`, `city`, `lat`, `lng`, `type`, `humanoid_works_2020_2026`, `vla_works_2020_2026`, `locomotion_works_2020_2026`, `manipulation_works_2020_2026`, `robotics_works_2020_2026`, `total_works_count`, `total_cited_by_count`, `notable_labs`, `notable_researchers`, `homepage_url` | Tra cứu hàng loạt từ API `institutions` của OpenAlex (600 tổ chức) |
| `papers.json` | `id`, `title`, `year`, `published_date`, `citations`, `url`, `doi`, `arxiv_id`, `category`, `venue`, `authors`, `institution_ids`, `country_codes`, `source` | `source`: `curated_landmark` (31) / `openalex` (982) / `arxiv` (1,946): tổng cộng 2,959 công trình |
| `trends.json` | `as_of_date`, `source`, `methodology`, `totals`, `yearly[]` | Số liệu OpenAlex hàng năm nghiêm ngặt giai đoạn 2010-2026 trên 5 tuyến (humanoid, vla, locomotion, manipulation, robotics) cùng siêu dữ liệu truy vấn |
| `robots.json` | `id`, `name`, `company`, `country_code`, `city`, `lat`, `lng`, `form_factor`, `dof`, `height_cm`, `weight_kg`, `payload_kg`, `estimated_price_usd`, `commercialization_stage`, `release_year`, `actuator_type`, `official_url` | 145 nền tảng (`commercial`, `pilot`, `rd`, `historical`), 47 ảnh sản phẩm đã xác thực |
| `supply_chain.json` | `id`, `company`, `country_code`, `city`, `lat`, `lng`, `category`, `tier`, `flagship_products[]`, `used_by[]`, `official_url`, `notes` | 91 nhà cung cấp cơ cấu chấp hành, bán dẫn và cảm biến toàn cầu |
| `opensource.json` | `id`, `name`, `repo_url`, `category`, `license`, `org`, `country_code`, `city`, `lat`, `lng`, `language`, `platforms`, `summary`, `stars`, `forks`, `pushed_at`, `topics[]` | 286 kho lưu trữ đã xác thực qua GitHub GraphQL (`scripts/harvest_github_repos.py`) |
| `investments.json` | `id`, `entity`, `country_code`, `city`, `lat`, `lng`, `round_type`, `amount_usd_m`, `valuation_usd_m`, `date`, `lead_investors`, `source_url` | 101 thương vụ; các khoản tiền không được tiết lộ (ví dụ: hồ sơ IPO) giữ nguyên `null` |
| `policies.json` | `id`, `title`, `country_code`, `lat`, `lng`, `policy_type`, `year`, `status`, `summary`, `source_url` | 62 mục thuộc các nhóm `national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`, `national_rd_network`, `industrial_policy` |
| `news.json` | `id`, `title`, `url`, `source_name`, `source_domain`, `published_at`, `language`, `category`, `country_code`, `summary`, `feed_type`, `image_url` | 564 bài báo, 195 nhà xuất bản, 256 hình ảnh bài báo/robot đã xác thực (`scripts/harvest_news.py`, `scripts/fetch_news_images.py`) |
| `media_channels.json` | `id`, `name`, `platform`, `category`, `country_code`, `language`, `url`, `notes` (+ `city`, `lat`, `lng` cho hội nghị) | 107 kênh YouTube, cổng thông tin phòng thí nghiệm, tạp chí, podcast, bản tin, cộng đồng và hội nghị |
| `glossary.json` | `id`, `i18n_key`, `term_en`, `term_ko`, `category`, `is_standard_iso`, `iso_ref`, `regional_note`, `definition_en`, `definition_ko`, `related_terms` | 82 thuật ngữ phân tách các tiêu chuẩn ISO với các thuật ngữ khu vực/dòng dõi (`cheetaroid`) |

## 3. Quy trình Thu thập Dữ liệu OpenAlex, arXiv & GitHub

Các kịch bản có thể tái lập:
- `scripts/refresh_papers.py` (xu hướng hàng năm trên OpenAlex, số liệu quốc gia/tổ chức, 16 trang chủ đề, 500+ tổ chức, cộng 12 truy vấn arXiv `cs.RO`)
- `scripts/harvest_github_repos.py` (16 truy vấn GitHub Search API + làm giàu dữ liệu hàng loạt qua GraphQL cho số sao, lượt fork và vị trí)
- `scripts/expand_curated_datasets.py` (mở rộng bất biến cho quốc gia, robot, chuỗi cung ứng, đầu tư, chính sách, truyền thông và bảng thuật ngữ)
- `scripts/build_research_datasets.py` (tái tạo toàn bộ các lớp JSON và GeoJSON)

### Mã Chủ đề OpenAlex
- `T10879`: Di chuyển và Điều khiển Robot (Robotic Locomotion and Control)
- `T10653`: Thao tác và Học máy cho Robot (Robot Manipulation and Learning)
- `T10709`: Tương tác Robot Xã hội và HRI (Social Robot Interaction and HRI)

### Các Truy vấn API Trọng tâm (Phân tách Nghiêm ngặt 5 Tuyến)
- Tổng hợp đếm đầy đủ theo quốc gia, tổ chức và năm (loại trừ các lần nhắc thoáng qua):
  - **Humanoid (Nghiêm ngặt)**: `title_and_abstract.search:"humanoid robot",publication_year:2020-2026`
  - **VLA (Nghiêm ngặt)**: `title_and_abstract.search:"vision-language-action",publication_year:2020-2026`
  - **Locomotion**: `topics.id:T10879,publication_year:2020-2026`
  - **Manipulation**: `topics.id:T10653,publication_year:2020-2026`
  - **General Robotics (Mức chuẩn)**: `title_and_abstract.search:robotics,publication_year:2020-2026`
- Các truy vấn bài báo được trích dẫn nhiều nhất:
  - `"humanoid robot"` (2021-2026, top 50 theo lượt trích dẫn)
  - `"bipedal locomotion reinforcement learning humanoid"` (2022-2026, top 50 theo lượt trích dẫn)
  - `"vision language action robot manipulation"` (2023-2026, top 40 theo lượt trích dẫn)
- arXiv `cs.RO`:
  - `cat:cs.RO AND (ti:humanoid OR ti:bipedal)`
  - `cat:cs.RO AND (ti:"whole-body" OR ti:"vision-language-action" OR ti:dexterous)`

### Giấy phép & Điều khoản
- **OpenAlex**: https://help.openalex.org/ (siêu dữ liệu CC0; các bản toàn văn được liên kết riêng lẻ tuân theo giấy phép của nhà xuất bản/tác giả).
- **arXiv API**: https://info.arxiv.org/help/api/index.html (độ trễ lịch sự tối thiểu 3 giây; xác minh giấy phép cho từng bản tiền ấn).

## 4. Ma trận 30 Ngôn ngữ (`i18n/locales.json`)

| # | Mã | Tên tiếng Anh | Tên bản địa | Hệ chữ | Hướng | Ngôn ngữ dự phòng |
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
