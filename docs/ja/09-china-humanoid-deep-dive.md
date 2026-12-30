# 09. 中国ヒューマノイドロボット生態系 深層分析

> **基準日 (`as_of_date`)**: `2026-12-30`  
> **データ根拠**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex / arXiv / GitHub 実測集計)

## 1. 総括: 研究・部品・量産の三位一体が生む圧倒的密度

92カ国を集計した本アトラスで、**中国(`CN`)**は**米国(`US`)**とともに明確な2強(`Tier 1 Leader`)を形成しています。**ロボット機種数(49)、国内主要サプライチェーン企業(29)、マッピング機関(107)、歩行・操作論文数**で世界1位を記録する一方、**追跡投資総額($10.10B vs $7.30B)、VLA基盤モデル論文(30,669 vs 26,566)、OSSリポジトリ数(114 vs 88)**は米国がわずかに先行しています。

| 主要指標 (2020〜2026累計) | 中国 (CN) | 米国 (US) | 韓国 (KR) | 日本 (JP) | ドイツ (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| ヒューマノイド論文 | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| 歩行・制御論文 | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| 操作・学習論文 | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| VLA・身体性AI論文 | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| マッピング大学・研究所 | **107** | 103 | 13 | 31 | 21 |
| 追跡ロボット機種 | **49** | 32 | 15 | 14 | 5 |
| 開発企業・OEM | **33** | 26 | 13 | 14 | 5 |
| 主要部品サプライヤー | **29** | 13 | 11 | 9 | 9 |
| オープンソース | 88 | **114** | 5 | 4 | 7 |
| 政策・国際標準 | **9** | 7 | 5 | 3 | 2 |
| 追跡投資件数 | **34** | 29 | 8 | 4 | 4 |
| 追跡投資総額 (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. 「1+N」4大地域クラスター地図

![Four regional clusters account for 88% of China's 49 tracked humanoid platforms](visuals/03_china_four_cluster_architecture.png)
*Sources: Global Humanoid Atlas repository (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), as of 2026-12-30.*

中国の追跡ロボット49機種のうち**87.8%(43/49機種)**が**深圳(15)・北京(11)・杭州(9)・上海(8)**の4都市に集中しています。

| クラスター | 機種数 | 役割・強み | 中核インフラ・基金 | 主なOEM・サプライヤー |
| :--- | ---: | :--- | :--- | :--- |
| **深圳** (南山区) | 15 | 量産・部品調達ハブ | $1.4B AI・ロボティクス基金、深圳行動計画(2025〜2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **北京** (亦荘・海淀) | 11 | 国家標準・大学スピンオフ | X-Humanoid (Tiangong)、$1.4B北京基金、ハーフマラソン・世界ロボット競技会 | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **杭州** (浙江省) | 9 | 民間主導の低価格破壊 | 浙江大学、浙江省実行計画(2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **上海** (張江) | 8 | 異種訓練場・VLAデータ拠点 | OpenLoong/Qinglong、5,000m²異種訓練場(約100台同時収集)、Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1〜GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **新興拠点** | 6 | EV参入・減速機集積 | USTC(合肥)、HIT(ハルビン) | XPeng IRON, GAC GoMate(広州)、MagicLab & Leaderdrive(蘇州)、Chery Mornine(蕪湖)、HIT |

## 3. 大学・国家研究所 上位15機関 (OpenAlex 2020〜2026)

| 順位 | 機関名 (OpenAlex ID) | 都市 | ヒューマノイド | 歩行 | 操作 | VLA | 被引用数 |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Beijing | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Shanghai | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Beijing | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Beijing | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Beijing | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Beijing | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Shanghai | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Beijing | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Shanghai | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Beijing | 264 | 129 | 864 | 869 | 983,676 |

## 4. 49機種の階層分類とEVメーカー参入

- **量産・価格破壊リーダー**: **Unitree**(`R1` $5,900+、`G1` $16,000+、`H2` $29,900+)、**AgiBot**(`A2/G1`、`Lingxi X1/X2`)、**UBTECH**(`Walker S1/S2`、HKEX:9880、自動車工場へ実戦配備)。
- **身体性AI・VLAスタートアップ**: Galbot, RobotEra, LimX Dynamics, EngineAI(`PM01` 約$12k), Booster, Fourier, Kepler, Leju, Dobot, Noetix, MagicLab, Astribot。
- **EV・自動車メーカー参入**: **XPeng IRON**(76 DOF、$900Mスピンアウト・評価額$6.3B)、**GAC GoMate**、**Chery Mornine**、**Xiaomi CyberOne**。
- **国家オープン参照機**: **Tiangong / Tiangong Ultra**(北京X-Humanoid)、**Qinglong / OpenLoong**(上海、可搬質量40kg・オープンソース)。

## 5. 垂直統合BOMサプライチェーン(29社)と価格低下

![Actuators and dexterous hands represent 73% of humanoid hardware BOM](visuals/01_humanoid_bom_cutaway.png)
*Sources: Global Humanoid Atlas supply-chain dataset (`data/supply_chain.json`, 29 Chinese suppliers among 91 globally).*

減速機(Leaderdrive, Shuanghuan, Laifual)、遊星ローラねじ・直動アクチュエータ(Sanhua, Tuopu, Hengli, Best Precision)、コアレス・フレームレスモータ(Moons', Zhaowei, Inovance, Kinco, MyActuator)、器用な手(Inspire, BrainCo, Linkerbot)、触覚・力覚センサ(PaXini, Keli)、3D LiDAR・視覚(Hesai, RoboSense, Livox, Orbbec)、演算チップ(D-Robotics, Black Sesame)、電池(CATL, EVE Energy)の全階層を国内で完結させています。

## 6. オープンソース・資本・2028年国家標準

- **主要OSS**: `taichi` (28.5k), `tianshou` (11.1k), `RLinf` (5.9k), `starVLA` (4.1k), `unitree_rl_gym` (3.7k), `AgiBot-World` (3.2k), `Humanoid-Gym` (2.1k), `RoboticsDiffusionTransformer` (1.8k), `InternNav` (1.2k), `UniVLA` (1.2k)。
- **政府系ファンド**: 北京($1.4B)、深圳($1.4B)、上海($140M)で合計約**$2.94B(全体の40%)**。
- **標準化と輸出管理**: MIIT 2023指針を受け、**2028年までに100超の国家標準(SAC/TC591)**を策定中。機械IDの開示や感情モード停止スイッチ等の安全・倫理要件に加え、2026年には脚式移動技術の輸出管理も導入されています。

## 7. 出典とライセンス

リポジトリデータ(`data/*.json`)、[OpenAlex API](https://openalex.org/) (CC0)、[arXiv API](https://arxiv.org/)、GitHub公開メタデータに基づきます。詳細は `.licenses/` を参照してください。
