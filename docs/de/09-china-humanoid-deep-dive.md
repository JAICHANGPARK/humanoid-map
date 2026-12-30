# 09. Deep Dive: Chinas Ökosystem für humanoide Robotik

> **Snapshot (`as_of_date`)**: `2026-12-30`  
> **Primärdaten**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Executive Summary: Trias aus Forschung, BOM und Massenproduktion

Über alle 92 erfassten Länder dieses Atlas hinweg bilden **China (`CN`)** und die **Vereinigten Staaten (`US`)** ein klares globales Duopol (`Tier 1 Leader`). China führt weltweit bei **erfassten Roboterplattformen (49), heimischen Zulieferunternehmen (29), kartierten Institutionen (107) sowie beim Publikationsvolumen zu Humanoiden, Fortbewegung und Manipulation**. Die Vereinigten Staaten führen beim **erfassten Kapital ($10.10B gegenüber $7.30B)**, bei **VLA-Basismodell-Publikationen (30,669 gegenüber 26,566)** und bei **Open-Source-Repositories (114 gegenüber 88)**.

| Kernkennzahl (2020 bis 2026) | China (CN) | USA (US) | Südkorea (KR) | Japan (JP) | Deutschland (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Humanoid-Publikationen | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Fortbewegungs-Publikationen | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Manipulations-Publikationen | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Publikationen zu VLA und Embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Kartierte Universitäten & Labore | **107** | 103 | 13 | 31 | 21 |
| Erfasste Roboterplattformen | **49** | 32 | 15 | 14 | 5 |
| Erfasste OEMs & Entwickler | **33** | 26 | 13 | 14 | 5 |
| Zentrale BOM-Zulieferunternehmen | **29** | 13 | 11 | 9 | 9 |
| Open-Source-Repositories | 88 | **114** | 5 | 4 | 7 |
| Richtlinien & Normen | **9** | 7 | 5 | 3 | 2 |
| Erfasste Finanzierungsrunden | **34** | 29 | 8 | 4 | 4 |
| Erfasste Finanzierung (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Vier regionale Cluster stellen 88% von Chinas 49 Plattformen

![Vier regionale Cluster stellen 88% von Chinas 49 erfassten humanoiden Plattformen](visuals/03_china_four_cluster_architecture.png)
*Quellen: Repository des Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), Stand 2026-12-30.*

| Cluster | Plattformen | Rolle | Anker & öffentliche Infrastruktur | Zentrale OEMs & Zulieferer |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Massenproduktion & BOM-Valley | $1.4B KI- & Robotikfonds, Shenzhen Embodied AI Plan (2025 bis 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Peking** (E-Town & Haidian) | 11 | Normen & Universitäts-Ausgründungen | X-Humanoid (Tiangong), $1.4B Beijing Robotics Fund, Half-Marathon & World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Marktgetriebene Kostendisruption | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Heterogene Trainingsdaten & VLA | OpenLoong/Qinglong, 5,000 m² heterogenes Trainingsgelände (~100 Roboter), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 bis GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Aufstrebende Hubs** | 6 | EV-Crossover & Getriebe | USTC (Hefei), HIT (Harbin), Anhui EV-Plan | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Top 15 chinesische Universitäten und Labore (OpenAlex 2020 bis 2026)

| Rang | Institution (OpenAlex-ID) | Stadt | Humanoid | Fortbewegung | Manipulation | VLA | Zitationen |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Peking | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Shanghai | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Peking | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Peking | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Peking | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Peking | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Shanghai | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Peking | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Shanghai | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Peking | 264 | 129 | 864 | 869 | 983,676 |

## 4. Plattform-Tiers und EV-OEM-Crossover (49 chinesische Plattformen)

- **Phasen-Mix**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Bauformen: 38 zweibeinig, 7 radbasiert, 4 vierbeinig.
- **Tier-1-Volumen- & Preisdisruptoren**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, im Einsatz bei NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier-2-Startups für Embodied AI**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier-3-EV-OEM-Crossover**: **XPeng IRON** (76 DOF, $900M Ausgründung bei $6.3B Bewertung), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier-4-Staatliche offene Referenzplattformen**: **Tiangong / Tiangong Ultra** (Peking X-Humanoid), **Qinglong / OpenLoong** (Shanghai, 40 kg Traglast, Open Source).

## 5. Vertikale BOM-Lieferkette und Kostenverfall (29 chinesische Zulieferer)

![Aktuatoren und geschickte Roboterhände machen 73% der Hardware-BOM eines Humanoiden aus](visuals/01_humanoid_bom_cutaway.png)
*Quellen: Lieferkettensynthese des Global Humanoid Atlas (`data/supply_chain.json`, 29 chinesische Zulieferer unter 91 weltweit).*

China verfügt in jeder BOM-Schicht über heimische Tier-1- und Tier-2-Champions: Well- und RV-Getriebe (**Leaderdrive**, **Shuanghuan**, **Laifual**), Planetenrollengewindespindeln und Linearaktuatoren (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), nutenlose/rahmenlose Motoren (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), geschickte Roboterhände (**Inspire Robots**, **BrainCo**, **Linkerbot**), Taktil- und F/T-Sensoren (**PaXini**, **Keli**), 3D-LiDAR und Bildverarbeitung (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), Robotik-Halbleiter (**D-Robotics**, **Black Sesame**) sowie Batterien (**CATL**, **EVE Energy**).

## 6. Führende chinesische Open-Source-Repositories für Embodied AI (88 erfasst)

Zentrale Repositories, die direkt mit realer Hardware und Laboren verknüpft sind, umfassen [`taichi`](https://github.com/taichi-dev/taichi) (28.5k Sterne), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) und [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Kapitalstruktur, nationale Normen bis 2028 und Geopolitik

- **Staatliche Lenkungsfonds (~$2.94B, 40% der erfassten $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Private Megarunden & Börsengänge**: XPeng IRON ($900M / $6.3B Bewertung), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M) sowie HKEX-Börsengänge für **UBTECH** (9880), **RoboSense** (2498) und **Dobot** (2432).
- **Normen & Kontrollen**: Die MIIT-Leitlinien 2023 mündeten in das **Normensystem 2026 bis 2028 (100+ nationale Normen unter SAC/TC591)**, das Modularität, Sicherheit, Offenlegung der Maschinenidentität und Abschaltknöpfe für den Emotionsmodus abdeckt, ergänzt durch gezielte Exportkontrollen 2026 für Hardware zur beinbasierten Fortbewegung.

## 8. Quellen und Lizenzen

Daten bezogen aus den Repository-JSONs (`data/*.json`), der [OpenAlex API](https://openalex.org/) (CC0), der [arXiv API](https://arxiv.org/) und öffentlichen GitHub-Repository-Metadaten. Hinweise zur Namensnennung finden sich in den Dateien unter `.licenses/`.
