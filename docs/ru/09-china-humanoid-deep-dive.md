# 09. Глубокий анализ экосистемы гуманоидной робототехники Китая

> **Снимок (`as_of_date`)**: `2026-12-30`  
> **Основные данные**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Резюме: триада исследований, BOM и массового производства

Среди всех 92 стран атласа **Китай (`CN`)** и **США (`US`)** образуют явную глобальную дуополию (`Tier 1 Leader`). Китай лидирует в мире по числу **отслеживаемых робототехнических платформ (49), локальных поставщиков (29), картированных организаций (107) и объему статей по гуманоидам, локомоции и манипуляции**. США лидируют по **объему капитала ($10.10B против $7.30B)**, **статьям по базовым моделям VLA (30,669 против 26,566)** и **open-source репозиториям (114 против 88)**.

| Ключевая метрика (2020-2026) | Китай (CN) | США (US) | Корея (KR) | Япония (JP) | Германия (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Гуманоидные статьи | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Статьи по локомоции | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Статьи по манипуляции | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Статьи по VLA и embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Картированные вузы и лаборатории | **107** | 103 | 13 | 31 | 21 |
| Отслеживаемые платформы роботов | **49** | 32 | 15 | 14 | 5 |
| Отслеживаемые OEM и разработчики | **33** | 26 | 13 | 14 | 5 |
| Ключевые поставщики BOM | **29** | 13 | 11 | 9 | 9 |
| Open-source репозитории | 88 | **114** | 5 | 4 | 7 |
| Политики и стандарты | **9** | 7 | 5 | 3 | 2 |
| Отслеживаемые раунды инвестиций | **34** | 29 | 8 | 4 | 4 |
| Отслеживаемое финансирование (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Четыре региональных кластера обеспечивают 88% из 49 платформ Китая

![Четыре региональных кластера обеспечивают 88% из 49 отслеживаемых гуманоидных платформ Китая](visuals/03_china_four_cluster_architecture.png)
*Sources: Global Humanoid Atlas repository (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), as of 2026-12-30.*

| Кластер | Платформы | Роль | Якоря и госинфраструктура | Ключевые OEM и поставщики |
| :--- | ---: | :--- | :--- | :--- |
| **Шэньчжэнь** (Наньшань) | 15 | Массовое производство и долина BOM | Фонд ИИ и робототехники $1.4B, план Shenzhen Embodied AI (2025-2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Пекин** (E-Town и Хайдянь) | 11 | Стандарты и университетские спин-оффы | X-Humanoid (Tiangong), фонд робототехники Пекина $1.4B, полумарафон и World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Ханчжоу** (Чжэцзян) | 9 | Рыночное снижение цен | Чжэцзянский университет, план Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Шанхай** (Чжанцзян) | 8 | Гетерогенные обучающие данные и VLA | OpenLoong/Qinglong, полигон 5,000 м² (~100 роботов), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 to GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Растущие хабы** | 6 | Выход автопроизводителей и редукторы | USTC (Хэфэй), HIT (Харбин), EV-план Аньхоя | XPeng IRON, GAC GoMate (Гуанчжоу), MagicLab & Leaderdrive (Сучжоу), Chery Mornine (Уху), HIT (Харбин) |

## 3. Топ-15 китайских университетов и лабораторий (OpenAlex 2020-2026)

| Место | Организация (OpenAlex ID) | Город | Humanoid | Locomotion | Manipulation | VLA | Цитирования |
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

## 4. Эшелоны платформ и выход EV OEM (49 китайских платформ)

- **Стадии**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Форм-факторы: 38 двуногих, 7 колесных, 4 четвероногих.
- **Tier 1 лидеры объема и цены**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, внедрения на заводах NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tier 2 стартапы embodied AI**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tier 3 кроссоверы EV OEM**: **XPeng IRON** (76 DOF, выделение с $900M при оценке $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tier 4 открытые референсные платформы**: **Tiangong / Tiangong Ultra** (Пекин, X-Humanoid), **Qinglong / OpenLoong** (Шанхай, грузоподъемность 40 кг, open source).

## 5. Вертикальная цепочка поставок BOM и снижение цены (29 китайских поставщиков)

![Приводы и ловкие кисти составляют 73% себестоимости аппаратной части гуманоида](visuals/01_humanoid_bom_cutaway.png)
*Sources: Global Humanoid Atlas supply-chain synthesis (`data/supply_chain.json`, 29 Chinese suppliers among 91 globally).*

Китай располагает сильными внутренними производителями Tier 1 и Tier 2 на каждом уровне BOM: волновые и RV-редукторы (**Leaderdrive**, **Shuanghuan**, **Laifual**), планетарные роликовинтовые передачи и линейные приводы (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), бескорпусные и безсердечниковые моторы (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), ловкие кисти (**Inspire Robots**, **BrainCo**, **Linkerbot**), тактильные и силомоментные датчики (**PaXini**, **Keli**), 3D-лидары и зрение (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), чипы для робототехники (**D-Robotics**, **Black Sesame**), аккумуляторы (**CATL**, **EVE Energy**).

## 6. Ведущие китайские open-source репозитории embodied AI (88 отслеживаемых)

Ключевые проекты, напрямую связанные с реальным железом и лабораториями: [`taichi`](https://github.com/taichi-dev/taichi) (28.5k звезд), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) и [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Структура капитала, нацстандарты 2028 года и геополитика

- **Государственные направляющие фонды (~$2.94B, 40% от $7.30B)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **Частные мегараунды и IPO**: XPeng IRON ($900M / оценка $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), а также IPO на HKEX для **UBTECH** (9880), **RoboSense** (2498) и **Dobot** (2432).
- **Стандарты и контроль**: руководящие принципы MIIT 2023 года переросли в **систему стандартов 2026-2028 годов (100+ нацстандартов при SAC/TC591)**, охватывающую модульность, безопасность, раскрытие машинной идентичности и выключатели эмоционального режима, наряду с целевым экспортным контролем 2026 года на шагающее железо.

## 8. Источники и лицензии

Данные основаны на JSON-файлах репозитория (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) и публичных метаданных GitHub. Условия атрибуции см. в `.licenses/`.
