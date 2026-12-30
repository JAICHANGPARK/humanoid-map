# 00. 執行摘要與系統架構

> 快照日期（`as_of_date`）：`2026-12-30` | 涵蓋範圍：全球研究數據、30 種語言 i18n、互動式 3D 地球儀與文明六角格地圖

## 1. 願景

**Global Humanoid Map** 將全球人形機器人（humanoid robotics）生態系整合至單一互動式世界圖譜中，並支援 **30 種語言**（包含阿拉伯文、希伯來文與波斯文等 RTL 右至左書寫語言）。每個國家、城市聚落、大學、機器人 OEM、供應商與開源儲存庫皆相互串聯以下六大證據軌道：

1. **研究與論文**：將 OpenAlex 與 arXiv 出版文獻連結至 600 個具地理定位的研究機構（ROR + WGS84）。
2. **開源技術堆疊**：硬體、模擬與強化學習（simulation/RL）、全身控制（WBC）、VLA 模型、資料集與遙操作（teleoperation）儲存庫。
3. **市場規模與機器人目錄**：機構市場預測（Goldman Sachs、Morgan Stanley、TrendForce）、BOM 拆解分析，以及 145 個追蹤中的平台。
4. **資本流動**：涵蓋 101 筆融資輪次、併購（M&A）交易、IPO 與國家引導基金，總計追蹤金額達 $33.5B。
5. **政策與標準**：各國國家戰略以及全球安全標準，包含 `ISO 10218:2025` 與 `ISO 25785-1`。
6. **媒體與即時新聞**：來自 195 家出版機構的 564 篇多語言新聞報導，以及 107 個頻道、Podcast 與研討會資源。

![VLA 與操作研究推動 2010 至 2026 年論文發表量激增 23 倍](visuals/02_research_surge_small_multiples.png)
*資料來源：OpenAlex API 收錄文獻（2010 至 2026 年），彙整於 `data/trends.json`。*

![隨著中美兩國分庭抗禮，年度人形機器人融資金額從 2023 年至 2025 年躍升 32 倍](visuals/04_global_capital_and_leadership.png)
*資料來源：Global Humanoid Atlas 投資追蹤器（`data/investments.json`）與 OpenAlex/Atlas 國家指標（`data/countries.json`）。*

## 2. 資料架構

- 位於 `data/*.json` 的標準 JSON 資料集作為單一事實來源（single source of truth）。
- 位於 `data/geo/*.geojson` 的 RFC 7946 GeoJSON 圖層嚴格以 `[lng, lat]` 格式編碼座標。
- 在每次 GitHub Pages 建置前，`scripts/validate_data.py` 會在 CI 中強制執行座標合理性、參照完整性以及 30 種語系鍵值完整性的驗證。
- `scripts/sync_web_assets.py` 會將 `data/`、`i18n/`、`docs/` 與 `docs/visuals/*.png` 打包至 `web/public/content/`。

## 3. 雙地圖體驗與 30 種語言 i18n

- **Atlas 3D 地球儀（MapLibre GL JS v5）**：具備 Google Trends 風格的區域著色圖（choropleth shading）、128 個活躍城市聚落、豐富的懸停資訊卡、大氣邊緣光暈效果與機器人實景照片。
- **Civilization 4X 六角格地圖（HTML5 Canvas）**：靈感源自 `karpathy.ai/usaciv`，將真實的研究、硬體、融資與開源指標映射至生態系地形、領土邊界、貿易走廊、功能區與奇觀建築。
- **30 種語言在地化**：完整 UI 字典檔位於 `i18n/ui-messages-30lang.json`，透過 `Intl.DisplayNames` 提供在地化國家名稱，並支援多語言研究版本（`ko`、`en`、`ja`、`zh-Hans`）。
