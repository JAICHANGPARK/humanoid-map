# 09. Pogłębiona analiza chińskiego ekosystemu robotyki humanoidalnej

> **Migawka (`as_of_date`)**: `2026-12-30`  
> **Dane źródłowe**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Podsumowanie wykonawcze: triada badań, BOM i masowej produkcji

Wśród wszystkich 92 krajów śledzonych w tym atlasie **Chiny (`CN`)** i **Stany Zjednoczone (`US`)** tworzą wyraźny globalny duopol (`Tier 1 Leader`). Chiny przodują na świecie pod względem **śledzonych platform robotów (49), krajowych firm łańcucha dostaw (29), zmapowanych instytucji (107) oraz wolumenu publikacji o humanoidach, lokomocji i manipulacji**. Stany Zjednoczone prowadzą pod względem **śledzonego kapitału ($10.10B wobec $7.30B)**, **publikacji o modelach bazowych VLA (30,669 wobec 26,566)** oraz **repozytoriów open-source (114 wobec 88)**.

| Kluczowa metryka (2020 do 2026) | Chiny (CN) | USA (US) | Korea (KR) | Japonia (JP) | Niemcy (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Publikacje o humanoidach | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Publikacje o lokomocji | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Publikacje o manipulacji | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Publikacje o VLA i ucieleśnionej AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Zmapowane uniwersytety i laboratoria | **107** | 103 | 13 | 31 | 21 |
| Śledzone platformy robotów | **49** | 32 | 15 | 14 | 5 |
| Śledzeni producenci OEM i twórcy | **33** | 26 | 13 | 14 | 5 |
| Kluczowe firmy łańcucha dostaw BOM | **29** | 13 | 11 | 9 | 9 |
| Repozytoria open-source | 88 | **114** | 5 | 4 | 7 |
| Polityki i normy | **9** | 7 | 5 | 3 | 2 |
| Śledzone rundy finansowania | **34** | 29 | 8 | 4 | 4 |
| Śledzone finansowanie (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Cztery klastry regionalne skupiają 88% spośród 49 platform w Chinach

![Cztery klastry regionalne skupiają 88% spośród 49 śledzonych chińskich platform humanoidalnych](visuals/03_china_four_cluster_architecture.png)
*Źródła: repozytorium Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), stan na 2026-12-30.*

| Klaster | Platformy | Rola | Kotwice i infrastruktura publiczna | Kluczowi OEM i dostawcy |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Masowa produkcja i dolina BOM | Fundusz AI i robotyki $1.4B, Shenzhen Embodied AI Plan (2025 do 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Pekin** (E-Town i Haidian) | 11 | Normy i spinouty uniwersyteckie | X-Humanoid (Tiangong), Beijing Robotics Fund $1.4B, Half-Marathon i World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Rynkowa presja kosztowa | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Szanghaj** (Zhangjiang) | 8 | Heterogeniczne dane treningowe i VLA | OpenLoong/Qinglong, heterogeniczny poligon treningowy 5,000 m² (~100 robotów), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 do GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Wschodzące huby** | 6 | Ekspansja z branży EV i przekładnie | USTC (Hefei), HIT (Harbin), plan EV w Anhui | XPeng IRON, GAC GoMate (Guangzhou), MagicLab i Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Top 15 chińskich uniwersytetów i laboratoriów (OpenAlex 2020 do 2026)

| Pozycja | Instytucja (OpenAlex ID) | Miasto | Humanoid | Lokomocja | Manipulacja | VLA | Cytowania |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Pekin | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Szanghaj | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Pekin | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Pekin | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Pekin | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Pekin | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Szanghaj | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Pekin | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Szanghaj | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Pekin | 264 | 129 | 864 | 869 | 983,676 |

## 4. Poziomy platform i ekspansja producentów EV OEM (49 chińskich platform)

- **Struktura etapów**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Formy konstrukcyjne: 38 dwunożnych, 7 na kołach, 4 czworonożne.
- **Tier 1 (skala i przełom cenowy)**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, wdrażany w NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2 (startupy ucieleśnionej AI)**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3 (ekspansja producentów EV OEM)**: **XPeng IRON** (76 DOF, wydzielenie o wartości $900M przy wycenie $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4 (państwowe otwarte platformy referencyjne)**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Szanghaj, udźwig 40 kg, open source).

## 5. Pionowy łańcuch dostaw BOM i redukcja kosztów (29 chińskich dostawców)

![Siłowniki i zręczne dłonie odpowiadają za 73% kosztu BOM sprzętu humanoidalnego](visuals/01_humanoid_bom_cutaway.png)
*Źródła: synteza łańcucha dostaw Global Humanoid Atlas (`data/supply_chain.json`, 29 chińskich dostawców spośród 91 globalnie).*

Chiny utrzymują krajowych liderów Tier 1 i Tier 2 w każdej warstwie BOM: przekładnie falowe i RV (**Leaderdrive**, **Shuanghuan**, **Laifual**), planetarne śruby rolkowe i siłowniki liniowe (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), silniki bezrdzeniowe i bezramkowe (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), zręczne dłonie (**Inspire Robots**, **BrainCo**, **Linkerbot**), sensory dotykowe i F/T (**PaXini**, **Keli**), 3D LiDAR i wizja (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), krzem dla robotyki (**D-Robotics**, **Black Sesame**) oraz akumulatory (**CATL**, **EVE Energy**).

## 6. Czołowe chińskie repozytoria open-source ucieleśnionej AI (88 śledzonych)

Kluczowe repozytoria powiązane bezpośrednio z rzeczywistym sprzętem i laboratoriami to [`taichi`](https://github.com/taichi-dev/taichi) (28.5k gwiazdek), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) oraz [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Struktura kapitału, normy krajowe 2028 i geopolityka

- **Państwowe fundusze celowe (~$2.94B, 40% ze śledzonych $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Prywatne megarundy i IPO**: XPeng IRON ($900M / wycena $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), a także debiuty IPO na HKEX dla **UBTECH** (9880), **RoboSense** (2498) i **Dobot** (2432).
- **Normy i kontrole**: Wytyczne MIIT z 2023 roku zapoczątkowały **System Norm 2026 do 2028 (100+ norm krajowych w ramach SAC/TC591)** obejmujący modułowość, bezpieczeństwo, ujawnianie tożsamości maszyny i wyłączniki trybu emocji, równolegle z ukierunkowanymi kontrolami eksportowymi z 2026 roku dotyczącymi sprzętu do lokomocji kroczącej.

## 8. Źródła i licencje

Dane pochodzą z plików JSON repozytorium (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) oraz publicznych metadanych repozytoriów GitHub. Warunki atrybucji znajdują się w plikach `.licenses/`.
