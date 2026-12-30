# 09. Fördjupning i Kinas ekosystem för humanoid robotik

> **Ögonblicksbild (`as_of_date`)**: `2026-12-30`  
> **Primärdata**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Sammanfattning: triaden forskning, BOM och massproduktion

Bland alla 92 spårade länder i denna atlas bildar **Kina (`CN`)** och **USA (`US`)** ett tydligt globalt duopol (`Tier 1 Leader`). Kina leder globalt i **spårade robotplattformar (49), inhemska företag i försörjningskedjan (29), kartlagda institutioner (107) samt artikelvolym inom humanoider/lokomotion/manipulation**. USA leder i **spårat kapital ($10.10B mot $7.30B)**, **artiklar om VLA-grundmodeller (30,669 mot 26,566)** och **repositorier med öppen källkod (114 mot 88)**.

| Kärnmått (2020 till 2026) | Kina (CN) | USA (US) | Sydkorea (KR) | Japan (JP) | Tyskland (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Humanoid-artiklar | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Lokomotionsartiklar | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Manipulationsartiklar | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Artiklar inom VLA och embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Kartlagda universitet och labb | **107** | 103 | 13 | 31 | 21 |
| Spårade robotplattformar | **49** | 32 | 15 | 14 | 5 |
| Spårade OEM:er och utvecklare | **33** | 26 | 13 | 14 | 5 |
| Kärnföretag i BOM-försörjningskedjan | **29** | 13 | 11 | 9 | 9 |
| Repositorier med öppen källkod | 88 | **114** | 5 | 4 | 7 |
| Policyer och standarder | **9** | 7 | 5 | 3 | 2 |
| Spårade finansieringsrundor | **34** | 29 | 8 | 4 | 4 |
| Spårad finansiering (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Fyra regionala kluster står för 88% av Kinas 49 plattformar

![Fyra regionala kluster står för 88% av Kinas 49 spårade humanoidplattformar](visuals/03_china_four_cluster_architecture.png)
*Källor: Arkivet för Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), per 2026-12-30.*

| Kluster | Plattformar | Roll | Ankare och offentlig infrastruktur | Viktiga OEM:er och leverantörer |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Massproduktion och BOM-dal | AI- och robotikfond på $1.4B, Shenzhen Embodied AI Plan (2025 till 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Peking** (E-Town & Haidian) | 11 | Standarder och universitetsavknoppningar | X-Humanoid (Tiangong), Peking-robotikfond på $1.4B, Half-Marathon & World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Marknadsledd kostnadsdisruption | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Heterogena träningsdata och VLA | OpenLoong/Qinglong, 5,000 m² heterogen träningsanläggning (~100 robotar), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 till GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Framväxande nav** | 6 | Elbilsövergångar och precisionsväxlar | USTC (Hefei), HIT (Harbin), Anhui EV-plan | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Topp 15 kinesiska universitet och labb (OpenAlex 2020 till 2026)

| Rank | Institution (OpenAlex-ID) | Stad | Humanoid | Lokomotion | Manipulation | VLA | Citeringar |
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

## 4. Plattformsnivåer och övergångar från elbils-OEM:er (49 kinesiska plattformar)

- **Fördelning per fas**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Formfaktorer: 38 tvåbenta, 7 hjulförsedda, 4 fyrbenta.
- **Tier 1 volym- och prisutmanare**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, driftsatt hos NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2 startups inom embodied AI**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3 övergångar från elbils-OEM:er**: **XPeng IRON** (76 DOF, avknoppning på $900M till en värdering på $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4 statliga öppna referensplattformar**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, 40 kg nyttolast, öppen källkod).

## 5. Vertikal BOM-försörjningskedja och kostnadskollaps (29 kinesiska leverantörer)

![Aktuatorer och fingerfärdiga händer utgör 73% av BOM för humanoid hårdvara](visuals/01_humanoid_bom_cutaway.png)
*Källor: Syntes av försörjningskedjan i Global Humanoid Atlas (`data/supply_chain.json`, 29 kinesiska leverantörer bland 91 globalt).*

Kina har inhemska Tier 1- och Tier 2-mästare i varje BOM-lager: harmoniska och RV-växlar (**Leaderdrive**, **Shuanghuan**, **Laifual**), planetrullskruvar och linjära aktuatorer (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), kärnlösa/ramlösa motorer (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), fingerfärdiga händer (**Inspire Robots**, **BrainCo**, **Linkerbot**), taktila sensorer och kraft-/momentsensorer (**PaXini**, **Keli**), 3D-LiDAR och datorseende (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), robotik-chip (**D-Robotics**, **Black Sesame**) samt batterier (**CATL**, **EVE Energy**).

## 6. Ledande kinesiska repositorier med öppen källkod för embodied AI (88 spårade)

Viktiga repositorier direkt länkade till verklig hårdvara och labb inkluderar [`taichi`](https://github.com/taichi-dev/taichi) (28.5k stjärnor), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) och [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Kapitalstruktur, nationella standarder för 2028 och geopolitik

- **Statliga vägledningsfonder (~$2.94B, 40% av spårade $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Privata megarundor och börsintroduktioner (IPO)**: XPeng IRON ($900M / $6.3B värdering), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), samt HKEX-börsintroduktioner för **UBTECH** (9880), **RoboSense** (2498) och **Dobot** (2432).
- **Standarder och kontroller**: MIIT:s vägledande utlåtanden från 2023 ledde fram till **standardsystemet för 2026 till 2028 (100+ nationella standarder under SAC/TC591)** som omfattar modularitet, säkerhet, redovisning av maskinidentitet och avstängningsknappar för känsloläge, parallellt med riktade exportkontroller 2026 för hårdvara till benförsedd lokomotion.

## 8. Källor och licenser

Data hämtade från arkivets JSON-filer (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) och metadata från offentliga GitHub-repositorier. Se meddelanden i `.licenses/` för villkor om tillskrivning.
