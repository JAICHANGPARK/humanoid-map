# 09. Diepgaande analyse van het Chinese ecosysteem voor humanoïde robotica

> **Peildatum (`as_of_date`)**: `2026-12-30`  
> **Primaire data**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Managementsamenvatting: triade van onderzoek, BOM en massaproductie

Over alle 92 gevolgde landen in deze atlas vormen **China (`CN`)** en de **Verenigde Staten (`US`)** een duidelijk wereldwijd duopolie (`Tier 1 Leader`). China loopt wereldwijd voorop in **gevolgde robotplatformen (49), binnenlandse bedrijven in de toeleveringsketen (29), gekarteerde instellingen (107) en het volume van papers over humanoïden, locomotie en manipulatie**. De Verenigde Staten leiden in **gevolgd kapitaal ($10.10B vs $7.30B)**, **papers over VLA-fundamentmodellen (30,669 vs 26,566)** en **open-source repository's (114 vs 88)**.

| Kernstatistiek (2020 tot 2026) | China (CN) | VS (US) | Korea (KR) | Japan (JP) | Duitsland (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Humanoïde papers | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Locomotie-papers | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Manipulatie-papers | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Papers over VLA en belichaamde AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Gekarteerde universiteiten & labs | **107** | 103 | 13 | 31 | 21 |
| Gevolgde robotplatformen | **49** | 32 | 15 | 14 | 5 |
| Gevolgde OEM's & ontwikkelaars | **33** | 26 | 13 | 14 | 5 |
| Kernbedrijven in de BOM-toeleveringsketen | **29** | 13 | 11 | 9 | 9 |
| Open-source repository's | 88 | **114** | 5 | 4 | 7 |
| Beleidsmaatregelen & normen | **9** | 7 | 5 | 3 | 2 |
| Gevolgde financieringsrondes | **34** | 29 | 8 | 4 | 4 |
| Gevolgde financiering (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Vier regionale clusters zijn goed voor 88% van China's 49 platformen

![Vier regionale clusters zijn goed voor 88% van China's 49 gevolgde humanoïde platformen](visuals/03_china_four_cluster_architecture.png)
*Bronnen: Repository van de Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), per 2026-12-30.*

| Cluster | Platformen | Rol | Ankers & publieke infrastructuur | Belangrijkste OEM's & leveranciers |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Massaproductie & BOM-vallei | $1.4B AI- & roboticafonds, Shenzhen Embodied AI Plan (2025 tot 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Beijing** (E-Town & Haidian) | 11 | Normen & universitaire spin-outs | X-Humanoid (Tiangong), $1.4B Beijing Robotics Fund, Half-Marathon & World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Marktgeleide kostendoorbraak | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Heterogene trainingsdata & VLA | OpenLoong/Qinglong, 5,000 m² heterogeen trainingsterrein (~100 robots), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 tot GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Opkomende hubs** | 6 | EV-cross-overs & reductoren | USTC (Hefei), HIT (Harbin), Anhui EV-plan | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Top 15 Chinese universiteiten en labs (OpenAlex 2020 tot 2026)

| Rang | Instelling (OpenAlex ID) | Stad | Humanoïde | Locomotie | Manipulatie | VLA | Citaties |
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

## 4. Platformcategorieën en EV-OEM-cross-overs (49 Chinese platformen)

- **Verdeling naar fase**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Vormfactoren: 38 tweevoetig, 7 op wielen, 4 viervoetig.
- **Tier 1 volume- en prijsverstoorders**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, ingezet bij NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2 startups voor belichaamde AI**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3 EV-OEM-cross-overs**: **XPeng IRON** (76 DOF, $900M spin-out tegen een waardering van $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4 open referentieplatformen van de overheid**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, laadvermogen 40 kg, open source).

## 5. Verticale BOM-toeleveringsketen en kostendaling (29 Chinese leveranciers)

![Actuatoren en behendige robothanden vormen 73% van de hardware-BOM van een humanoïde robot](visuals/01_humanoid_bom_cutaway.png)
*Bronnen: Synthese van de toeleveringsketen uit de Global Humanoid Atlas (`data/supply_chain.json`, 29 Chinese leveranciers van de 91 wereldwijd).*

China beschikt over binnenlandse Tier 1- en Tier 2-koplopers in elke laag van de BOM: harmonische en RV-reductoren (**Leaderdrive**, **Shuanghuan**, **Laifual**), planetaire rolspindels en lineaire actuatoren (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), kernloze/frameloze motoren (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), behendige robothanden (**Inspire Robots**, **BrainCo**, **Linkerbot**), tactiele en F/T-sensoren (**PaXini**, **Keli**), 3D-LiDAR en visie (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), robotica-chips (**D-Robotics**, **Black Sesame**) en batterijen (**CATL**, **EVE Energy**).

## 6. Toonaangevende Chinese open-source repository's voor belichaamde AI (88 gevolgd)

Belangrijke repository's die rechtstreeks gekoppeld zijn aan echte hardware en labs zijn onder meer [`taichi`](https://github.com/taichi-dev/taichi) (28.5k sterren), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) en [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Kapitaalstructuur, nationale normen voor 2028 en geopolitiek

- **Sturingsfondsen van de overheid (~$2.94B, 40% van de gevolgde $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Private megarondes & IPO's**: XPeng IRON ($900M / waardering $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), plus beursgangen aan de HKEX voor **UBTECH** (9880), **RoboSense** (2498) en **Dobot** (2432).
- **Normen & controles**: De richtlijnen van het MIIT uit 2023 leidden tot het **Standaardensysteem 2026 tot 2028 (100+ nationale normen onder SAC/TC591)** dat modulariteit, veiligheid, bekendmaking van machine-identiteit en uitschakelschakelaars voor emotiemodi omvat, naast gerichte exportcontroles uit 2026 op hardware voor locomotie met benen.

## 8. Bronnen en licenties

Data afkomstig uit repository-JSON's (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) en openbare GitHub-repositorymetadata. Raadpleeg de meldingen in `.licenses/` voor toeschrijvingsvoorwaarden.
