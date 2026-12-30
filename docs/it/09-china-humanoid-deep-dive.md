# 09. Approfondimento sull'ecosistema della robotica umanoide in Cina

> **Snapshot (`as_of_date`)**: `2026-12-30`  
> **Dati primari**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Sintesi esecutiva: triade ricerca, BOM e produzione di massa

Tra tutti i 92 paesi monitorati in questo atlante, la **Cina (`CN`)** e gli **Stati Uniti (`US`)** formano un chiaro duopolio globale (`Tier 1 Leader`). La Cina guida a livello mondiale per **piattaforme robotiche monitorate (49), aziende domestiche della catena di fornitura (29), istituzioni mappate (107) e volume di articoli su umanoidi, locomozione e manipolazione**. Gli Stati Uniti guidano per **capitali monitorati ($10.10B vs $7.30B)**, **articoli sui modelli fondazionali VLA (30,669 vs 26,566)** e **repository open-source (114 vs 88)**.

| Metrica principale (2020-2026) | Cina (CN) | USA (US) | Corea (KR) | Giappone (JP) | Germania (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Articoli sugli umanoidi | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Articoli sulla locomozione | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Articoli sulla manipolazione | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Articoli su VLA ed Embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Università e laboratori mappati | **107** | 103 | 13 | 31 | 21 |
| Piattaforme robotiche monitorate | **49** | 32 | 15 | 14 | 5 |
| OEM e sviluppatori monitorati | **33** | 26 | 13 | 14 | 5 |
| Aziende core della catena BOM | **29** | 13 | 11 | 9 | 9 |
| Repository open-source | 88 | **114** | 5 | 4 | 7 |
| Politiche e standard | **9** | 7 | 5 | 3 | 2 |
| Round di finanziamento monitorati | **34** | 29 | 8 | 4 | 4 |
| Finanziamenti monitorati (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Quattro cluster regionali rappresentano l'88% delle 49 piattaforme cinesi

![Quattro cluster regionali rappresentano l'88% delle 49 piattaforme umanoidi cinesi monitorate](visuals/03_china_four_cluster_architecture.png)
*Fonti: repository Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), al 2026-12-30.*

| Cluster | Piattaforme | Ruolo | Poli principali e infrastrutture pubbliche | OEM e fornitori chiave |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Produzione di massa e valle della BOM | Fondo AI & robotica da $1.4B, Piano Embodied AI di Shenzhen (2025-2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Pechino** (E-Town e Haidian) | 11 | Standard e spin-off universitari | X-Humanoid (Tiangong), Fondo Robotica di Pechino da $1.4B, Mezza maratona e World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Riduzione dei costi guidata dal mercato | Zhejiang University, Piano Umanoidi dello Zhejiang (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Dati di addestramento eterogenei e VLA | OpenLoong/Qinglong, centro di addestramento eterogeneo da 5,000 m² (~100 robot), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1-GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Hub emergenti** | 6 | Crossover EV e riduttori | USTC (Hefei), HIT (Harbin), piano EV dell'Anhui | XPeng IRON, GAC GoMate (Guangzhou), MagicLab e Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Prime 15 università e laboratori cinesi (OpenAlex 2020-2026)

| Posizione | Istituzione (OpenAlex ID) | Città | Umanoide | Locomozione | Manipolazione | VLA | Citazioni |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Pechino | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Shanghai | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Pechino | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Pechino | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Pechino | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Pechino | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Shanghai | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Pechino | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Shanghai | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Pechino | 264 | 129 | 864 | 869 | 983,676 |

## 4. Livelli delle piattaforme e crossover dei costruttori EV (49 piattaforme cinesi)

- **Mix per fase**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Fattori di forma: 38 bipedi, 7 su ruote, 4 quadrupedi.
- **Tier 1 leader per volumi e disruption di prezzo**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, impiegati negli stabilimenti NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2 startup di Embodied AI**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3 crossover di OEM EV**: **XPeng IRON** (76 DOF, spin-off da $900M con valutazione di $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4 piattaforme statali aperte di riferimento**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, carico utile di 40 kg, open source).

## 5. Catena di fornitura BOM verticale e crollo dei costi (29 fornitori cinesi)

![Attuatori e mani destre rappresentano il 73% della BOM hardware di un umanoide](visuals/01_humanoid_bom_cutaway.png)
*Fonti: sintesi della catena di fornitura del Global Humanoid Atlas (`data/supply_chain.json`, 29 fornitori cinesi su 91 a livello globale).*

La Cina mantiene campioni nazionali Tier 1 e Tier 2 in ogni strato della BOM: riduttori armonici e RV (**Leaderdrive**, **Shuanghuan**, **Laifual**), viti a rulli planetari e attuatori lineari (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), motori coreless/frameless (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), mani destre (**Inspire Robots**, **BrainCo**, **Linkerbot**), sensori tattili e di forza/coppia F/T (**PaXini**, **Keli**), LiDAR 3D e visione (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), silicio per la robotica (**D-Robotics**, **Black Sesame**) e batterie (**CATL**, **EVE Energy**).

## 6. Principali repository cinesi open-source di Embodied AI (88 monitorati)

Tra i repository principali collegati direttamente ad hardware reale e laboratori figurano [`taichi`](https://github.com/taichi-dev/taichi) (28.5k stelle), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) e [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Struttura del capitale, standard nazionali 2028 e geopolitica

- **Fondi statali di indirizzo (~$2.94B, 40% dei $7.30B monitorati)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Mega-round privati e IPO**: XPeng IRON ($900M / val. $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), oltre alle IPO su HKEX di **UBTECH** (9880), **RoboSense** (2498) e **Dobot** (2432).
- **Standard e controlli**: le Linee guida MIIT del 2023 hanno portato al **Sistema di standard 2026-2028 (100+ standard nazionali sotto SAC/TC591)** che copre modularità, sicurezza, dichiarazione dell'identità macchina e interruttori di disattivazione della modalità emotiva, affiancati dai controlli mirati alle esportazioni del 2026 sull'hardware per la locomozione su zampe.

## 8. Fonti e licenze

Dati estratti dai JSON del repository (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) e metadati pubblici dei repository GitHub. Vedere gli avvisi in `.licenses/` per i termini di attribuzione.
