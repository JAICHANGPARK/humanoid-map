# 09. Malalimang Pagsusuri sa Ecosystem ng Humanoid Robotics sa China

> **Snapshot (`as_of_date`)**: `2026-12-30`  
> **Pangunahing datos**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Buod na pang-ehekutibo: triad ng pananaliksik, BOM, at malawakang produksyon

Sa lahat ng 92 sinusubaybayang bansa sa atlas na ito, ang **China (`CN`)** at ang **United States (`US`)** ay bumubuo ng malinaw na pandaigdigang duopoly (`Tier 1 Leader`). Nangunguna ang China sa buong mundo sa **sinusubaybayang mga plataporma ng robot (49), mga lokal na kumpanya sa supply chain (29), mga namapang institusyon (107), at dami ng papel sa humanoid/locomotion/manipulation**. Nangunguna naman ang United States sa **sinusubaybayang kapital ($10.10B kumpara sa $7.30B)**, **mga papel sa VLA foundation-model (30,669 kumpara sa 26,566)**, at **mga open-source na repository (114 kumpara sa 88)**.

| Pangunahing sukatan (2020 hanggang 2026) | China (CN) | US (US) | Korea (KR) | Japan (JP) | Germany (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Mga papel sa humanoid | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Mga papel sa locomotion | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Mga papel sa manipulation | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Mga papel sa VLA at embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Mga namapang unibersidad at lab | **107** | 103 | 13 | 31 | 21 |
| Sinusubaybayang plataporma ng robot | **49** | 32 | 15 | 14 | 5 |
| Sinusubaybayang OEM at developer | **33** | 26 | 13 | 14 | 5 |
| Mga pangunahing kumpanya ng BOM supply chain | **29** | 13 | 11 | 9 | 9 |
| Mga open-source na repository | 88 | **114** | 5 | 4 | 7 |
| Mga patakaran at pamantayan | **9** | 7 | 5 | 3 | 2 |
| Sinusubaybayang round ng pagpopondo | **34** | 29 | 8 | 4 | 4 |
| Sinusubaybayang pagpopondo (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Apat na rehiyonal na cluster ang bumubuo sa 88% ng 49 plataporma ng China

![Apat na rehiyonal na cluster ang bumubuo sa 88% ng 49 sinusubaybayang humanoid na plataporma ng China](visuals/03_china_four_cluster_architecture.png)
*Mga pinagmulan: Repository ng Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), noong 2026-12-30.*

| Cluster | Mga Plataporma | Papel | Mga Anchor at pampublikong imprastraktura | Mga pangunahing OEM at supplier |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Malawakang produksyon at lambak ng BOM | $1.4B na pondo sa AI at robotics, Shenzhen Embodied AI Plan (2025 hanggang 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Beijing** (E-Town & Haidian) | 11 | Mga pamantayan at spinout ng unibersidad | X-Humanoid (Tiangong), $1.4B Beijing Robotics Fund, Half-Marathon at World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Pagbagsak ng gastos na pinamumunuan ng merkado | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Heterogeneous na datos ng pagsasanay at VLA | OpenLoong/Qinglong, 5,000 m² na heterogeneous na lugar ng pagsasanay (~100 robot), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 hanggang GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Mga umuusbong na hub** | 6 | Mga EV crossover at reducer | USTC (Hefei), HIT (Harbin), plano sa EV ng Anhui | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Nangungunang 15 unibersidad at laboratoryo sa China (OpenAlex 2020 hanggang 2026)

| Ranggo | Institusyon (OpenAlex ID) | Lungsod | Humanoid | Locomotion | Manipulation | VLA | Mga Sitasyon |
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

## 4. Mga tier ng plataporma at mga EV OEM crossover (49 plataporma ng China)

- **Paghahalo ng yugto**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Mga anyo: 38 bipedal, 7 wheeled, 4 quadruped.
- **Tier 1 na nagpapabago sa dami at presyo**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, naka-deploy sa NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2 na mga startup ng embodied AI**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3 na mga EV OEM crossover**: **XPeng IRON** (76 DOF, $900M spin-out sa $6.3B na balwasyon), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4 na mga bukas na platapormang pang-sanggunian ng estado**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, 40 kg na payload, open source).

## 5. Patayong supply chain ng BOM at pagbagsak ng gastos (29 supplier ng China)

![Ang mga actuator at dexterous hand ay kumakatawan sa 73% ng BOM ng hardware ng humanoid](visuals/01_humanoid_bom_cutaway.png)
*Mga pinagmulan: Sintesis ng supply chain ng Global Humanoid Atlas (`data/supply_chain.json`, 29 supplier ng China mula sa 91 sa buong mundo).*

Pinapanatili ng China ang mga lokal na kampeon ng Tier 1 at Tier 2 sa bawat layer ng BOM: mga harmonic at RV reducer (**Leaderdrive**, **Shuanghuan**, **Laifual**), mga planetary roller screw at linear actuator (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), mga coreless/frameless motor (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), mga dexterous hand (**Inspire Robots**, **BrainCo**, **Linkerbot**), mga tactile at F/T sensor (**PaXini**, **Keli**), 3D LiDAR at vision (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), robotics silicon (**D-Robotics**, **Black Sesame**), at mga baterya (**CATL**, **EVE Energy**).

## 6. Mga nangungunang open-source na repository ng embodied AI sa China (88 sinusubaybayan)

Ang mga pangunahing repo na direktang nakaugnay sa totoong hardware at mga lab ay kinabibilangan ng [`taichi`](https://github.com/taichi-dev/taichi) (28.5k star), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k), at [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Istraktura ng kapital, mga pambansang pamantayan sa 2028, at geopolitics

- **Mga pondo ng paggabay ng estado (~$2.94B, 40% ng sinusubaybayang $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Mga pribadong mega round at IPO**: XPeng IRON ($900M / $6.3B val), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), kasama ang mga IPO sa HKEX para sa **UBTECH** (9880), **RoboSense** (2498), at **Dobot** (2432).
- **Mga pamantayan at kontrol**: Ang MIIT 2023 Guiding Opinions ay humantong sa **2026 hanggang 2028 Standard System (100+ pambansang pamantayan sa ilalim ng SAC/TC591)** na sumasaklaw sa modularity, kaligtasan, pagsisiwalat ng pagkakakilanlan ng makina, at mga switch sa pag-off ng emotion-mode, kasama ang mga nakatutok na kontrol sa pag-export sa 2026 sa hardware ng legged locomotion.

## 8. Mga pinagmulan at lisensya

Ang datos ay kinuha mula sa mga JSON ng repository (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/), at pampublikong metadata ng repository sa GitHub. Tingnan ang mga abiso sa `.licenses/` para sa mga tuntunin ng atribusyon.
