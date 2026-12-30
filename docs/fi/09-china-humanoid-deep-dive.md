# 09. Syväkatsaus Kiinan humanoidirobotiikan ekosysteemiin

> **Tilannekuva (`as_of_date`)**: `2026-12-30`  
> **Ensisijainen data**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Tiivistelmä: tutkimus, BOM ja massatuotanto -kolmikko

Kaikkien tämän atlaksen 92 seuratun maan joukossa **Kiina (`CN`)** ja **Yhdysvallat (`US`)** muodostavat selkeän globaalin duopolin (`Tier 1 Leader`). Kiina johtaa maailmanlaajuisesti **seuratuissa robottialustoissa (49), kotimaisissa toimitusketjuyrityksissä (29), kartoitetuissa instituutioissa (107) sekä humanoidi-, liikkumis- ja manipulaatioartikkelien määrässä**. Yhdysvallat johtaa **seuratussa pääomassa ($10.10B vs $7.30B)**, **VLA-perustamalliartikkeleissa (30,669 vs 26,566)** sekä **avoimen lähdekoodin tietovarastoissa (114 vs 88)**.

| Keskeinen mittari (2020-2026) | Kiina (CN) | Yhdysvallat (US) | Korea (KR) | Japani (JP) | Saksa (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Humanoidiartikkelit | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Liikkumisartikkelit | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Manipulaatioartikkelit | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| VLA- ja ruumiillistuneen tekoälyn artikkelit | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Kartoitetut yliopistot ja laboratoriot | **107** | 103 | 13 | 31 | 21 |
| Seuratut robottialustat | **49** | 32 | 15 | 14 | 5 |
| Seuratut OEM-valmistajat ja kehittäjät | **33** | 26 | 13 | 14 | 5 |
| Keskeiset BOM-toimitusketjuyritykset | **29** | 13 | 11 | 9 | 9 |
| Avoimen lähdekoodin tietovarastot | 88 | **114** | 5 | 4 | 7 |
| Politiikat ja standardit | **9** | 7 | 5 | 3 | 2 |
| Seuratut rahoituskierrokset | **34** | 29 | 8 | 4 | 4 |
| Seurattu rahoitus (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Neljä alueellista klusteria kattaa 88% Kiinan 49 alustasta

![Neljä alueellista klusteria kattaa 88% Kiinan 49 seuratusta humanoidialustasta](visuals/03_china_four_cluster_architecture.png)
*Lähteet: Global Humanoid Atlas -tietovarasto (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), tilanne 2026-12-30.*

| Klusteri | Alustat | Rooli | Ankkurit ja julkinen infrastruktuuri | Keskeiset OEM:t ja toimittajat |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Massatuotanto ja BOM-laakso | $1.4B tekoäly- ja robotiikkarahasto, Shenzhen Embodied AI Plan (2025-2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Beijing** (E-Town & Haidian) | 11 | Standardit ja yliopisto-spinoutit | X-Humanoid (Tiangong), $1.4B Beijing Robotics Fund, Half-Marathon & World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Markkinavetoinen kustannushäirintä | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Heterogeeninen koulutusdata ja VLA | OpenLoong/Qinglong, 5,000 m² heterogeeninen koulutuskeskus (~100 robottia), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1-GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Nousevat keskukset** | 6 | EV-laajentumiset ja vaihteistot | USTC (Hefei), HIT (Harbin), Anhui EV plan | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Kiinan 15 huippuyliopistoa ja -laboratoriota (OpenAlex 2020-2026)

| Sija | Instituutio (OpenAlex ID) | Kaupunki | Humanoidi | Liikkuminen | Manipulaatio | VLA | Viittaukset |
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

## 4. Alustatasot ja sähköautovalmistajien (EV OEM) laajentumiset (49 kiinalaista alustaa)

- **Vaihejakauma**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Rakennemuodot: 38 kaksijalkaista, 7 pyörällistä, 4 nelijalkaista.
- **Tier 1 -volyymi- ja hintahaastajat**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, käytössä tehtailla NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2 -ruumiillistuneen tekoälyn startupit**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3 -sähköautovalmistajien (EV OEM) laajentumiset**: **XPeng IRON** (76 DOF, $900M spin-out arvostuksella $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4 -valtion avoimet referenssialustat**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, 40 kg hyötykuorma, avoin lähdekoodi).

## 5. Vertikaalinen BOM-toimitusketju ja kustannusromahdus (29 kiinalaista toimittajaa)

![Toimilaitteet ja näppärät kädet muodostavat 73% humanoidilaitteiston osaluettelosta (BOM)](visuals/01_humanoid_bom_cutaway.png)
*Lähteet: Global Humanoid Atlas -toimitusketjusynteesi (`data/supply_chain.json`, 29 kiinalaista toimittajaa 91 globaalista toimittajasta).*

Kiinalla on Tier 1- ja Tier 2 -tason kotimaiset kärkitoimijat jokaisessa BOM-kerroksessa: harmoniset ja RV-alennusvaihteet (**Leaderdrive**, **Shuanghuan**, **Laifual**), planeettarullaruuvit ja lineaariset toimilaitteet (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), raudattomat ja kehyksettömät moottorit (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), näppärät robottikädet (**Inspire Robots**, **BrainCo**, **Linkerbot**), tunto- ja voima-momenttianturit (**PaXini**, **Keli**), 3D LiDAR ja konenäkö (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), robotiikkapiirit (**D-Robotics**, **Black Sesame**) sekä akut (**CATL**, **EVE Energy**).

## 6. Johtavat kiinalaiset avoimen lähdekoodin ruumiillistuneen tekoälyn tietovarastot (88 seurattua)

Keskeisiin suoraan todelliseen laitteistoon ja laboratorioihin kytkeytyviin tietovarastoihin kuuluvat [`taichi`](https://github.com/taichi-dev/taichi) (28.5k tähteä), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) ja [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Pääomarakenne, vuoden 2028 kansalliset standardit ja geopolitiikka

- **Valtion ohjausrahastot (~$2.94B, 40% seuratusta $7.30B summasta)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Yksityiset megakierrokset ja listautumiset (IPO)**: XPeng IRON ($900M / $6.3B arvostus), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M) sekä HKEX-listautumiset yrityksille **UBTECH** (9880), **RoboSense** (2498) ja **Dobot** (2432).
- **Standardit ja valvonta**: MIIT 2023 Guiding Opinions -ohjeistus johti **vuosien 2026-2028 standardijärjestelmään (100+ kansallista standardia komiteassa SAC/TC591)**, joka kattaa modulaarisuuden, turvallisuuden, koneidentiteetin ilmoittamisen ja tunnetilan sammutuskytkimet sekä kohdennetut vuoden 2026 vientivalvontatoimet jalkaliikkumisen laitteistoille.

## 8. Lähteet ja lisenssit

Data on kerätty tietovaraston JSON-tiedostoista (`data/*.json`), [OpenAlex API](https://openalex.org/) -rajapinnasta (CC0), [arXiv API](https://arxiv.org/) -rajapinnasta sekä GitHubin julkisista tietovarastojen metatiedoista. Katso nimeämisehdot ilmoituksista hakemistossa `.licenses/`.
