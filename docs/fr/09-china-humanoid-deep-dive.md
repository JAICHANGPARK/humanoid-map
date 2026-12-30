# 09. Analyse approfondie de l'écosystème chinois de la robotique humanoïde

> **Instantané (`as_of_date`)** : `2026-12-30`  
> **Données principales** : `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Résumé exécutif : la triade recherche, BOM et production de masse

Parmi les 92 pays suivis dans cet atlas, la **Chine (`CN`)** et les **États-Unis (`US`)** forment nettement un duopole mondial (`Tier 1 Leader`). La Chine occupe la première place mondiale pour le **nombre de plateformes robotiques suivies (49), les entreprises nationales de la chaîne d'approvisionnement (29), les institutions cartographiées (107) et le volume de publications sur les humanoïdes, la locomotion et la manipulation**. Les États-Unis mènent pour les **capitaux suivis ($10.10B contre $7.30B)**, les **publications sur les modèles de fondation VLA (30,669 contre 26,566)** et les **dépôts open-source (114 contre 88)**.

| Indicateur clé (2020 à 2026) | Chine (CN) | États-Unis (US) | Corée (KR) | Japon (JP) | Allemagne (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Articles humanoïdes | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Articles sur la locomotion | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Articles sur la manipulation | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Articles sur les VLA et l'IA incarnée | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Universités et laboratoires cartographiés | **107** | 103 | 13 | 31 | 21 |
| Plateformes robotiques suivies | **49** | 32 | 15 | 14 | 5 |
| OEM et développeurs suivis | **33** | 26 | 13 | 14 | 5 |
| Entreprises clés de la chaîne BOM | **29** | 13 | 11 | 9 | 9 |
| Dépôts open-source | 88 | **114** | 5 | 4 | 7 |
| Politiques et normes | **9** | 7 | 5 | 3 | 2 |
| Tours de table suivis | **34** | 29 | 8 | 4 | 4 |
| Financements suivis (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Quatre pôles régionaux regroupent 88% des 49 plateformes chinoises

![Quatre pôles régionaux regroupent 88% des 49 plateformes humanoïdes suivies en Chine](visuals/03_china_four_cluster_architecture.png)
*Sources : dépôt du Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), au 2026-12-30.*

| Pôle | Plateformes | Rôle | Piliers et infrastructures publiques | Principaux OEM et fournisseurs |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Vallée de la production de masse et du BOM | Fonds IA & robotique de $1.4B, Plan d'IA incarnée de Shenzhen (2025 à 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Pékin** (E-Town et Haidian) | 11 | Normes et essaimages universitaires | X-Humanoid (Tiangong), Fonds robotique de Pékin de $1.4B, semi-marathon et World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Disruption des coûts pilotée par le marché | Université du Zhejiang, Plan humanoïde du Zhejiang (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Données d'entraînement hétérogènes et VLA | OpenLoong/Qinglong, terrain d'entraînement hétérogène de 5,000 m² (~100 robots), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 à GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Pôles émergents** | 6 | Incursions des constructeurs VE et réducteurs | USTC (Hefei), HIT (Harbin), Plan VE de l'Anhui | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Top 15 des universités et laboratoires chinois (OpenAlex 2020 à 2026)

| Rang | Institution (ID OpenAlex) | Ville | Humanoïde | Locomotion | Manipulation | VLA | Citations |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Pékin | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Shanghai | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Pékin | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Pékin | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Pékin | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Pékin | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Shanghai | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Pékin | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Shanghai | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Pékin | 264 | 129 | 864 | 869 | 983,676 |

## 4. Niveaux de plateformes et incursions des constructeurs VE (49 plateformes chinoises)

- **Répartition par stade** : `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Facteurs de forme : 38 bipèdes, 7 sur roues, 4 quadrupèdes.
- **Rang 1, disrupteurs en volume et en prix** : **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, déployé chez NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Rang 2, startups d'IA incarnée** : **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Rang 3, incursions des constructeurs VE (OEM)** : **XPeng IRON** (76 DOF, essaimage de $900M à une valorisation de $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Rang 4, plateformes publiques ouvertes de référence** : **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, charge utile de 40 kg, open source).

## 5. Chaîne d'approvisionnement BOM verticale et effondrement des coûts (29 fournisseurs chinois)

![Les actionneurs et les mains dextres représentent 73% du BOM matériel d'un humanoïde](visuals/01_humanoid_bom_cutaway.png)
*Sources : synthèse de la chaîne d'approvisionnement du Global Humanoid Atlas (`data/supply_chain.json`, 29 fournisseurs chinois sur 91 dans le monde).*

La Chine dispose de champions nationaux de rang 1 et de rang 2 sur chaque couche du BOM : réducteurs harmoniques et RV (**Leaderdrive**, **Shuanghuan**, **Laifual**), vis à rouleaux planétaires et actionneurs linéaires (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), moteurs sans fer/sans carcasse (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), mains dextres (**Inspire Robots**, **BrainCo**, **Linkerbot**), capteurs tactiles et effort/couple F/T (**PaXini**, **Keli**), LiDAR 3D et vision (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), puces pour la robotique (**D-Robotics**, **Black Sesame**) et batteries (**CATL**, **EVE Energy**).

## 6. Principaux dépôts open-source chinois d'IA incarnée (88 suivis)

Les dépôts clés directement reliés à du matériel réel et à des laboratoires incluent [`taichi`](https://github.com/taichi-dev/taichi) (28.5k étoiles), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) et [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Structure du capital, normes nationales 2028 et géopolitique

- **Fonds publics d'orientation (~$2.94B, 40% des $7.30B suivis)** : Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Méga-tours privés et IPO** : XPeng IRON ($900M / val. $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), ainsi que les IPO sur le HKEX pour **UBTECH** (9880), **RoboSense** (2498) et **Dobot** (2432).
- **Normes et contrôles** : les avis directeurs du MIIT de 2023 ont conduit au **système de normalisation 2026 à 2028 (100+ normes nationales sous SAC/TC591)** couvrant la modularité, la sécurité, la mention d'identité machine et les interrupteurs d'arrêt du mode émotionnel, parallèlement aux contrôles ciblés à l'exportation de 2026 sur le matériel de locomotion à pattes.

## 8. Sources et licences

Données issues des fichiers JSON du dépôt (`data/*.json`), d'[OpenAlex API](https://openalex.org/) (CC0), d'[arXiv API](https://arxiv.org/) et des métadonnées publiques des dépôts GitHub. Consultez les notices dans `.licenses/` pour les conditions d'attribution.
