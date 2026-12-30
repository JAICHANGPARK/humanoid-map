# 09. Analisis Mendalam Ekosistem Robotik Humanoid China

> **Petikan (`as_of_date`)**: `2026-12-30`  
> **Data utama**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Ringkasan eksekutif: triad penyelidikan, BOM, dan pengeluaran besar-besaran

Merentasi semua 92 negara yang dijejaki dalam atlas ini, **China (`CN`)** dan **Amerika Syarikat (`US`)** membentuk duopoli global yang jelas (`Tier 1 Leader`). China mendahului di seluruh dunia dalam **platform robot yang dijejaki (49), firma rantaian bekalan domestik (29), institusi yang dipetakan (107), dan jumlah kertas kerja humanoid/lokomosi/manipulasi**. Amerika Syarikat mendahului dalam **modal yang dijejaki ($10.10B berbanding $7.30B)**, **kertas kerja model asas VLA (30,669 berbanding 26,566)**, dan **repositori sumber terbuka (114 berbanding 88)**.

| Metrik teras (2020 hingga 2026) | China (CN) | AS (US) | Korea (KR) | Jepun (JP) | Jerman (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Kertas kerja humanoid | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Kertas kerja lokomosi | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Kertas kerja manipulasi | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Kertas kerja VLA dan embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Universiti & makmal dipetakan | **107** | 103 | 13 | 31 | 21 |
| Platform robot dijejaki | **49** | 32 | 15 | 14 | 5 |
| OEM & pembangun dijejaki | **33** | 26 | 13 | 14 | 5 |
| Firma rantaian bekalan BOM teras | **29** | 13 | 11 | 9 | 9 |
| Repositori sumber terbuka | 88 | **114** | 5 | 4 | 7 |
| Dasar & piawaian | **9** | 7 | 5 | 3 | 2 |
| Pusingan pembiayaan dijejaki | **34** | 29 | 8 | 4 | 4 |
| Pembiayaan dijejaki (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Empat kluster serantau menyumbang 88% daripada 49 platform China

![Empat kluster serantau menyumbang 88% daripada 49 platform humanoid China yang dijejaki](visuals/03_china_four_cluster_architecture.png)
*Sumber: Repositori Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), setakat 2026-12-30.*

| Kluster | Platform | Peranan | Teras & infrastruktur awam | OEM & pembekal utama |
| :--- | ---: | :--- | :--- | :--- |
| **Shenzhen** (Nanshan) | 15 | Pengeluaran besar-besaran & lembah BOM | Dana AI & robotik $1.4B, Pelan Embodied AI Shenzhen (2025 hingga 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Beijing** (E-Town & Haidian) | 11 | Piawaian & pemisahan universiti | X-Humanoid (Tiangong), Dana Robotik Beijing $1.4B, Half-Marathon & World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hangzhou** (Zhejiang) | 9 | Gangguan kos diterajui pasaran | Zhejiang University, Pelan Humanoid Zhejiang (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Shanghai** (Zhangjiang) | 8 | Data latihan heterogen & VLA | OpenLoong/Qinglong, tapak latihan heterogen 5,000 m² (~100 robot), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 to GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Hab sedang muncul** | 6 | Peralihan EV & pengurang | USTC (Hefei), HIT (Harbin), pelan EV Anhui | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. 15 universiti dan makmal China teratas (OpenAlex 2020 hingga 2026)

| Kedudukan | Institusi (ID OpenAlex) | Bandar | Humanoid | Lokomosi | Manipulasi | VLA | Sitasi |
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

## 4. Peringkat platform dan peralihan OEM EV (49 platform China)

- **Campuran peringkat**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Bentuk faktor: 38 bipedal, 7 beroda, 4 kuadruped.
- **Pengganggu volum & harga Tahap 1**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, dikerahkan di seluruh NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Syarikat pemula embodied AI Tahap 2**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Peralihan OEM EV Tahap 3**: **XPeng IRON** (76 DOF, pemisahan $900M pada penilaian $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Platform rujukan terbuka negeri Tahap 4**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Shanghai, muatan 40 kg, sumber terbuka).

## 5. Rantaian bekalan BOM menegak dan kejatuhan kos (29 pembekal China)

![Penggerak dan tangan tangkas mewakili 73% daripada BOM perkakasan humanoid](visuals/01_humanoid_bom_cutaway.png)
*Sumber: Sintesis rantaian bekalan Global Humanoid Atlas (`data/supply_chain.json`, 29 pembekal China daripada 91 di seluruh dunia).*

China mengekalkan juara domestik Tahap 1 dan Tahap 2 merentasi setiap lapisan BOM: pengurang harmonik dan RV (**Leaderdrive**, **Shuanghuan**, **Laifual**), skru penggelek planet dan penggerak linear (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), motor tanpa teras/tanpa bingkai (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), tangan tangkas (**Inspire Robots**, **BrainCo**, **Linkerbot**), penderia sentuhan dan F/T (**PaXini**, **Keli**), LiDAR 3D dan penglihatan (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), silikon robotik (**D-Robotics**, **Black Sesame**), serta bateri (**CATL**, **EVE Energy**).

## 6. Repositori embodied AI sumber terbuka China terkemuka (88 dijejaki)

Repositori utama yang dipautkan secara langsung kepada perkakasan dan makmal sebenar termasuk [`taichi`](https://github.com/taichi-dev/taichi) (28.5k bintang), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k), dan [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Struktur modal, piawaian kebangsaan 2028, dan geopolitik

- **Dana panduan negeri (~$2.94B, 40% daripada $7.30B yang dijejaki)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Pusingan mega swasta & IPO**: XPeng IRON ($900M / penilaian $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), serta IPO HKEX untuk **UBTECH** (9880), **RoboSense** (2498), dan **Dobot** (2432).
- **Piawaian & kawalan**: Pendapat Panduan MIIT 2023 membawa kepada **Sistem Piawaian 2026 hingga 2028 (100+ piawaian kebangsaan di bawah SAC/TC591)** yang merangkumi kemodularan, keselamatan, pendedahan identiti mesin, dan suis mati mod emosi, di samping kawalan eksport 2026 yang disasarkan ke atas perkakasan lokomosi berkaki.

## 8. Sumber dan lesen

Data bersumber daripada JSON repositori (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/), dan metadata repositori awam GitHub. Lihat notis `.licenses/` untuk terma atribusi.
