# 09. 中國人形機器人生態系深度剖析

> **快照日期（`as_of_date`）**：`2026-12-30`  
> **主要資料來源**：`data/countries.json`、`data/institutions.json`、`data/robots.json`、`data/supply_chain.json`、`data/investments.json`、`data/opensource.json`、`data/policies.json`（OpenAlex、arXiv、GitHub）

## 1. 執行摘要：研發、BOM 與量產三足鼎立

在本圖譜追蹤的全部 92 個國家中，**中國（`CN`）**與**美國（`US`）**形成了明顯的全球雙雄格局（`Tier 1 Leader`）。中國在**追蹤機器人平台數（49 款）、本土供應鏈企業數（29 家）、已映射研究機構數（107 所），以及人形機器人、移動控制與操作領域的論文發表量**上均居全球首位。美國則在**追蹤融資額（$10.10B 對比 $7.30B）**、**VLA 基礎模型論文數（30,669 篇對比 26,566 篇）**與**開源儲存庫數量（114 個對比 88 個）**方面領先全球。

| 核心指標（2020 至 2026 年） | 中國（CN） | 美國（US） | 南韓（KR） | 日本（JP） | 德國（DE） |
| :--- | ---: | ---: | ---: | ---: | ---: |
| 人形機器人論文數 | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| 移動控制論文數 | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| 靈巧操作論文數 | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| VLA 與具身智慧論文數 | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| 已映射大學與研究實驗室 | **107** | 103 | 13 | 31 | 21 |
| 追蹤機器人平台數 | **49** | 32 | 15 | 14 | 5 |
| 追蹤 OEM 與開發商 | **33** | 26 | 13 | 14 | 5 |
| 核心 BOM 供應鏈企業 | **29** | 13 | 11 | 9 | 9 |
| 開源儲存庫 | 88 | **114** | 5 | 4 | 7 |
| 政策與標準 | **9** | 7 | 5 | 3 | 2 |
| 追蹤融資輪次 | **34** | 29 | 8 | 4 | 4 |
| 追蹤融資金額（百萬美元，USD M） | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. 四大區域聚落集中了中國 49 款平台中的 88%

![四大區域聚落集中了中國 49 款追蹤人形機器人平台中的 88%](visuals/03_china_four_cluster_architecture.png)
*資料來源：Global Humanoid Atlas 儲存庫（`data/robots.json`、`data/institutions.json`、`data/supply_chain.json`、`data/investments.json`），截至 2026-12-30。*

| 聚落 | 平台數 | 角色定位 | 核心支柱與公共基礎設施 | 主要 OEM 與供應商 |
| :--- | ---: | :--- | :--- | :--- |
| **深圳（Shenzhen，Nanshan）** | 15 | 量產製造與 BOM 聚落谷 | $1.4B AI 與機器人基金、深圳具身智慧行動計畫（2025 至 2027 年） | UBTECH、LimX、EngineAI、Leju、Dobot、Pudu、Astribot、Zhaowei、PaXini、Inovance、RoboSense、Livox、Orbbec |
| **北京（Beijing，E-Town 與 Haidian）** | 11 | 標準制定與高校衍生企業 | X-Humanoid（Tiangong）、$1.4B 北京機器人基金、機器人半程馬拉松與世界人形機器人運動會 | Tiangong Ultra、Galbot、RobotEra、Booster、Noetix、Galaxea、Xiaomi、Inspire Robots、D-Robotics |
| **杭州（Hangzhou，Zhejiang）** | 9 | 市場導向的價格顛覆者 | Zhejiang University、浙江人形機器人計畫（2024 年） | Unitree R1/G1/H2/Go2/B2、DEEP Robotics、MirrorMe、BrainCo、Sanhua、Shuanghuan |
| **上海（Shanghai，Zhangjiang）** | 8 | 異質訓練資料與 VLA 模型 | OpenLoong/Qinglong、5,000 m² 異質訓練場（約 ~100 台機器人）、Shanghai AI Lab | AgiBot A2/Lingxi、Fourier GR-1 至 GR-3、Kepler K2、DroidUp、Moons'、Hesai |
| **新興樞紐** | 6 | 電動車跨界整合與減速機 | USTC（Hefei）、HIT（Harbin）、安徽電動車產業計畫 | XPeng IRON、GAC GoMate（Guangzhou）、MagicLab 與 Leaderdrive（Suzhou）、Chery Mornine（Wuhu）、HIT（Harbin） |

## 3. 中國前 15 大學與研究機構（OpenAlex 2020 至 2026 年）

| 排名 | 機構（OpenAlex ID） | 城市 | 人形機器人 | 移動控制 | 靈巧操作 | VLA | 引用數 |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **清華大學（Tsinghua University）**（`I99065089`） | Beijing | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **上海交通大學（Shanghai Jiao Tong University）**（`I183067930`） | Shanghai | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **浙江大學（Zhejiang University）**（`I76130692`） | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **中國科學院（Chinese Academy of Sciences）**（`I19820366`） | Beijing | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **北京大學（Peking University）**（`I20231570`） | Beijing | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **哈爾濱工業大學（Harbin Institute of Technology）**（`I204983213`） | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **中國科學院大學（UCAS）**（`I4210165038`） | Beijing | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **北京航空航天大學（Beihang University）**（`I82880672`） | Beijing | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **復旦大學（Fudan University）**（`I24943067`） | Shanghai | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **北京理工大學（Beijing Institute of Technology）**（`I125839683`） | Beijing | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **中國科學技術大學（USTC）**（`I126520041`） | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **同濟大學（Tongji University）**（`I116953780`） | Shanghai | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **華中科技大學（HUST）**（`I47720641`） | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **香港科技大學（廣州）（HKUST (Guangzhou)）**（`I4405261251`） | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **中國科學院自動化研究所（Institute of Automation (CASIA)）**（`I4210112150`） | Beijing | 264 | 129 | 864 | 869 | 983,676 |

## 4. 平台梯隊與電動車 OEM 跨界佈局（49 款中國平台）

- **開發階段分佈**：`commercial` 23 款、`pilot` 18 款、`rd` 6 款、`historical` 2 款。構型分佈：38 款雙足、7 款輪式、4 款四足。
- **第一梯隊（放量與價格顛覆者）**：**Unitree**（`R1` $5,900+、`G1` $16,000+、`H2` $29,900+）、**AgiBot**（`A2/G1`、`Lingxi X1/X2`）、**UBTECH**（`Walker S1/S2`，HKEX:9880，已部署於 NIO/BYD/Zeekr/Geely/Audi-FAW 工廠）。
- **第二梯隊（具身智慧新創企業）**：**Galbot**（`G1`）、**RobotEra**（`STAR1/L7/Q5`）、**LimX**（`TRON 1`、`CL-2`、`Oli`）、**EngineAI**（`SA01`、`PM01` ~$12k、`SE01/T800`）、**Booster**（`T1/K1`）、**Fourier**（`GR-1/GR-2/GR-3`）、**Kepler**（`K2`）、**Leju**（`Kuavo`）、**Dobot**（`Atom`）、**Noetix**、**MagicLab**、**Astribot**。
- **第三梯隊（電動車 OEM 跨界企業）**：**XPeng IRON**（76 個自由度（DOF），以 $6.3B 估值分拆並融資 $900M）、**GAC GoMate**、**Chery Mornine**、**Xiaomi CyberOne**。
- **第四梯隊（國家級開源參考平台）**：**Tiangong / Tiangong Ultra**（北京 X-Humanoid）、**Qinglong / OpenLoong**（上海，40 kg 負載能力，開源發佈）。

## 5. 垂直整合 BOM 供應鏈與成本驟降（29 家中國供應商）

![致動器與靈巧手佔人形機器人硬體 BOM 成本的 73%](visuals/01_humanoid_bom_cutaway.png)
*資料來源：Global Humanoid Atlas 供應鏈綜合分析（`data/supply_chain.json`，全球 91 家供應商中有 29 家位於中國）。*

中國在每一層 BOM 零組件皆擁有 Tier 1 與 Tier 2 本土龍頭企業：諧波與 RV 減速機（**Leaderdrive**、**Shuanghuan**、**Laifual**）、行星滾柱螺桿與線性致動器（**Sanhua**、**Tuopu**、**Hengli**、**Best Precision**、**Nanjing Craft**、**Wuzhou Xinchun**）、無鐵芯/無框力矩馬達（**Moons'**、**Zhaowei**、**Inovance**、**Kinco**、**MyActuator**、**CubeMars**、**RobStride**）、靈巧手（**Inspire Robots**、**BrainCo**、**Linkerbot**）、觸覺與六維力矩感測器（**PaXini**、**Keli**）、3D 光達與視覺感測（**Hesai**、**RoboSense**、**Livox**、**Orbbec**）、機器人運算晶片（**D-Robotics**、**Black Sesame**），以及電池（**CATL**、**EVE Energy**）。

## 6. 領先的中國開源具身智慧儲存庫（88 個追蹤中）

與實體硬體及實驗室直接串聯的核心儲存庫包含 [`taichi`](https://github.com/taichi-dev/taichi)（28.5k 星標）、[`tianshou`](https://github.com/thu-ml/tianshou)（11.1k）、[`RLinf`](https://github.com/RLinf/RLinf)（5.9k）、[`starVLA`](https://github.com/starVLA/starVLA)（4.1k）、[`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym)（3.7k）、[`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World)（3.2k）、[`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym)（2.1k）、[`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer)（1.8k）、[`InternNav`](https://github.com/Sage-PhysicalAI/InternNav)（1.2k），以及 [`UniVLA`](https://github.com/OpenDriveLab/UniVLA)（1.2k）。

## 7. 資本結構、2028 年國家標準與地緣政治

- **國家引導基金（約 ~$2.94B，佔追蹤總額 $7.30B 的 40%）**：北京機器人基金（$1.4B）、深圳 AI 與機器人基金（$1.4B）、上海具身智慧基金（$140M）。
- **民間巨額融資輪與 IPO**：XPeng IRON（$900M / 估值 $6.3B）、Galbot（$350M + $300M）、LimX（$200M + $200M / $2.1B）、RobotEra（$200M + $140M）、EngineAI（$200M / $1.45B）、AgiBot（$200M / $2.0B）、Leju（$200M）、Unitree（$140M），以及 **UBTECH**（9880）、**RoboSense**（2498）與 **Dobot**（2432）的港交所（HKEX）IPO。
- **標準與出口管制**：工信部（MIIT）2023 年指導意見促成了 **2026 至 2028 年標準體系（SAC/TC591 主導超過 100+ 項國家標準）**，涵蓋模組化設計、安全性、機器身分揭露與情緒模式關閉開關，並伴隨 2026 年針對足式移動硬體的精準出口管制措施。

## 8. 資料來源與授權條款

資料取自儲存庫 JSON 檔案（`data/*.json`）、[OpenAlex API](https://openalex.org/)（CC0）、[arXiv API](https://arxiv.org/) 與 GitHub 公開儲存庫中繼資料。詳細歸屬與授權條款請參閱 `.licenses/` 聲明檔案。
