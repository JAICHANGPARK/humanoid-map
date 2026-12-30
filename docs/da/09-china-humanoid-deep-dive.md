# 09. Dybdeanalyse af Kinas økosystem for humanoide robotter

> **Snapshot (`as_of_date`)**: `2026-12-30`  
> **Primære data**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Ledelsesresumé: triaden af forskning, BOM og masseproduktion

På tværs af alle 92 sporede lande i dette atlas danner **Kina (`CN`)** og **USA (`US`)** et klart globalt duopol (`Tier 1 Leader`). Kina fører på verdensplan inden for **sporede robotplatforme (49), indenlandske forsyningskædevirksomheder (29), kortlagte institutioner (107) samt volumen af artikler om humanoider, lokomotion og manipulation**. USA fører inden for **sporet kapital ($10.10B mod $7.30B)**, **artikler om VLA-fundamentmodeller (30,669 mod 26,566)** og **open source-repositories (114 mod 88)**.

| Kernemåling (2020 til 2026) | Kina (CN) | USA (US) | Korea (KR) | Japan (JP) | Tyskland (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Humanoide artikler | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Lokomotionsartikler | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Manipulationsartikler | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Artikler om VLA og embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Kortlagte universiteter og laboratorier | **107** | 103 | 13 | 31 | 21 |
| Sporede robotplatforme | **49** | 32 | 15 | 14 | 5 |
| Sporede OEM'er og udviklere | **33** | 26 | 13 | 14 | 5 |
| Centrale BOM-leverandørkædevirksomheder | **29** | 13 | 11 | 9 | 9 |
| Open source-repositories | 88 | **114** | 5 | 4 | 7 |
| Politikker og standarder | **9** | 7 | 5 | 3 | 2 |
| Sporede finansieringsrunder | **34** | 29 | 8 | 4 | 4 |
| Sporet finansiering (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Fire regionale klynger tegner sig for 88% af Kinas 49 platforme

![Fire regionale klynger tegner sig for 88% af Kinas 49 sporede humanoide platforme](visuals/03_china_four_cluster_architecture.png)
*Kilder: Global Humanoid Atlas-repository (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), pr. 2026-12-30.*

| Klynge | Platforme | Rolle | Ankere og offentlig infrastruktur | Centrale OEM'er og leverandører |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Masseproduktion og BOM-dal | AI- og robotfond på $1.4B, Shenzhens handlingsplan for Embodied AI (2025 til 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Beijing** (E-Town & Haidian) | 11 | Standarder og universitetsspin-outs | X-Humanoid (Tiangong), Beijing Robotics Fund på $1.4B, Half-Marathon & World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Markedsdrevet omkostningsdisruption | Zhejiang University, Zhejiangs humanoidplan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Heterogene træningsdata og VLA | OpenLoong/Qinglong, heterogent træningsanlæg på 5,000 m² (~100 robotter), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 til GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Nye væksthubs** | 6 | Elbil-overførsler og gear | USTC (Hefei), HIT (Harbin), Anhuis elbilplan | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Top 15 kinesiske universiteter og laboratorier (OpenAlex 2020 til 2026)

| Placering | Institution (OpenAlex-ID) | By | Humanoid | Lokomotion | Manipulation | VLA | Citationer |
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

## 4. Platformsniveauer og elbil-OEM-overførsler (49 kinesiske platforme)

- **Fordeling på faser**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Formfaktorer: 38 tobenede, 7 hjulbaserede, 4 firbenede.
- **Tier 1 volumen- og prisdisruptorer**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, udrullet hos NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2 embodied AI-startups**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3 elbil-OEM-overførsler**: **XPeng IRON** (76 DOF, $900M spin-out ved en værdiansættelse på $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4 statslige åbne referenceplatforme**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, 40 kg nyttelast, open source).

## 5. Vertikal BOM-forsyningskæde og omkostningsfald (29 kinesiske leverandører)

![Aktuatorer og fingerfærdige hænder udgør 73% af humanoide robotters hardware-BOM](visuals/01_humanoid_bom_cutaway.png)
*Kilder: Global Humanoid Atlas' syntese af forsyningskæden (`data/supply_chain.json`, 29 kinesiske leverandører blandt 91 globalt).*

Kina har indenlandske Tier 1- og Tier 2-mestre på tværs af alle BOM-lag: harmoniske gear og RV-gear (**Leaderdrive**, **Shuanghuan**, **Laifual**), planetrulleskruer og lineære aktuatorer (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), kerneløse/rammeløse motorer (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), fingerfærdige hænder (**Inspire Robots**, **BrainCo**, **Linkerbot**), taktile sensorer og kraft-/momentsensorer (**PaXini**, **Keli**), 3D LiDAR og vision (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), robot-chips (**D-Robotics**, **Black Sesame**) samt batterier (**CATL**, **EVE Energy**).

## 6. Førende kinesiske open source embodied AI-repositories (88 sporede)

Centrale repositories knyttet direkte til fysisk hardware og laboratorier omfatter [`taichi`](https://github.com/taichi-dev/taichi) (28.5k stjerner), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) og [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Kapitalstruktur, nationale standarder for 2028 og geopolitik

- **Statslige styringsfonde (~$2.94B, 40% af sporede $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Private megarunder og IPO'er**: XPeng IRON ($900M / værdiansættelse på $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M) samt HKEX-børsnoteringer for **UBTECH** (9880), **RoboSense** (2498) og **Dobot** (2432).
- **Standarder og kontrol**: MIIT's vejledende udtalelser fra 2023 førte til **standardsystemet for 2026 til 2028 (100+ nationale standarder under SAC/TC591)**, der dækker modularitet, sikkerhed, oplysning om maskinidentitet og afbrydere til følelsestilstande, sideløbende med målrettet eksportkontrol i 2026 på hardware til benbaseret lokomotion.

## 8. Kilder og licenser

Data stammer fra repository-JSON-filer (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) samt offentlige metadata fra GitHub-repositories. Se `.licenses/`-meddelelser for vilkår om kreditering.
