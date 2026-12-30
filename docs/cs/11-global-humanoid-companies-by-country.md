# 11. Globální adresář výrobců humanoidních robotů podle zemí

> `as_of_date`: `2026-12-30`
> Strukturované datové sady: [`data/companies.json`](../../data/companies.json) (**92 společností · 19 zemí**), [`data/robots.json`](../../data/robots.json) (152 platforem), [`data/investments.json`](../../data/investments.json) (101 sledovaných investičních kol)

Tento adresář představuje profily **92 společností z oblasti humanoidní robotiky a Physical AI v 19 zemích**, přímo provázané se sledovanými hardwarovými platformami, aktivními open-source repozitáři a zveřejněnými investičními koly z `data/investments.json`. Nezveřejněné údaje zůstávají uvedeny jako `Undisclosed`, nikoli odhadovány.

---

## 1. Globální rozložení společností podle zemí

| Země | Kód | Společnosti | Sledované financování | Přední společnosti |
| :--- | :---: | ---: | ---: | :--- |
| Čína | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| Spojené státy | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| Jižní Korea | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| Japonsko | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| Francie | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| Německo | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| Indie | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| Spojené království | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| Itálie | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| Spojené arabské emiráty | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| Tchaj-wan | `TW` | 2 | - | Foxconn, Techman Robot |
| Izrael | `IL` | 1 | $917M | Mentee Robotics |
| Švýcarsko | `CH` | 1 | $110M | ANYbotics |
| Norsko | `NO` | 1 | $100M | 1X Technologies |
| Kanada | `CA` | 1 | $58M | Sanctuary AI |
| Španělsko | `ES` | 1 | - | PAL Robotics |
| Polsko | `PL` | 1 | - | Clone Robotics |
| Rusko | `RU` | 1 | - | Sber Robotics Center |
| Saúdská Arábie | `SA` | 1 | - | QSS AI & Robots |

---

## 2. Čína (`CN`, 28 společností)

| Společnost | Země / Město | Typ / Burza | Vlajkové platformy | Klíčová technologie | Sledované financování | Web |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Guangzhou | NYSE:XPEV | XPeng IRON | Čipy Turing AI pro autonomní řízení EV a vizuální stack přenesený do humanoida IRON | $900M | [Odkaz](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Beijing | startup | Galbot G1 | Skládací kolový dvouramenný humanoid, vtělené uchopovací VLA (Peking Univ./BIGAI) | $746M | [Odkaz](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Shenzhen | startup | TRON 1, CL-2, Oli | Multimodální lokomoce bod/kolo/chodidlo (TRON 1), plnohodnotné modely Oli/CL-2 | $428M | [Odkaz](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Beijing | startup | STAR1, L7, Q5 | Vysokorychlostní elektrický biped (STAR1), Humanoid-Gym RL, obratná ruka XHand | $340M | [Odkaz](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Shanghai | startup | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | Aktuátory PowerFlow, middleware AimRT, AgiBot World a GO-1 VLA | $283M | [Odkaz](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Hangzhou | startup | R1, G1, H1 / H1-2 | Cenově dostupné QDD aktuátory, RL sim-to-real lokomoce, CycloneDDS SDK2 | $236M | [Odkaz](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Shenzhen | startup | SE01, PM01, SA01 | RL pro přirozenou chůzi s propnutými koleny, levný PM01, plnohodnotné modely SE01/T800 | $228M | [Odkaz](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Shenzhen | startup | Kuavo (夸父) | Plnohodnotný humanoid Kuavo kompatibilní s HarmonyOS, pilotní provozy ve výrobě a logistice | $200M | [Odkaz](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Shanghai | startup | GR-1, GR-2, GR-3 | Integrované aktuátory FSA, silové řízení vycházející z rehabilitace, GR-1/GR-2/GR-3 | $172M | [Odkaz](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Beijing | startup | Booster T1, Booster K1 | Odolní bipedi ověření na soutěži RoboCup (T1/K1), otevřené vývojářské SDK | $150M | [Odkaz](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Shenzhen | HKEX:9880 | Walker S1, Walker S2, Walker X | Průmyslová plnohodnotná řada Walker S, autonomní výměna baterií, flotilový software | $130M | [Odkaz](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Shenzhen | startup | Astribot S1 | Ultrarychlý mrštný lanovodný/šlachový pohon horní poloviny těla (Astribot S1) | $100M | [Odkaz](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Shenzhen | HKEX:2432 | Dobot Atom | Dodavatelský řetězec kobotů a přesná ramena rozšířená na plnohodnotného humanoida Atom | $97M | [Odkaz](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Hangzhou | physical_ai | Moz1 | Základové modely vtělené AI pro manipulaci s deformovatelnými objekty a kontakty | $73M | [Odkaz](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Beijing | startup | N2, Hobbs | Vysokorychlostní maratonští bipedi (N2), expresivní bionické obličeje | $42M | [Odkaz](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Beijing | physical_ai | R1, R1 Pro | Mobilní dvouramenný hardware R1 propojený s end-to-end modely vtělené AI | $40M | [Odkaz](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Hangzhou | industrial_oem | Jueying X30, Lynx M20 | Průmysloví kvadrupédi do každého počasí (X30/M20) a řízení chůze rozšiřované na humanoidy | $30M | [Odkaz](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Suzhou | startup | MagicBot | Elektrické aktuátory inkubované v Dreame a průmyslový humanoid MagicBot | $21M | [Odkaz](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Shenzhen | startup | TORA-ONE, DexH13 | Hallovy 6D taktilní senzorové matice + obratné ruce DexH13 a humanoid TORA | $15M | [Odkaz](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Beijing | national_center | Tiangong (天工), Tiangong Ultra | Open-source elektrický humanoid Tiangong/TienKung, XR-1 VLA, benchmark RoboMIND | Undisclosed | [Odkaz](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Hangzhou | startup | Apollo, Black Panther II | Ultrarychlá dynamika kráčejících robotů vzešlá z Zhejiang University | Undisclosed | [Odkaz](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Shenzhen | industrial_oem | Pudu D7, Pudu D9 | Zkušenosti z globálních flotil komerčních servisních robotů přenesené na humanoidy D7/D9 | Undisclosed | [Odkaz](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Beijing | HKEX:1810 | CyberOne, CyberDog 2 | AI ekosystém chytré domácnosti a EV, humanoid CyberOne a kvadrupéd CyberDog | Undisclosed | [Odkaz](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Shanghai | national_center | Qinglong (OpenLoong) | Open-source CAD OpenAtom OpenLoong/Qinglong, C++ framework bez ROS, trénovací plocha 5,000 m² | Undisclosed | [Odkaz](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Wuhu | automotive_oem | Mornine | Dvouramenný humanoid Mornine pro autosalony a továrny | Undisclosed | [Odkaz](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Shanghai | startup | Xingzhe 2 | Lehký biped s bionickým šlachovým pohonem (Xingzhe 2) | Undisclosed | [Odkaz](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Guangzhou | automotive_oem | GoMate | Hybridní lokomoce s proměnlivým režimem kola a nohy (GoMate) | Undisclosed | [Odkaz](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Shanghai | startup | Forerunner K2 | Lineární aktuátory s planetovým válečkovým šroubem, těžkotonážní Forerunner K2 | Undisclosed | [Odkaz](https://www.gotokepler.com/) |

---

## 3. Spojené státy (`US`, 19) a Kanada (`CA`, 1)

| Společnost | Země / Město | Typ / Burza | Vlajkové platformy | Klíčová technologie | Sledované financování | Web |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / San Francisco | physical_ai | π0 / π0.5 Fleet | Univerzální základové modely robotů π0 / π0.5 typu Vision-Language-Action s flow-matchingem | $2.50B | [Odkaz](https://www.pi.website/) |
| **Skild AI** | US / Pittsburgh | physical_ai | Skild Brain S1 | Univerzální robotický mozek (S1) generalizovaný napříč bipedy, kvadrupédy a rameny | $2.20B | [Odkaz](https://www.skild.ai/) |
| **Figure AI** | US / San Jose | startup | Figure 02, Figure 03 | End-to-end VLA Helix + velkosériová výrobní linka humanoidů BotQ | $1.75B | [Odkaz](https://www.figure.ai/) |
| **Apptronik** | US / Austin | startup | Apollo | Modulární elektrický humanoid Apollo + Google DeepMind Gemini Robotics | $935M | [Odkaz](https://apptronik.com/) |
| **Boston Dynamics** | US / Waltham | industrial_oem | Electric Atlas, Spot, Stretch | 360° elektrické klouby s vysokým momentem (Electric Atlas), desetiletí vedení v oblasti dynamického WBC | $880M | [Odkaz](https://bostondynamics.com/) |
| **Agility Robotics** | US / Tangent | startup | Digit | Komerční flotila RaaS (Digit), hromadná výroba RoboFab, cloudový správce flotily Arc | $550M | [Odkaz](https://agilityrobotics.com/) |
| **Dexterity** | US / Redwood City | industrial_oem | Mech | Víceramenní superhumanoidi Physical AI pro vykládku kamionů (Mech) | $145M | [Odkaz](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Redwood City | startup | DYNA 2.1 | Komerční fyzikální agenti s vysokou návratností investic (DYNA 2.1) pro prádelny a továrny | $120M | [Odkaz](https://www.dynarobotics.com/) |
| **GITAI** | US / Torrance | startup | S2, R1 | Autonomní vesmírní humanoidní a housenkoví manipulátoři odolní vůči radiaci | $45M | [Odkaz](https://gitai.tech/) |
| **Sunday Robotics** | US / Mountain View | startup | Memo | Domácí kolový robot linie ALOHA (Memo) trénovaný pomocí rukavic Skill Capture Gloves | $35M | [Odkaz](https://www.sunday.ai/) |
| **Persona AI** | US / Houston | startup | Persona Heavy Humanoid | Odolný humanoid pro těžký průmysl navržený pro loděnice, svařování a ocelářství | $27M | [Odkaz](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / San Francisco | startup | Phantom MK1 | Odolný průmyslový humanoid s titanovým rámem pro dvojí použití (Phantom MK1) | $11M | [Odkaz](https://foundation.bot/) |
| **Reflex Robotics** | US / Brooklyn | startup | Reflex One | Cenově dostupný kolový torzní manipulátor + teleoperace s člověkem ve smyčce | $7M | [Odkaz](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Palo Alto | startup | K-Bot | Open-source vývojářský humanoid pod $15k (K-Bot) a sim-to-real toolchain | $4M | [Odkaz](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Santa Clara | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor, Isaac Sim/Lab, world model Cosmos, otevřený humanoidní VLA GR00T N1 | Undisclosed | [Odkaz](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Mountain View | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics, RT-2, Open X-Embodiment, fyzikální engine MuJoCo | Undisclosed | [Odkaz](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Austin | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | Vlastní neuronové sítě FSD čistě na bázi vidění, vlastní lineární a rotační aktuátory, Optimus Gen 2/3 | Undisclosed | [Odkaz](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Pensacola | startup | Alex | Cenově dostupná odolná bipedální mobilita vzešlá z IHMC | Undisclosed | [Odkaz](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Austin | startup | Yogi | Kompaktní přívětivý sociální a domácí humanoidní design | Undisclosed | [Odkaz](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Vancouver | startup | Phoenix | Kognitivní AI Carbon + hydraulické vysoce obratné taktilní ruce (Phoenix) | $58M | [Odkaz](https://www.sanctuary.ai/) |

---

## 4. Jižní Korea (`KR`, 10) a Japonsko (`JP`, 9)

| Společnost | Země / Město | Typ / Burza | Vlajkové platformy | Klíčová technologie | Sledované financování | Web |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Seoul | KRX:005380 | Electric Atlas (nasazení) | Mateřská společnost Boston Dynamics, Robotics LAB, investice do globálního nasazení robotů Atlas v továrnách | $2.10B | [Odkaz](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Daejeon | KRX:277810 | RB-Y1, HUBO 2 | Linie KAIST HUBO, vlastní aktuátory, mobilní dvouramenný humanoid RB-Y1 | $182M | [Odkaz](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Seoul | startup | Friday | Autonomní výrobní humanoid (Friday) s vysoce obratnýma rukama | $103M | [Odkaz](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Yongin | startup | ALLEX | Poddajné lehké aktuátory, zkušenosti z nositelných exoskeletů, univerzální humanoid ALLEX | $10M | [Odkaz](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ansan | startup | Alice 4, Alice M1 | Linie Hanyang Univ. ERICA, řada ALICE pro stavbu lodí a stavebnictví | $4M | [Odkaz](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Seoul | KRX:108490 | AI Worker, AI Sapiens | Chytré aktuátory DYNAMIXEL, dvouramenný AI Worker pro Physical AI | Undisclosed | [Odkaz](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Seoul | KRX:066570 | CLOiD | Ekosystém domácích spotřebičů + bionický domácí a servisní humanoid CLOiD | Undisclosed | [Odkaz](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Seongnam | KRX:035420 | Ambidex | Cloudová robotika ARC, digitální dvojčata, poddajný manipulátor Ambidex | Undisclosed | [Odkaz](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Seoul | physical_ai | RLDX Dexterity Model | Základové modely obratnosti nezávislé na hardwaru (RLDX) a 4D+ tovární datasety | Undisclosed | [Odkaz](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Seoul | KRX:005930 | Samsung / Rainbow Future Fleet | Future Robotics Office, vlastník Rainbow Robotics, AI domácnost a automatizace továren (fab) | Undisclosed | [Odkaz](https://research.samsung.com/) |
| **Telexistence** | JP / Tokyo | startup | TX SCARA, GHOST | AI roboti pro doplňování zboží v maloobchodě (TX SCARA / GHOST) masově nasazení v samoobsluhách | $170M | [Odkaz](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Tokyo | TYO:7267 | ASIMO, Honda Avatar Robot | Průkopnický odkaz bipedální chůze ZMP (ASIMO) a vzdálený avatarový robot | Undisclosed | [Odkaz](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Tokyo | industrial_oem | NEXTAGE, HRP-5P | Průmyslový dvouramenný humanoid NEXTAGE nasazený v továrnách na elektroniku a farmacii | Undisclosed | [Odkaz](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Tokyo | startup | Sciurus17, Foodly | Kompaktní humanoidi nativně postavení na ROS (Sciurus17, Foodly) a vzdělávací platformy AI | Undisclosed | [Odkaz](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Tokyo | TYO:6758 | QRIO (historický), aibo | Výzkum a vývoj aktuátorů, obrazových snímačů CMOS a historických zábavních bipedů QRIO/SDR-4X | Undisclosed | [Odkaz](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Tokyo | startup | Torobo, Torobo Arm | Momentově řízené výzkumné dvouramenné a humanoidní platformy (Torobo) | Undisclosed | [Odkaz](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Toyota | TYO:7203 | Punyo, T-HR3 | Celotělová manipulace pomocí měkkých bublin (Punyo), Diffusion Policy, teleoperovaný T-HR3 | Undisclosed | [Odkaz](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Kobe | TYO:7012 | Kaleido 8 / 9 | Těžký průmyslový a záchranářský biped (Kaleido 8/9), robustní zotavení po pádu | Undisclosed | [Odkaz](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Kawasaki | startup | ugo | Cloudově teleoperovaný robot pro ostrahu budov a služby (ugo) | Undisclosed | [Odkaz](https://mirarobotics.io/) |

---

## 5. Evropa (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| Společnost | Země / Město | Typ / Burza | Vlajkové platformy | Klíčová technologie | Sledované financování | Web |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Metzingen | startup | 4NE-1, MiPA, MAiRA | Kognitivní robotika se silovou zpětnou vazbou, cloud Neuraverse, 4NE-1 v designu Porsche | $1.52B | [Odkaz](https://neura-robotics.com/) |
| **Agile Robots** | DE / Munich | industrial_oem | Diana 7, Agile ONE | Zázemí momentového řízení z DLR, průmyslové AI systémy Diana/Agile ONE | $220M | [Odkaz](https://www.agile-robots.com/) |
| **Devanthro** | DE / Munich | startup | Robody | Poddajný muskuloskeletální humanoid pro teleprezenci poháněný šlachami (Robody) | Undisclosed | [Odkaz](https://www.devanthro.com/) |
| **1X Technologies** | NO / Moss | startup | NEO, EVE | Měkké poddajné aktuátory se šlachovým pohonem, humanoid NEO bezpečný pro domácnost, podpořeno OpenAI | $100M | [Odkaz](https://www.1x.tech/) |
| **Wandercraft** | FR / Paris | startup | Atalante X, Calvin 40 | Samovyvažovací klinické exoskelety (Atalante) rozšiřované na průmyslové humanoidy | $75M | [Odkaz](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Paris | startup | Mirokaï, Miroki | Stylizovaní servisní humanoidi pohybující se na kouli (Mirokaï/Miroki) pro nemocnice | $16M | [Odkaz](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Paris | industrial_oem | NAO, Pepper | Ikonické platformy pro HRI (NAO, Pepper) široce využívané ve světovém vzdělávání a výzkumu | Undisclosed | [Odkaz](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Bordeaux | startup | Reachy 2 | Open-source expresivní dvouramenný Reachy 2 integrovaný s Hugging Face LeRobot | Undisclosed | [Odkaz](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / London | startup | HMND 01 | Modulární kolová/bipedální průmyslová platforma HMND 01 pro továrny a logistiku | $50M | [Odkaz](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Falmouth | industrial_oem | Ameca, Mesmer | Vysoce expresivní obličejová animatronika a sociální HRI android (Ameca) | Undisclosed | [Odkaz](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Besana in Brianza | startup | RoBee | Kognitivní průmyslový humanoid s certifikací CE (RoBee) navržený pro bezpečnost v továrnách EU | $30M | [Odkaz](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Genoa | startup | GENE.01 | Průmyslový spin-out z IIT iCub/ergoCub převádějící GENE.01 do sériové výroby | Undisclosed | [Odkaz](https://www.iit.it/) |
| **PAL Robotics** | ES / Barcelona | industrial_oem | TALOS, Kangaroo, TIAGo | Vlajkoví výzkumní humanoidi EU (TALOS, Kangaroo, REEM-C, TIAGo) | Undisclosed | [Odkaz](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Wroclaw | startup | Clone Alpha, Protoclone | Muskuloskeletální androidi s hydraulickými/pneumatickými umělými svaly (Clone Alpha) | Undisclosed | [Odkaz](https://clonerobotics.com/) |
| **ANYbotics** | CH / Zurich | industrial_oem | ANYmal, ANYmal X | Spin-out z ETH Zurich RSL, průmyslový kvadrupéd s certifikací ATEX (ANYmal) | $110M | [Odkaz](https://www.anybotics.com/) |

---

## 6. Tchaj-wan (`TW`), Indie (`IN`), Izrael (`IL`), Blízký východ (`AE`, `SA`) a Rusko (`RU`)

| Společnost | Země / Město | Typ / Burza | Vlajkové platformy | Klíčová technologie | Sledované financování | Web |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / New Taipei | TWSE:2317 | Nurabot | Globální měřítko smluvní výroby EMS, digitální dvojčata NVIDIA Isaac, asistent Nurabot | Undisclosed | [Odkaz](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Taoyuan | TWSE:4585 | TM Humanoid | Koboty s integrovaným viděním podporované společností Quanta rozšiřované na dvouramenného humanoida TM Humanoid | Undisclosed | [Odkaz](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Noida | industrial_oem | Elixis / Vývoj humanoidů | Lídr v oblasti AMR/ASRS podporovaný společností Reliance expandující do průmyslových humanoidů | $132M | [Odkaz](https://addverb.com/) |
| **Muks Robotics** | IN / Pune | startup | Spaceo M1 | Indické prototypy univerzálního AI humanoida (Spaceo M1) | Undisclosed | [Odkaz](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Hyderabad | startup | Svaya Bimanual / Quadruped | Silově řízené koboty a bimanuální humanoidní/exoskeletové systémy (partner DRDO) | Undisclosed | [Odkaz](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Tel Aviv | startup | MenteeBot | Humanoid se sim-to-real neuronovým učením čistě na bázi vidění získaný společností Mobileye | $917M | [Odkaz](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Dubai | public_oem | M1.5 Patrol | Autonomní pozemní vozidla a bezpečnostní hlídkové platformy Physical AI (M1.5) | Undisclosed | [Odkaz](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Abu Dhabi | national_center | TII Humanoid (ARRC) | Centrum autonomní robotiky ATRC + humanoidní laboratoř NVIDIA NVAITC Jetson Thor | Undisclosed | [Odkaz](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Riyadh | startup | Sara, Muhammad | Dvojjazyční arabsko-angličtí expresivní humanoidi (Sara & Muhammad) | Undisclosed | [Odkaz](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Moscow | public_oem | Green | Podniková laboratoř AI a vtělené robotiky (prototyp humanoida Green) | Undisclosed | [Odkaz](https://www.sberbank.com/) |
