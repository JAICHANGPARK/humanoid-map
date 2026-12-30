# 11. Глобальный справочник компаний по разработке гуманоидных роботов по странам

> `as_of_date`: `2026-12-30`
> Структурированные наборы данных: [`data/companies.json`](../../data/companies.json) (**92 компании · 19 стран**), [`data/robots.json`](../../data/robots.json) (152 платформы), [`data/investments.json`](../../data/investments.json) (101 отслеженный раунд)

В этом справочнике представлены профили **92 компаний в области гуманоидной робототехники и физического ИИ (Physical AI) из 19 стран** с прямыми перекрёстными ссылками на отслеженные аппаратные платформы, действующие репозитории с открытым исходным кодом и раскрытые раунды финансирования из `data/investments.json`. Нераскрытые показатели остаются в статусе `Undisclosed`, а не оцениваются приблизительно.

---

## 1. Глобальное распределение компаний по странам

| Страна | Код | Компаний | Отслеженное финансирование | Ведущие компании |
| :--- | :---: | ---: | ---: | :--- |
| Китай | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| США | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| Южная Корея | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| Япония | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| Франция | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| Германия | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| Индия | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| Великобритания | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| Италия | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| Объединённые Арабские Эмираты | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| Тайвань | `TW` | 2 | - | Foxconn, Techman Robot |
| Израиль | `IL` | 1 | $917M | Mentee Robotics |
| Швейцария | `CH` | 1 | $110M | ANYbotics |
| Норвегия | `NO` | 1 | $100M | 1X Technologies |
| Канада | `CA` | 1 | $58M | Sanctuary AI |
| Испания | `ES` | 1 | - | PAL Robotics |
| Польша | `PL` | 1 | - | Clone Robotics |
| Россия | `RU` | 1 | - | Sber Robotics Center |
| Саудовская Аравия | `SA` | 1 | - | QSS AI & Robots |

---

## 2. Китай (`CN`, 28 компаний)

| Компания | Страна / Город | Тип / Листинг | Флагманские платформы | Ключевые технологии | Отслеженное финансирование | Веб-сайт |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Гуанчжоу | NYSE:XPEV | XPeng IRON | ИИ-чипы Turing для автономного вождения электромобилей и стек машинного зрения, перенесённые в гуманоид IRON | $900M | [Ссылка](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Пекин | стартап | Galbot G1 | Колёсный складной двурукий гуманоид, воплощённый VLA захвата (Пекинский ун-т/BIGAI) | $746M | [Ссылка](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Шэньчжэнь | стартап | TRON 1, CL-2, Oli | Мультимодальная точечная/колёсная/стопная локомоция (TRON 1), полноразмерные Oli/CL-2 | $428M | [Ссылка](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Пекин | стартап | STAR1, L7, Q5 | Высокоскоростной электрический бипед (STAR1), Humanoid-Gym RL, ловкая кисть XHand | $340M | [Ссылка](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Шанхай | стартап | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | Актуаторы PowerFlow, middleware AimRT, AgiBot World и VLA-модель GO-1 | $283M | [Ссылка](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Ханчжоу | стартап | R1, G1, H1 / H1-2 | Недорогие актуаторы QDD, RL-локомоция sim-to-real, CycloneDDS SDK2 | $236M | [Ссылка](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Шэньчжэнь | стартап | SE01, PM01, SA01 | Естественная походка с прямыми коленями на базе RL, доступный PM01, полноразмерные SE01/T800 | $228M | [Ссылка](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Шэньчжэнь | стартап | Kuavo (夸父) | Полноразмерный гуманоид Kuavo с поддержкой HarmonyOS, пилоты на заводах и в логистике | $200M | [Ссылка](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Шанхай | стартап | GR-1, GR-2, GR-3 | Интегрированные актуаторы FSA, силомоментное управление из реабилитационной робототехники, GR-1/GR-2/GR-3 | $172M | [Ссылка](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Пекин | стартап | Booster T1, Booster K1 | Надёжные бипеды, проверенные на RoboCup (T1/K1), открытый SDK для разработчиков | $150M | [Ссылка](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Шэньчжэнь | HKEX:9880 | Walker S1, Walker S2, Walker X | Промышленные полноразмерные гуманоиды серии Walker S, автономная замена батарей, ПО для управления парком | $130M | [Ссылка](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Шэньчжэнь | стартап | Astribot S1 | Сверхбыстрый маневренный тросовый/сухожильный привод верхней части тела (Astribot S1) | $100M | [Ссылка](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Шэньчжэнь | HKEX:2432 | Dobot Atom | Цепочка поставок коботов и прецизионные манипуляторы, расширенные до полноразмерного гуманоида Atom | $97M | [Ссылка](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Ханчжоу | Physical AI | Moz1 | Базовые модели воплощённого ИИ для манипулирования деформируемыми объектами и задач с богатым контактом | $73M | [Ссылка](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Пекин | стартап | N2, Hobbs | Бипеды для скоростного марафонского бега (N2), выразительные бионические лица | $42M | [Ссылка](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Пекин | Physical AI | R1, R1 Pro | Мобильная двурукая платформа R1 в паре со сквозными (end-to-end) моделями воплощённого ИИ | $40M | [Ссылка](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Ханчжоу | промышленный OEM | Jueying X30, Lynx M20 | Всепогодные промышленные квадрупеды (X30/M20) и управление шагающими системами с расширением на гуманоидов | $30M | [Ссылка](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Сучжоу | стартап | MagicBot | Инкубированные Dreame электрические актуаторы и промышленный гуманоид MagicBot | $21M | [Ссылка](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Шэньчжэнь | стартап | TORA-ONE, DexH13 | Тактильные массивы на эффекте Холла 6D + ловкие кисти DexH13 и гуманоид TORA | $15M | [Ссылка](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Пекин | нац. центр | Tiangong (天工), Tiangong Ultra | Открытый электрический гуманоид Tiangong/TienKung, модель XR-1 VLA, бенчмарк RoboMIND | Не раскрыто | [Ссылка](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Ханчжоу | стартап | Apollo, Black Panther II | Сверхвысокоскоростная динамика шагающих роботов (спин-аут Чжэцзянского университета) | Не раскрыто | [Ссылка](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Шэньчжэнь | промышленный OEM | Pudu D7, Pudu D9 | Глобальный опыт эксплуатации коммерческих сервисных парков роботов, перенесённый на гуманоидов D7/D9 | Не раскрыто | [Ссылка](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Пекин | HKEX:1810 | CyberOne, CyberDog 2 | ИИ-экосистема умного дома и электромобилей, гуманоид CyberOne и квадрупед CyberDog | Не раскрыто | [Ссылка](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Шанхай | нац. центр | Qinglong (OpenLoong) | Открытые CAD-модели OpenAtom OpenLoong/Qinglong, C++ фреймворк без ROS, тренировочный полигон 5,000 m² | Не раскрыто | [Ссылка](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Уху | автопроизводитель (OEM) | Mornine | Двурукий гуманоид для автосалонов и заводских цехов (Mornine) | Не раскрыто | [Ссылка](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Шанхай | стартап | Xingzhe 2 | Лёгкий бионический бипед с сухожильным приводом (Xingzhe 2) | Не раскрыто | [Ссылка](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Гуанчжоу | автопроизводитель (OEM) | GoMate | Гибридная локомоция с переменным использованием колёс и ног (GoMate) | Не раскрыто | [Ссылка](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Шанхай | стартап | Forerunner K2 | Линейные актуаторы на планетарно-роликовых винтах, тяжёлый грузовой гуманоид Forerunner K2 | Не раскрыто | [Ссылка](https://www.gotokepler.com/) |

---

## 3. США (`US`, 19) и Канада (`CA`, 1)

| Компания | Страна / Город | Тип / Листинг | Флагманские платформы | Ключевые технологии | Отслеженное финансирование | Веб-сайт |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / Сан-Франциско | Physical AI | π0 / π0.5 Fleet | Универсальные базовые модели роботов π0 / π0.5 Vision-Language-Action на базе flow-matching | $2.50B | [Ссылка](https://www.pi.website/) |
| **Skild AI** | US / Питтсбург | Physical AI | Skild Brain S1 | Универсальный «мозг» робота (S1), обобщаемый на бипеды, квадрупеды и манипуляторы | $2.20B | [Ссылка](https://www.skild.ai/) |
| **Figure AI** | US / Сан-Хосе | стартап | Figure 02, Figure 03 | Сквозная (end-to-end) VLA-модель Helix + линия крупносерийного производства гуманоидов BotQ | $1.75B | [Ссылка](https://www.figure.ai/) |
| **Apptronik** | US / Остин | стартап | Apollo | Модульный электрический гуманоид Apollo + Google DeepMind Gemini Robotics | $935M | [Ссылка](https://apptronik.com/) |
| **Boston Dynamics** | US / Уолтем | промышленный OEM | Electric Atlas, Spot, Stretch | Высокомоментные электрические суставы с вращением на 360° (Electric Atlas), многолетнее лидерство в динамическом WBC | $880M | [Ссылка](https://bostondynamics.com/) |
| **Agility Robotics** | US / Танджент | стартап | Digit | Коммерческий парк по модели RaaS (Digit), массовое производство RoboFab, облачный менеджер парка Arc | $550M | [Ссылка](https://agilityrobotics.com/) |
| **Dexterity** | US / Редвуд-Сити | промышленный OEM | Mech | Многорукие супергуманоиды с физическим ИИ для разгрузки грузовиков (Mech) | $145M | [Ссылка](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Редвуд-Сити | стартап | DYNA 2.1 | Коммерческие физические агенты с высоким ROI (DYNA 2.1) для прачечных и заводов | $120M | [Ссылка](https://www.dynarobotics.com/) |
| **GITAI** | US / Торранс | стартап | S2, R1 | Радиационно-стойкие автономные космические гуманоиды и манипуляторы типа «дюймовый червь» | $45M | [Ссылка](https://gitai.tech/) |
| **Sunday Robotics** | US / Маунтин-Вью | стартап | Memo | Бытовой колёсный робот семейства ALOHA (Memo), обученный с помощью перчаток Skill Capture Gloves | $35M | [Ссылка](https://www.sunday.ai/) |
| **Persona AI** | US / Хьюстон | стартап | Persona Heavy Humanoid | Защищённый гуманоид тяжёлого класса для судоверфей, сварки и металлоконструкций | $27M | [Ссылка](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / Сан-Франциско | стартап | Phantom MK1 | Прочный промышленный и двойного назначения гуманоид с титановой рамой (Phantom MK1) | $11M | [Ссылка](https://foundation.bot/) |
| **Reflex Robotics** | US / Бруклин | стартап | Reflex One | Недорогой колёсный торсовый манипулятор + телеуправление с участием человека (human-in-the-loop) | $7M | [Ссылка](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Пало-Альто | стартап | K-Bot | Открытый гуманоид для разработчиков стоимостью до $15k (K-Bot) и инструментарий sim-to-real | $4M | [Ссылка](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Санта-Клара | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor, Isaac Sim/Lab, модель мира Cosmos, открытая гуманоидная VLA-модель GR00T N1 | Не раскрыто | [Ссылка](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Маунтин-Вью | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics, RT-2, Open X-Embodiment, физический движок MuJoCo | Не раскрыто | [Ссылка](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Остин | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | Собственные нейросети компьютерного зрения FSD, собственные линейные/поворотные актуаторы, Optimus Gen 2/3 | Не раскрыто | [Ссылка](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Пенсакола | стартап | Alex | Недорогая надёжная двуногая платформа мобильности (спин-аут IHMC) | Не раскрыто | [Ссылка](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Остин | стартап | Yogi | Компактный и дружелюбный дизайн социального и домашнего гуманоида | Не раскрыто | [Ссылка](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Ванкувер | стартап | Phoenix | Когнитивный ИИ Carbon + гидравлические высоколовкие тактильные кисти (Phoenix) | $58M | [Ссылка](https://www.sanctuary.ai/) |

---

## 4. Южная Корея (`KR`, 10) и Япония (`JP`, 9)

| Компания | Страна / Город | Тип / Листинг | Флагманские платформы | Ключевые технологии | Отслеженное финансирование | Веб-сайт |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Сеул | KRX:005380 | Electric Atlas (развёртывание) | Материнская компания Boston Dynamics, Robotics LAB, глобальные капиталовложения в развёртывание Atlas на заводах | $2.10B | [Ссылка](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Тэджон | KRX:277810 | RB-Y1, HUBO 2 | Наследие KAIST HUBO, собственные актуаторы, мобильный двурукий гуманоид RB-Y1 | $182M | [Ссылка](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Сеул | стартап | Friday | Автономный производственный гуманоид (Friday) с высоколовкими кистями | $103M | [Ссылка](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Йонъин | стартап | ALLEX | Податливые лёгкие актуаторы, опыт в носимых экзоскелетах, универсальный гуманоид ALLEX | $10M | [Ссылка](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ансан | стартап | Alice 4, Alice M1 | Наследие университета Ханян ERICA, серия ALICE для судостроения и строительства | $4M | [Ссылка](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Сеул | KRX:108490 | AI Worker, AI Sapiens | Умные актуаторы DYNAMIXEL, двурукий робот с физическим ИИ AI Worker | Не раскрыто | [Ссылка](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Сеул | KRX:066570 | CLOiD | Экосистема бытовой техники + бионический домашний/сервисный гуманоид CLOiD | Не раскрыто | [Ссылка](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Соннам | KRX:035420 | Ambidex | Облачный «мозг» ARC для робототехники, цифровые двойники, податливый манипулятор Ambidex | Не раскрыто | [Ссылка](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Сеул | Physical AI | RLDX Dexterity Model | Аппаратно-независимые базовые модели ловкости (RLDX) и 4D+ заводские датасеты | Не раскрыто | [Ссылка](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Сеул | KRX:005930 | Samsung / Rainbow Future Fleet | Подразделение Future Robotics Office, материнская компания Rainbow Robotics, ИИ для дома и автоматизации фабрик | Не раскрыто | [Ссылка](https://research.samsung.com/) |
| **Telexistence** | JP / Токио | стартап | TX SCARA, GHOST | ИИ-роботы для выкладки товаров в ритейле (TX SCARA / GHOST), масштабно внедрённые в магазинах шаговой доступности | $170M | [Ссылка](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Токио | TYO:7267 | ASIMO, Honda Avatar Robot | Пионерское наследие двуногой ходьбы на базе ZMP (ASIMO) и дистанционный робот-аватар | Не раскрыто | [Ссылка](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Токио | промышленный OEM | NEXTAGE, HRP-5P | Двурукий промышленный гуманоид NEXTAGE, внедрённый на заводах электроники и фармацевтики | Не раскрыто | [Ссылка](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Токио | стартап | Sciurus17, Foodly | Компактные ROS-совместимые гуманоиды (Sciurus17, Foodly) и образовательные ИИ-платформы | Не раскрыто | [Ссылка](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Токио | TYO:6758 | QRIO (Historical), aibo | Разработки актуаторов, КМОП-сенсоров изображения и исторических развлекательных бипедов QRIO/SDR-4X | Не раскрыто | [Ссылка](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Токио | стартап | Torobo, Torobo Arm | Исследовательские двурукие и гуманоидные платформы с управлением по крутящему моменту (Torobo) | Не раскрыто | [Ссылка](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Тоёта | TYO:7203 | Punyo, T-HR3 | Манипуляция всем телом с мягкими подушками (Punyo), Diffusion Policy, телеуправляемый T-HR3 | Не раскрыто | [Ссылка](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Кобе | TYO:7012 | Kaleido 8 / 9 | Сверхпрочный бипед для ликвидации ЧС и промышленности (Kaleido 8/9), надёжное восстановление после падений | Не раскрыто | [Ссылка](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Кавасаки | стартап | ugo | Облачно-телеуправляемый робот для охраны зданий и сервисных задач (ugo) | Не раскрыто | [Ссылка](https://mirarobotics.io/) |

---

## 5. Европа (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| Компания | Страна / Город | Тип / Листинг | Флагманские платформы | Ключевые технологии | Отслеженное финансирование | Веб-сайт |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Метцинген | стартап | 4NE-1, MiPA, MAiRA | Когнитивная робототехника с силовой обратной связью, облако Neuraverse, 4NE-1 в дизайне Porsche | $1.52B | [Ссылка](https://neura-robotics.com/) |
| **Agile Robots** | DE / Мюнхен | промышленный OEM | Diana 7, Agile ONE | Наследие силомоментного управления DLR, промышленные ИИ-системы Diana/Agile ONE | $220M | [Ссылка](https://www.agile-robots.com/) |
| **Devanthro** | DE / Мюнхен | стартап | Robody | Податливый костно-мышечный гуманоид телеприсутствия с сухожильным приводом (Robody) | Не раскрыто | [Ссылка](https://www.devanthro.com/) |
| **1X Technologies** | NO / Мосс | стартап | NEO, EVE | Мягкие податливые сухожильные актуаторы, безопасный для дома гуманоид NEO, при поддержке OpenAI | $100M | [Ссылка](https://www.1x.tech/) |
| **Wandercraft** | FR / Париж | стартап | Atalante X, Calvin 40 | Самобалансирующиеся клинические экзоскелеты (Atalante), расширяющиеся в промышленные гуманоиды | $75M | [Ссылка](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Париж | стартап | Mirokaï, Miroki | Стилизованные сервисные гуманоиды на катящемся шаре (Mirokaï/Miroki) для больниц | $16M | [Ссылка](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Париж | промышленный OEM | NAO, Pepper | Культовые платформы взаимодействия человека и робота (NAO, Pepper), широко используемые в образовании и исследованиях | Не раскрыто | [Ссылка](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Бордо | стартап | Reachy 2 | Открытый выразительный двурукий робот Reachy 2, интегрированный с Hugging Face LeRobot | Не раскрыто | [Ссылка](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / Лондон | стартап | HMND 01 | Модульная колёсно-двуногая промышленная платформа HMND 01 для заводов и логистики | $50M | [Ссылка](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Фалмут | промышленный OEM | Ameca, Mesmer | Сверхвыразительная лицевая аниматроника и социальный андроид для HRI (Ameca) | Не раскрыто | [Ссылка](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Безана-ин-Брианца | стартап | RoBee | Сертифицированный по CE когнитивный промышленный гуманоид (RoBee) для безопасной работы на заводах ЕС | $30M | [Ссылка](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Генуя | стартап | GENE.01 | Промышленный спин-аут IIT iCub/ergoCub, выводящий GENE.01 в серийное производство | Не раскрыто | [Ссылка](https://www.iit.it/) |
| **PAL Robotics** | ES / Барселона | промышленный OEM | TALOS, Kangaroo, TIAGo | Флагманские европейские исследовательские гуманоиды (TALOS, Kangaroo, REEM-C, TIAGo) | Не раскрыто | [Ссылка](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Вроцлав | стартап | Clone Alpha, Protoclone | Костно-мышечные андроиды с гидравлическими/пневматическими искусственными мышцами (Clone Alpha) | Не раскрыто | [Ссылка](https://clonerobotics.com/) |
| **ANYbotics** | CH / Цюрих | промышленный OEM | ANYmal, ANYmal X | Спин-аут ETH Zurich RSL, сертифицированный по ATEX промышленный квадрупед (ANYmal) | $110M | [Ссылка](https://www.anybotics.com/) |

---

## 6. Тайвань (`TW`), Индия (`IN`), Израиль (`IL`), Ближний Восток (`AE`, `SA`) и Россия (`RU`)

| Компания | Страна / Город | Тип / Листинг | Флагманские платформы | Ключевые технологии | Отслеженное финансирование | Веб-сайт |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / Нью-Тайбэй | TWSE:2317 | Nurabot | Глобальный масштаб контрактного производства (EMS), цифровые двойники NVIDIA Isaac, ассистент Nurabot | Не раскрыто | [Ссылка](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Таоюань | TWSE:4585 | TM Humanoid | Коботы с интегрированным зрением при поддержке Quanta, расширяющиеся до двурукого TM Humanoid | Не раскрыто | [Ссылка](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Нойда | промышленный OEM | Elixis / Humanoid R&D | Лидер в области AMR/ASRS при поддержке Reliance, выходящий на рынок промышленных гуманоидов | $132M | [Ссылка](https://addverb.com/) |
| **Muks Robotics** | IN / Пуна | стартап | Spaceo M1 | Индийские прототипы универсальных ИИ-гуманоидов (Spaceo M1) | Не раскрыто | [Ссылка](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Хайдарабад | стартап | Svaya Bimanual / Quadruped | Коботы с контролем силы и бимануальные гуманоидные/экзоскелетные системы (партнёр DRDO) | Не раскрыто | [Ссылка](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Тель-Авив | стартап | MenteeBot | Гуманоид на базе нейросетевого обучения только по зрению (sim-to-real), приобретённый Mobileye | $917M | [Ссылка](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Дубай | публичный OEM | M1.5 Patrol | Автономные наземные машины и охранно-патрульные платформы с физическим ИИ (M1.5) | Не раскрыто | [Ссылка](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Абу-Даби | нац. центр | TII Humanoid (ARRC) | Центр автономной робототехники ATRC + гуманоидная лаборатория NVIDIA NVAITC на базе Jetson Thor | Не раскрыто | [Ссылка](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Эр-Рияд | стартап | Sara, Muhammad | Двуязычные арабо-английские выразительные гуманоиды (Sara и Muhammad) | Не раскрыто | [Ссылка](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Москва | публичный OEM | Green | Корпоративная лаборатория ИИ и воплощённой робототехники (прототип гуманоида Green) | Не раскрыто | [Ссылка](https://www.sberbank.com/) |
