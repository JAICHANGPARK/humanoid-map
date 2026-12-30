# 09. China Humanoid Robotics Ecosystem Deep Dive

> **Snapshot (`as_of_date`)**: `2026-12-30`  
> **Primary data**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Executive summary: research, BOM, and mass-production triad

Across all 92 tracked countries in this atlas, **China (`CN`)** and the **United States (`US`)** form a clear global duopoly (`Tier 1 Leader`). China leads worldwide in **tracked robot platforms (49), domestic supply-chain firms (29), mapped institutions (107), and humanoid/locomotion/manipulation paper volume**. The United States leads in **tracked capital ($10.10B vs $7.30B)**, **VLA foundation-model papers (30,669 vs 26,566)**, and **open-source repositories (114 vs 88)**.

| Core metric (2020 to 2026) | China (CN) | US (US) | Korea (KR) | Japan (JP) | Germany (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Humanoid papers | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Locomotion papers | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Manipulation papers | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| VLA and embodied AI papers | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Mapped universities & labs | **107** | 103 | 13 | 31 | 21 |
| Tracked robot platforms | **49** | 32 | 15 | 14 | 5 |
| Tracked OEMs & developers | **33** | 26 | 13 | 14 | 5 |
| Core BOM supply-chain firms | **29** | 13 | 11 | 9 | 9 |
| Open-source repositories | 88 | **114** | 5 | 4 | 7 |
| Policies & standards | **9** | 7 | 5 | 3 | 2 |
| Tracked funding rounds | **34** | 29 | 8 | 4 | 4 |
| Tracked funding (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Four regional clusters account for 88% of China's 49 platforms

![Four regional clusters account for 88% of China's 49 tracked humanoid platforms](visuals/03_china_four_cluster_architecture.png)
*Sources: Global Humanoid Atlas repository (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), as of 2026-12-30.*

| Cluster | Platforms | Role | Anchors & public infrastructure | Key OEMs & suppliers |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Mass production & BOM valley | $1.4B AI & robotics fund, Shenzhen Embodied AI Plan (2025 to 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Beijing** (E-Town & Haidian) | 11 | Standards & university spinouts | X-Humanoid (Tiangong), $1.4B Beijing Robotics Fund, Half-Marathon & World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Market-led cost disruption | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Heterogeneous training data & VLA | OpenLoong/Qinglong, 5,000 m² heterogeneous training ground (~100 robots), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 to GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Emerging hubs** | 6 | EV crossovers & reducers | USTC (Hefei), HIT (Harbin), Anhui EV plan | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Top 15 Chinese universities and labs (OpenAlex 2020 to 2026)

| Rank | Institution (OpenAlex ID) | City | Humanoid | Locomotion | Manipulation | VLA | Citations |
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

## 4. Platform tiers and EV OEM crossovers (49 Chinese platforms)

- **Stage mix**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Form factors: 38 bipedal, 7 wheeled, 4 quadruped.
- **Tier 1 volume & price disruptors**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, deployed across NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2 embodied AI startups**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3 EV OEM crossovers**: **XPeng IRON** (76 DOF, $900M spin-out at $6.3B valuation), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4 state open reference platforms**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, 40 kg payload, open source).

## 5. Vertical BOM supply chain and cost collapse (29 Chinese suppliers)

![Actuators and dexterous hands represent 73% of humanoid hardware BOM](visuals/01_humanoid_bom_cutaway.png)
*Sources: Global Humanoid Atlas supply-chain synthesis (`data/supply_chain.json`, 29 Chinese suppliers among 91 globally).*

China maintains Tier 1 and Tier 2 domestic champions across every BOM layer: harmonic and RV reducers (**Leaderdrive**, **Shuanghuan**, **Laifual**), planetary roller screws and linear actuators (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), coreless/frameless motors (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), dexterous hands (**Inspire Robots**, **BrainCo**, **Linkerbot**), tactile and F/T sensors (**PaXini**, **Keli**), 3D LiDAR and vision (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), robotics silicon (**D-Robotics**, **Black Sesame**), and batteries (**CATL**, **EVE Energy**).

## 6. Leading Chinese open-source embodied AI repositories (88 tracked)

Key repos linked directly to real hardware and labs include [`taichi`](https://github.com/taichi-dev/taichi) (28.5k stars), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k), and [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Capital structure, 2028 national standards, and geopolitics

- **State guidance funds (~$2.94B, 40% of tracked $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Private mega rounds & IPOs**: XPeng IRON ($900M / $6.3B val), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), plus HKEX IPOs for **UBTECH** (9880), **RoboSense** (2498), and **Dobot** (2432).
- **Standards & controls**: MIIT 2023 Guiding Opinions led into the **2026 to 2028 Standard System (100+ national standards under SAC/TC591)** covering modularity, safety, machine identity disclosure, and emotion-mode off switches, alongside targeted 2026 export controls on legged locomotion hardware.

## 8. Sources and licenses

Data sourced from repository JSONs (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/), and GitHub public repository metadata. See `.licenses/` notices for attribution terms.
