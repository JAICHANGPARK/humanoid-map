# Global Humanoid Map: Mục lục Nghiên cứu (`docs/`)

> Ứng dụng web trực tiếp: **https://jaichangpark.github.io/humanoid-map/**  
> Kho lưu trữ: **https://github.com/JAICHANGPARK/humanoid-map**  
> Ngày chụp dữ liệu (`as_of_date`): `2026-12-30`

Mục lục này bao gồm toàn bộ các báo cáo nghiên cứu chuyên sâu, từ điển dữ liệu và sơ đồ trực quan làm nền tảng cho Global Humanoid Atlas.

## 1. Các báo cáo nghiên cứu

| # | Tài liệu | Trọng tâm |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | Tầm nhìn, kiến trúc GeoJSON đa lớp, chiến lược i18n 30 ngôn ngữ |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | Bảng xếp hạng quốc gia và tổ chức trên OpenAlex/arXiv, các phòng thí nghiệm hàng đầu, trích dẫn |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | Phần cứng mở, mô phỏng/RL, WBC, VLA, bộ dữ liệu, điều khiển từ xa (teleoperation) |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | Dự báo thị trường, đường cong chi phí BOM, danh mục robot theo khu vực |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | Các vòng gọi vốn lớn, M&A, IPO, quỹ nhà nước, dòng vốn xuyên biên giới |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | Chiến lược quốc gia và các tiêu chuẩn ISO 10218:2025 / ISO 25785-1 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | Các kênh YouTube của OEM/phòng thí nghiệm, podcast, bản tin, hội nghị |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | Hệ thống phân loại (humanoid, android, cheetaroid) và bảng thuật ngữ 30 ngôn ngữ |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | Lược đồ JSON/GeoJSON, truy vấn OpenAlex/arXiv, giấy phép |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | Phân tích chuyên sâu hệ sinh thái Trung Quốc: 4 cụm công nghiệp, top 15 trường đại học, 49 robot, 29 doanh nghiệp BOM |

## 2. Tóm tắt bộ dữ liệu đã xác thực (`data/`, `i18n/`)

| Lớp dữ liệu | Số lượng | Tệp nguồn |
| :--- | ---: | :--- |
| Quốc gia (chỉ số vĩ mô) | 92 | `data/countries.json`, `data/geo/countries.geojson` |
| Nền tảng robot hình người & bốn chân | 145 | `data/robots.json`, `data/geo/robots_and_companies.geojson` |
| Doanh nghiệp chuỗi cung ứng phần cứng | 91 | `data/supply_chain.json`, `data/geo/supply_chain.geojson` |
| Trường đại học & phòng thí nghiệm (ROR + WGS84) | 600 | `data/institutions.json`, `data/geo/institutions.geojson` |
| Bài báo nghiên cứu (OpenAlex + arXiv) | 2,959 | `data/papers.json` |
| Xu hướng công bố theo năm (2010 đến 2026) | 17 | `data/trends.json` |
| Kho mã nguồn mở | 286 | `data/opensource.json` |
| Đầu tư, M&A, IPO, quỹ nhà nước | 101 | `data/investments.json` |
| Chính sách & tiêu chuẩn ISO | 62 | `data/policies.json` |
| Bài báo tin tức toàn cầu (en/ko/ja/de) | 564 | `data/news.json` |
| Kênh mạng xã hội, YouTube & hội nghị | 107 | `data/media_channels.json` |
| Thuật ngữ robot học | 82 | `data/glossary.json` |
| Ngôn ngữ giao diện được hỗ trợ (bao gồm 3 ngôn ngữ RTL) | 30 | `i18n/locales.json`, `i18n/ui-messages-30lang.json` |
| Đối tượng điểm GeoJSON tổng hợp | 1,377 | `data/geo/global_all_layers.geojson` |

Tổng số bản ghi có cấu trúc đã xác thực: **5,106** (`python3 scripts/validate_data.py`, 0 lỗi).
