# Global Humanoid Map：研究索引（`docs/`）

> 線上 Web 應用程式：**https://jaichangpark.github.io/humanoid-map/**  
> 儲存庫：**https://github.com/JAICHANGPARK/humanoid-map**  
> 快照日期（`as_of_date`）：`2026-12-30`

本索引涵蓋驅動 Global Humanoid Atlas 的所有深度研究報告、資料字典與視覺化圖表。

## 1. 研究報告

| # | 文件 | 重點內容 |
| :---: | :--- | :--- |
| 00 | [00-executive-summary-and-architecture.md](./00-executive-summary-and-architecture.md) | 願景、多圖層 GeoJSON 架構、30 種語言 i18n 策略 |
| 01 | [01-research-landscape-and-papers.md](./01-research-landscape-and-papers.md) | OpenAlex/arXiv 國家與機構排名、頂尖實驗室、引用統計 |
| 02 | [02-opensource-and-repositories.md](./02-opensource-and-repositories.md) | 開源硬體、模擬/RL、WBC、VLA、資料集、遙操作（teleoperation） |
| 03 | [03-global-market-size-and-robots.md](./03-global-market-size-and-robots.md) | 市場預測、BOM 成本曲線、區域機器人目錄 |
| 04 | [04-global-investment-and-funding.md](./04-global-investment-and-funding.md) | 巨額融資輪、M&A、IPO、國家基金、跨境資本 |
| 05 | [05-global-policies-and-regulations.md](./05-global-policies-and-regulations.md) | 國家戰略與 ISO 10218:2025 / ISO 25785-1 標準 |
| 06 | [06-social-youtube-and-media-hub.md](./06-social-youtube-and-media-hub.md) | OEM/實驗室 YouTube 頻道、Podcast、電子報、研討會 |
| 07 | [07-robotics-taxonomy-and-glossary.md](./07-robotics-taxonomy-and-glossary.md) | 分類體系（humanoid、android、cheetaroid）與 30 語言詞彙表 |
| 08 | [08-data-dictionary-and-sources.md](./08-data-dictionary-and-sources.md) | JSON/GeoJSON 結構描述、OpenAlex/arXiv 查詢、授權條款 |
| 09 | [09-china-humanoid-deep-dive.md](./09-china-humanoid-deep-dive.md) | 中國生態系深度剖析：4 大聚落、前 15 大學、49 款機器人、29 家 BOM 企業 |

## 2. 已驗證資料集摘要（`data/`、`i18n/`）

| 圖層 | 數量 | 來源檔案 |
| :--- | ---: | :--- |
| 國家（總體指標） | 92 | `data/countries.json`、`data/geo/countries.geojson` |
| 人形與四足機器人平台 | 145 | `data/robots.json`、`data/geo/robots_and_companies.geojson` |
| 硬體供應鏈企業 | 91 | `data/supply_chain.json`、`data/geo/supply_chain.geojson` |
| 大學與研究實驗室（ROR + WGS84） | 600 | `data/institutions.json`、`data/geo/institutions.geojson` |
| 研究論文（OpenAlex + arXiv） | 2,959 | `data/papers.json` |
| 年度論文發表趨勢（2010 至 2026 年） | 17 | `data/trends.json` |
| 開源儲存庫 | 286 | `data/opensource.json` |
| 投資、併購（M&A）、IPO 與國家基金 | 101 | `data/investments.json` |
| 政策與 ISO 標準 | 62 | `data/policies.json` |
| 全球新聞報導（en/ko/ja/de） | 564 | `data/news.json` |
| 社群、YouTube 與研討會樞紐 | 107 | `data/media_channels.json` |
| 機器人學詞彙表術語 | 82 | `data/glossary.json` |
| 支援的 UI 語系（含 3 種 RTL） | 30 | `i18n/locales.json`、`i18n/ui-messages-30lang.json` |
| 合併後的 GeoJSON 點圖徵 | 1,377 | `data/geo/global_all_layers.geojson` |

已驗證的結構化資料總筆數：**5,106**（執行 `python3 scripts/validate_data.py`，0 個錯誤）。
