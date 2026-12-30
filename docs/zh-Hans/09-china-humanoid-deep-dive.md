# 09. 中国人形机器人生态深度研究

> **数据基准日 (`as_of_date`)**: `2026-12-30`  
> **数据来源**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex / arXiv / GitHub 实测)

## 1. 总览: 研发、供应链与量产的三角优势

在全球 92 个追踪国家中，**中国(`CN`)**与**美国(`US`)**构成清晰的双强格局(`Tier 1 Leader`)。中国在**追踪机器人数量(49)、核心本土供应链(29)、高校研究机构(107)及人形/步态/操作论文总量**上居全球第一; 美国则在**追踪融资总额($10.10B vs $7.30B)、VLA 论文(30,669 vs 26,566)及开源仓库数量(114 vs 88)**上保持小幅领先。

| 核心指标 (2020 至 2026) | 中国 (CN) | 美国 (US) | 韩国 (KR) | 日本 (JP) | 德国 (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| 人形机器人论文 | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| 步态控制论文 | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| 灵巧操作论文 | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| VLA 与具身智能论文 | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| 映射高校与研究所 | **107** | 103 | 13 | 31 | 21 |
| 追踪机器人平台 | **49** | 32 | 15 | 14 | 5 |
| 追踪整机厂商 | **33** | 26 | 13 | 14 | 5 |
| 核心供应链企业 | **29** | 13 | 11 | 9 | 9 |
| 开源代码仓库 | 88 | **114** | 5 | 4 | 7 |
| 政策与标准 | **9** | 7 | 5 | 3 | 2 |
| 追踪融资事件 | **34** | 29 | 8 | 4 | 4 |
| 追踪融资总额 (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. "1+N" 四大核心区域集群

![Four regional clusters account for 88% of China's 49 tracked humanoid platforms](visuals/03_china_four_cluster_architecture.png)
*Sources: Global Humanoid Atlas repository (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), as of 2026-12-30.*

本数据集中 49 款中国平台有 **87.8%(43/49 款)**集中在**深圳(15)、北京(11)、杭州(9)、上海(8)**四大城市。

| 集群 | 平台数 | 核心定位 | 锚点机构与公共设施 | 代表整机厂与供应链 |
| :--- | ---: | :--- | :--- | :--- |
| **深圳** (南山) | 15 | 量产与零部件谷 | $1.4B 深圳 AI 与机器人基金、行动计划(2025 至 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, 兆威, 帕西尼, 汇川, 速腾聚创, Livox, 奥比中光 |
| **北京** (亦庄/海淀) | 11 | 国家标准与高校孵化 | X-Humanoid (天工)、$1.4B 北京机器人基金、半程马拉松与世界人形机器人运动会 | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, 小米, 因时, 地瓜机器人 |
| **杭州** (浙江) | 9 | 市场驱动成本下探 | 浙江大学、浙江省人形机器人实施计划(2024) | 宇树 R1/G1/H2/Go2/B2, 云深处, MirrorMe, 强脑科技, 三花智控, 双环传动 |
| **上海** (张江) | 8 | 异构训练场与 VLA 数据中心 | OpenLoong/青龙、5,000m² 异构训练场(约 100 台并行采数)、上海 AI 实验室 | 智元 A2/灵犀, 傅利叶 GR-1 至 GR-3, 开普勒 K2, 卓益得, 鸣志电器, 禾赛 |
| **新兴节点** | 6 | 车企跨界与减速器 | 中科大(合肥)、哈工大(哈尔滨) | 小鹏 IRON, 广汽 GoMate(广州), 魔法原子与绿的谐波(苏州), 奇瑞 Mornine(芜湖), 哈工大 |

## 3. 高校与国家研究所 Top 15 (OpenAlex 2020 至 2026)

| 排名 | 机构 (OpenAlex ID) | 城市 | 人形 | 步态 | 操作 | VLA | 总引用 |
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

## 4. 平台分层与垂直 BOM 供应链 (29 家本土企业)

![Actuators and dexterous hands represent 73% of humanoid hardware BOM](visuals/01_humanoid_bom_cutaway.png)
*Sources: Global Humanoid Atlas supply-chain dataset (`data/supply_chain.json`, 29 Chinese suppliers among 91 globally).*

- **量产与价格先锋**: **宇树科技**(`R1` $5,900+、`G1` $16,000+、`H2` $29,900+)、**智元 AgiBot**(`A2/G1`、`灵犀 X1/X2`)、**优必选 UBTECH**(`Walker S1/S2`、HKEX:9880)。
- **车企跨界**: **小鹏 IRON**(76 DOF、$900M 分拆融资/$6.3B 估值)、**广汽 GoMate**、**奇瑞 Mornine**、**小米 CyberOne**。
- **核心供应链**: 减速器(绿的谐波、双环传动、来福谐波)、滚柱丝杠与线性执行器(三花智控、拓普集团、恒立液压、贝斯特、五洲新春)、电机(鸣志电器、兆威机电、汇川、步科)、灵巧手(因时、强脑、灵心巧手)、触觉与力控(帕西尼、柯力)、3D LiDAR 与视觉(禾赛、速腾聚创、Livox、奥比中光)、算力芯片(地瓜、黑芝麻)、电池(宁德时代、亿纬锂能)。

## 5. 开源栈、资本结构与 2028 国家标准

- **开源代表仓库**: `taichi` (28.5k)、`tianshou` (11.1k)、`RLinf` (5.9k)、`starVLA` (4.1k)、`unitree_rl_gym` (3.7k)、`AgiBot-World` (3.2k)、`Humanoid-Gym` (2.1k)、`RoboticsDiffusionTransformer` (1.8k)、`InternNav` (1.2k)、`UniVLA` (1.2k)。
- **政府引导基金**: 北京($1.4B)、深圳($1.4B)、上海($140M)，合计约 **$2.94B(占追踪总额 40%)**。
- **标准体系**: 工信部 2023 指导意见后，**SAC/TC591 正在推进 2028 年 100+ 项人形与具身智能国家标准**，涵盖模块化、安全、机器身份标识与情感模式关闭开关，并配合 2026 年足式运动关键技术出口管制。

## 6. 数据来源与许可

基于本仓库 JSON 数据集(`data/*.json`)、[OpenAlex API](https://openalex.org/) (CC0)、[arXiv API](https://arxiv.org/) 及 GitHub 公开元数据。详见 `.licenses/` 说明。
