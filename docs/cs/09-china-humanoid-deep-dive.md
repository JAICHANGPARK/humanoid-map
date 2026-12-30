# 09. Hloubková analýza čínského ekosystému humanoidní robotiky

> **Snímek (`as_of_date`)**: `2026-12-30`  
> **Primární data**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Shrnutí: triáda výzkumu, BOM a masové výroby

Ze všech 92 sledovaných zemí v tomto atlasu tvoří **Čína (`CN`)** a **Spojené státy (`US`)** jasný globální duopol (`Tier 1 Leader`). Čína vede celosvětově v počtu **sledovaných robotických platforem (49), domácích firem v dodavatelském řetězci (29), mapovaných institucí (107) a v objemu článků o humanoidech, lokomoci a manipulaci**. Spojené státy vedou ve **sledovaném kapitálu ($10.10B vs $7.30B)**, **článcích o základových modelech VLA (30,669 vs 26,566)** a **open-source repozitářích (114 vs 88)**.

| Klíčová metrika (2020 až 2026) | Čína (CN) | USA (US) | Korea (KR) | Japonsko (JP) | Německo (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Články o humanoidech | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Články o lokomoci | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Články o manipulaci | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Články o VLA a embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Mapované univerzity a laboratoře | **107** | 103 | 13 | 31 | 21 |
| Sledované robotické platformy | **49** | 32 | 15 | 14 | 5 |
| Sledovaní výrobci OEM a vývojáři | **33** | 26 | 13 | 14 | 5 |
| Klíčové firmy v dodavatelském řetězci BOM | **29** | 13 | 11 | 9 | 9 |
| Open-source repozitáře | 88 | **114** | 5 | 4 | 7 |
| Politiky a normy | **9** | 7 | 5 | 3 | 2 |
| Sledovaná kola financování | **34** | 29 | 8 | 4 | 4 |
| Sledované financování (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Čtyři regionální klastry tvoří 88% ze 49 čínských platforem

![Čtyři regionální klastry tvoří 88% ze 49 sledovaných čínských humanoidních platforem](visuals/03_china_four_cluster_architecture.png)
*Zdroje: Repozitář Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), stav k 2026-12-30.*

| Klastr | Platformy | Role | Pilíře a veřejná infrastruktura | Klíčoví výrobci OEM a dodavatelé |
| :--- | ---: | :--- | :--- | :--- |
| **Šen-čen** (Nanshan) | 15 | Údolí masové výroby a BOM | Fond AI a robotiky ve výši $1.4B, plán Shenzhen Embodied AI Plan (2025 až 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Peking** (E-Town a Haidian) | 11 | Normy a univerzitní spin-outy | X-Humanoid (Tiangong), Beijing Robotics Fund ve výši $1.4B, půlmaraton a World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Chang-čou** (Zhejiang) | 9 | Tržně tažená cenová disrupce | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Šanghaj** (Zhangjiang) | 8 | Heterogenní trénovací data a VLA | OpenLoong/Qinglong, heterogenní trénovací polygon o rozloze 5,000 m² (~100 robotů), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 až GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Rozvíjející se centra** | 6 | Přesahy z oblasti EV a reduktory | USTC (Hefei), HIT (Harbin), plán pro EV v provincii Anhui | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. 15 nejlepších čínských univerzit a laboratoří (OpenAlex 2020 až 2026)

| Pořadí | Instituce (OpenAlex ID) | Město | Humanoid | Lokomoce | Manipulace | VLA | Citace |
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

## 4. Úrovně platforem a přesahy od výrobců elektromobilů (49 čínských platforem)

- **Rozdělení podle fáze**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Konstrukční provedení: 38 bipedálních, 7 kolových, 4 čtyřnohé.
- **Tier 1: objemoví a cenoví disruptoři**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, nasazeno v NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2: startupy v oblasti embodied AI**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3: přesahy od výrobců elektromobilů (OEM)**: **XPeng IRON** (76 DOF, spin-out $900M při valuaci $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4: státní otevřené referenční platformy**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Šanghaj, nosnost 40 kg, open source).

## 5. Vertikální dodavatelský řetězec BOM a propad nákladů (29 čínských dodavatelů)

![Aktuátory a obratné ruce tvoří 73% hardwarového kusovníku (BOM) humanoida](visuals/01_humanoid_bom_cutaway.png)
*Zdroje: Syntéza dodavatelského řetězce Global Humanoid Atlas (`data/supply_chain.json`, 29 čínských dodavatelů z celkových 91 globálně).*

Čína si udržuje domácí šampióny úrovně Tier 1 a Tier 2 napříč každou vrstvou BOM: harmonické a RV reduktory (**Leaderdrive**, **Shuanghuan**, **Laifual**), planetární válečkové šrouby a lineární aktuátory (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), bezjádrové a bezrámové motory (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), obratné ruce (**Inspire Robots**, **BrainCo**, **Linkerbot**), taktilní a silově-momentové (F/T) senzory (**PaXini**, **Keli**), 3D LiDAR a strojové vidění (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), čipy pro robotiku (**D-Robotics**, **Black Sesame**) a baterie (**CATL**, **EVE Energy**).

## 6. Přední čínské open-source repozitáře pro embodied AI (88 sledovaných)

Mezi klíčové repozitáře přímo napojené na reálný hardware a laboratoře patří [`taichi`](https://github.com/taichi-dev/taichi) (28.5k hvězdiček), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) a [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Kapitálová struktura, národní normy do roku 2028 a geopolitika

- **Státní podpůrné fondy (~$2.94B, 40% ze sledovaných $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Soukromá megakola a IPO**: XPeng IRON ($900M / valuace $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), plus IPO na HKEX pro **UBTECH** (9880), **RoboSense** (2498) a **Dobot** (2432).
- **Normy a kontroly**: Řídící stanoviska MIIT z roku 2023 vedla ke vzniku **systému norem 2026 až 2028 (100+ národních norem pod SAC/TC591)** pokrývajícího modularitu, bezpečnost, označování identity stroje a vypínače režimu emocí, spolu s cílenými vývozními kontrolami na hardware kráčející lokomoce z roku 2026.

## 8. Zdroje a licence

Data pocházejí ze souborů JSON v repozitáři (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) a veřejných metadat repozitářů na GitHubu. Podmínky uvádění zdrojů viz oznámení v `.licenses/`.
