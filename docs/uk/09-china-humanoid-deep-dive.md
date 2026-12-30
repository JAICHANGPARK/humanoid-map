# 09. Глибокий огляд екосистеми гуманоїдної робототехніки Китаю

> **Знімок (`as_of_date`)**: `2026-12-30`  
> **Первинні дані**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Резюме: тріада досліджень, BOM та масового виробництва

Серед усіх 92 відстежуваних країн у цьому атласі **Китай (`CN`)** та **Сполучені Штати (`US`)** утворюють чітку глобальну дуополію (`Tier 1 Leader`). Китай лідирує у світі за кількістю **відстежуваних платформ роботів (49), локальних компаній ланцюга постачання (29), картографованих установ (107) та обсягом наукових статей із гуманоїдів, локомоції й маніпуляцій**. Сполучені Штати лідирують за **відстеженим капіталом ($10.10B проти $7.30B)**, **статтями про фундаментальні моделі VLA (30,669 проти 26,566)** та **open-source репозиторіями (114 проти 88)**.

| Ключова метрика (2020 - 2026) | Китай (CN) | США (US) | Корея (KR) | Японія (JP) | Німеччина (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Статті про гуманоїдів | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Статті про локомоцію | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Статті про маніпуляції | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Статті про VLA та втілений ШІ | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Картографовані університети та лабораторії | **107** | 103 | 13 | 31 | 21 |
| Відстежувані платформи роботів | **49** | 32 | 15 | 14 | 5 |
| Відстежувані OEM та розробники | **33** | 26 | 13 | 14 | 5 |
| Ключові компанії ланцюга постачання BOM | **29** | 13 | 11 | 9 | 9 |
| Репозиторії з відкритим кодом | 88 | **114** | 5 | 4 | 7 |
| Політики та стандарти | **9** | 7 | 5 | 3 | 2 |
| Відстежувані раунди фінансування | **34** | 29 | 8 | 4 | 4 |
| Відстежуване фінансування (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Чотири регіональні кластери зосереджують 88% із 49 платформ Китаю

![Чотири регіональні кластери зосереджують 88% із 49 відстежуваних гуманоїдних платформ Китаю](visuals/03_china_four_cluster_architecture.png)
*Джерела: репозиторій Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), станом на 2026-12-30.*

| Кластер | Платформи | Роль | Якорі та державна інфраструктура | Ключові OEM і постачальники |
| :--- | ---: | :--- | :--- | :--- |
| **Шеньчжень** (Nanshan) | 15 | Масове виробництво та долина BOM | Фонд ШІ та робототехніки на $1.4B, План розвитку втіленого ШІ Шеньчженя (2025 - 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Пекін** (E-Town і Haidian) | 11 | Стандарти та університетські спін-аути | X-Humanoid (Tiangong), Пекінський фонд робототехніки на $1.4B, Half-Marathon та World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Ханчжоу** (Zhejiang) | 9 | Ринково керований ціновий прорив | Zhejiang University, План розвитку гуманоїдів Чжецзяну (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Шанхай** (Zhangjiang) | 8 | Гетерогенні навчальні дані та VLA | OpenLoong/Qinglong, гетерогенний тренувальний полігон площею 5,000 m² (~100 роботів), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 - GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Нові хаби** | 6 | Кросовери з EV та редуктори | USTC (Hefei), HIT (Harbin), план розвитку EV в Аньхої | XPeng IRON, GAC GoMate (Guangzhou), MagicLab і Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. Топ-15 китайських університетів і лабораторій (OpenAlex 2020 - 2026)

| Місце | Установа (OpenAlex ID) | Місто | Гуманоїди | Локомоція | Маніпуляції | VLA | Цитування |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Пекін | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Шанхай | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Ханчжоу | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Пекін | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Пекін | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Харбін | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Пекін | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Пекін | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Шанхай | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Пекін | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Хефей | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Шанхай | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Ухань | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Гуанчжоу | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Пекін | 264 | 129 | 864 | 869 | 983,676 |

## 4. Рівні платформ і кросовери з EV-виробниками (49 китайських платформ)

- **Розподіл за стадіями**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Формфактори: 38 двоногих, 7 колісних, 4 чотириногих.
- **Лідери обсягів і цінової руйнації (Tier 1)**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, розгорнуто на заводах NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Стартапи втіленого ШІ (Tier 2)**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Кросовери з виробниками електромобілів (Tier 3)**: **XPeng IRON** (76 DOF, спін-аут на $900M за оцінки $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Державні відкриті референсні платформи (Tier 4)**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (Шанхай, вантажопідйомність 40 kg, відкритий вихідний код).

## 5. Вертикальний ланцюг постачання BOM і зниження вартості (29 китайських постачальників)

![Актуатори та спритні кисті становлять 73% апаратної собівартості (BOM) гуманоїда](visuals/01_humanoid_bom_cutaway.png)
*Джерела: узагальнення ланцюга постачання Global Humanoid Atlas (`data/supply_chain.json`, 29 китайських постачальників серед 91 у світі).*

Китай утримує національних чемпіонів Tier 1 і Tier 2 на кожному рівні BOM: хвильові та циклоїдальні RV-редуктори (**Leaderdrive**, **Shuanghuan**, **Laifual**), планетарні роликові гвинти та лінійні актуатори (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), безсердечникові/безкаркасні двигуни (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), спритні кисті (**Inspire Robots**, **BrainCo**, **Linkerbot**), тактильні датчики та датчики сили/моменту (F/T) (**PaXini**, **Keli**), 3D-лідари та камери технічного зору (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), робототехнічні чипи (**D-Robotics**, **Black Sesame**) та акумулятори (**CATL**, **EVE Energy**).

## 6. Провідні китайські open-source репозиторії втіленого ШІ (88 відстежуваних)

Ключові репозиторії, безпосередньо пов'язані з реальним обладнанням і лабораторіями, включають [`taichi`](https://github.com/taichi-dev/taichi) (28.5k зірок), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) та [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Структура капіталу, національні стандарти 2028 року та геополітика

- **Державні цільові фонди (~$2.94B, 40% із відстежених $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Приватні мегараунди та IPO**: XPeng IRON ($900M / оцінка $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), а також IPO на HKEX для **UBTECH** (9880), **RoboSense** (2498) та **Dobot** (2432).
- **Стандарти та контроль**: Керівні висновки MIIT 2023 року заклали основу для **Системи стандартів 2026 - 2028 років (100+ національних стандартів у межах SAC/TC591)**, що охоплює модульність, безпеку, розкриття ідентифікатора машини та вимикачі режиму емоцій, поряд із точковим експортним контролем 2026 року щодо обладнання для крокуючої локомоції.

## 8. Джерела та ліцензії

Дані отримано з JSON-файлів репозиторію (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) та публічних метаданих репозиторіїв GitHub. Умови зазначення авторства див. у повідомленнях `.licenses/`.
