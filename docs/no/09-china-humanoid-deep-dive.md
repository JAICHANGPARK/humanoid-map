# 09. Dypdykk i Kinas økosystem for humanoid robotikk

> **Øyeblikksbilde (`as_of_date`)**: `2026-12-30`  
> **Primærdata**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Ledersammendrag: triaden forskning, BOM og masseproduksjon

På tvers av alle 92 sporede land i dette atlaset danner **Kina (`CN`)** og **USA (`US`)** et tydelig globalt duopol (`Tier 1 Leader`). Kina leder globalt innen **sporede robotplattformer (49), innenlandske leverandørkjedeselskaper (29), kartlagte institusjoner (107) og artikkelvolum innen humanoider, lokomosjon og manipulasjon**. USA leder innen **sporet kapital ($10.10B mot $7.30B)**, **artikler om VLA-grunnmodeller (30,669 mot 26,566)** og **åpen kildekode-repositorier (114 mot 88)**.

| Kjernemåling (2020 til 2026) | Kina (CN) | USA (US) | Sør-Korea (KR) | Japan (JP) | Tyskland (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Humanoid-artikler | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Lokomosjonsartikler | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Manipulasjonsartikler | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Artikler om VLA og embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Kartlagte universiteter og laboratorier | **107** | 103 | 13 | 31 | 21 |
| Sporede robotplattformer | **49** | 32 | 15 | 14 | 5 |
| Sporede OEM-er og utviklere | **33** | 26 | 13 | 14 | 5 |
| Kjerne-leverandørkjedeselskaper for BOM | **29** | 13 | 11 | 9 | 9 |
| Åpen kildekode-repositorier | 88 | **114** | 5 | 4 | 7 |
| Retningslinjer og standarder | **9** | 7 | 5 | 3 | 2 |
| Sporede finansieringsrunder | **34** | 29 | 8 | 4 | 4 |
| Sporet finansiering (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Fire regionale klynger står for 88% av Kinas 49 plattformer

![Fire regionale klynger står for 88% av Kinas 49 sporede humanoidplattformer](visuals/03_china_four_cluster_architecture.png)
*Kilder: Global Humanoid Atlas-repositoriet (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), per 2026-12-30.*

| Klynge | Plattformer | Rolle | Ankere og offentlig infrastruktur | Viktigste OEM-er og leverandører |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Masseproduksjon og BOM-dal | $1.4B AI- og robotikkfond, Shenzhen Embodied AI Plan (2025 til 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Beijing** (E-Town og Haidian) | 11 | Standarder og universitetsspinouts | X-Humanoid (Tiangong), $1.4B Beijing Robotics Fund, Half-Marathon og World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Markedsledet kostnadsdisrupsjon | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Heterogene treningsdata og VLA | OpenLoong/Qinglong, 5,000 m² heterogent treningsområde (~100 roboter), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 til GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Fremvoksende knutepunkter** | 6 | Elbil-krysninger og reduksjonsgir | USTC (Hefei), HIT (Harbin), Anhui EV-plan | XPeng IRON, GAC GoMate (Guangzhou), MagicLab og Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Topp 15 kinesiske universiteter og laboratorier (OpenAlex 2020 til 2026)

| Rangering | Institusjon (OpenAlex ID) | By | Humanoid | Lokomosjon | Manipulasjon | VLA | Siteringer |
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

## 4. Plattformnivåer og elbil-OEM-krysninger (49 kinesiske plattformer)

- **Fasefordeling**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Formfaktorer: 38 tobeinte, 7 hjulgående, 4 firbeinte.
- **Tier 1 volum- og prisdisruptører**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, utplassert hos NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2 oppstartsbedrifter innen embodied AI**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3 elbil-OEM-krysninger**: **XPeng IRON** (76 DOF, $900M spin-out til $6.3B verdsettelse), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4 statlige åpne referanseplattformer**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, 40 kg nyttelast, åpen kildekode).

## 5. Vertikal BOM-leverandørkjede og kostnadskollaps (29 kinesiske leverandører)

![Aktuatorer og gripehender utgjør 73% av maskinvarens BOM på en humanoid](visuals/01_humanoid_bom_cutaway.png)
*Kilder: Global Humanoid Atlas-syntese av leverandørkjeden (`data/supply_chain.json`, 29 kinesiske leverandører blant 91 globalt).*

Kina opprettholder nasjonale Tier 1- og Tier 2-mestre på tvers av hvert eneste BOM-lag: harmoniske gir og RV-reduksjonsgir (**Leaderdrive**, **Shuanghuan**, **Laifual**), planetariske rulleskruer og lineære aktuatorer (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), kjerneløse/rammeløse motorer (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), gripehender (**Inspire Robots**, **BrainCo**, **Linkerbot**), taktile sensorer og F/T-sensorer (**PaXini**, **Keli**), 3D LiDAR og maskinsyn (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), robotikksilisium (**D-Robotics**, **Black Sesame**) og batterier (**CATL**, **EVE Energy**).

## 6. Ledende kinesiske åpen kildekode-repositorier for embodied AI (88 sporet)

Viktige repositorier koblet direkte til ekte maskinvare og laboratorier inkluderer [`taichi`](https://github.com/taichi-dev/taichi) (28.5k stjerner), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) og [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Kapitalstruktur, nasjonale standarder for 2028 og geopolitikk

- **Statlige veiledningsfond (~$2.94B, 40% av sporede $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Private megarunder og børsnoteringer**: XPeng IRON ($900M / $6.3B verdsettelse), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), samt HKEX-børsnoteringer for **UBTECH** (9880), **RoboSense** (2498) og **Dobot** (2432).
- **Standarder og kontroller**: MIIT 2023 Guiding Opinions ledet inn i **standardsystemet for 2026 til 2028 (100+ nasjonale standarder under SAC/TC591)** som dekker modularitet, sikkerhet, offentliggjøring av maskinidentitet og av-brytere for følelsesmodus, sammen med målrettede eksportkontroller i 2026 på maskinvare for beindrevet lokomosjon.

## 8. Kilder og lisenser

Data er hentet fra repositoriets JSON-filer (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) og offentlige metadata fra GitHub-repositorier. Se merknader i `.licenses/` for attribueringsvilkår.
