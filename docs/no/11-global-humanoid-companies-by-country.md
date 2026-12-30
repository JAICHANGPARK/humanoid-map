# 11. Global katalog over humanoidrobotselskaper etter land

> `as_of_date`: `2026-12-30`
> Strukturerte datasett: [`data/companies.json`](../../data/companies.json) (**92 selskaper · 19 land**), [`data/robots.json`](../../data/robots.json) (152 plattformer), [`data/investments.json`](../../data/investments.json) (101 sporede runder)

Denne katalogen profilerer **92 selskaper innen humanoid robotikk og fysisk AI på tvers av 19 land**, krysskoblet direkte mot sporede maskinvareplattformer, aktive åpen kildekode-arkiver og oppgitte finansieringsrunder fra `data/investments.json`. Ikke-oppgitte tall forblir `Undisclosed` i stedet for å bli estimert.

---

## 1. Global selskapsfordeling etter land

| Land | Kode | Selskaper | Sporet finansiering | Ledende selskaper |
| :--- | :---: | ---: | ---: | :--- |
| Kina | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| USA | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| Sør-Korea | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| Japan | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| Frankrike | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| Tyskland | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| India | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| Storbritannia | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| Italia | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| De forente arabiske emirater | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| Taiwan | `TW` | 2 | - | Foxconn, Techman Robot |
| Israel | `IL` | 1 | $917M | Mentee Robotics |
| Sveits | `CH` | 1 | $110M | ANYbotics |
| Norge | `NO` | 1 | $100M | 1X Technologies |
| Canada | `CA` | 1 | $58M | Sanctuary AI |
| Spania | `ES` | 1 | - | PAL Robotics |
| Polen | `PL` | 1 | - | Clone Robotics |
| Russland | `RU` | 1 | - | Sber Robotics Center |
| Saudi-Arabia | `SA` | 1 | - | QSS AI & Robots |

---

## 2. Kina (`CN`, 28 selskaper)

| Selskap | Land / By | Type / Notering | Flaggskipplattformer | Kjerneteknologi | Sporet finansiering | Nettsted |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Guangzhou | NYSE:XPEV | XPeng IRON | Turing AI-brikker og synsstakk fra autonom kjøring i elbil overført til IRON-humanoid | $900M | [Lenke](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Beijing | startup | Galbot G1 | Hjulgående sammenleggbar humanoid med to armer, kroppsliggjort gripe-VLA (Peking Univ./BIGAI) | $746M | [Lenke](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Shenzhen | startup | TRON 1, CL-2, Oli | Multimodal punkt-/hjul-/sålelokomosjon (TRON 1), Oli/CL-2 i full størrelse | $428M | [Lenke](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Beijing | startup | STAR1, L7, Q5 | Høyhastighets elektrisk tobeint robot (STAR1), Humanoid-Gym RL, fingerferdig hånd XHand | $340M | [Lenke](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Shanghai | startup | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | PowerFlow-aktuatorer, AimRT-mellomvare, AgiBot World og GO-1 VLA | $283M | [Lenke](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Hangzhou | startup | R1, G1, H1 / H1-2 | Rimelige QDD-aktuatorer, RL sim-to-real-lokomosjon, CycloneDDS SDK2 | $236M | [Lenke](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Shenzhen | startup | SE01, PM01, SA01 | Naturlig gange med rette knær via RL, rimelig PM01, SE01/T800 i full størrelse | $228M | [Lenke](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Shenzhen | startup | Kuavo (夸父) | Kuavo HarmonyOS-kompatibel humanoid i full størrelse, fabrikk- og logistikkpiloter | $200M | [Lenke](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Shanghai | startup | GR-1, GR-2, GR-3 | Integrerte FSA-aktuatorer, kraftkontroll avledet fra rehabilitering, GR-1/GR-2/GR-3 | $172M | [Lenke](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Beijing | startup | Booster T1, Booster K1 | RoboCup-utprøvde robuste tobeinte roboter (T1/K1), åpen utvikler-SDK | $150M | [Lenke](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Shenzhen | HKEX:9880 | Walker S1, Walker S2, Walker X | Industriell Walker S-serie i full størrelse, autonomt batteribytte, flåteprogramvare | $130M | [Lenke](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Shenzhen | startup | Astribot S1 | Ultrarask og smidig kabel-/senedrift for overkropp (Astribot S1) | $100M | [Lenke](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Shenzhen | HKEX:2432 | Dobot Atom | Forsyningskjede for coboter og presisjonsarmer utvidet til Atom-humanoid i full størrelse | $97M | [Lenke](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Hangzhou | physical_ai | Moz1 | Kroppsliggjorte grunnmodeller for deformerbar og kontaktrik manipulasjon | $73M | [Lenke](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Beijing | startup | N2, Hobbs | Høyhastighets maratonløpende tobeinte roboter (N2), uttrykksfulle bioniske ansikter | $42M | [Lenke](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Beijing | physical_ai | R1, R1 Pro | Mobil R1-maskinvare med to armer kombinert med ende-til-ende kroppsliggjorte AI-modeller | $40M | [Lenke](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Hangzhou | industrial_oem | Jueying X30, Lynx M20 | Helårs industrielle firbeinte roboter (X30/M20) og benbasert kontroll utvidet til humanoider | $30M | [Lenke](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Suzhou | startup | MagicBot | Dreame-inkuberte elektriske aktuatorer og industrihumanoiden MagicBot | $21M | [Lenke](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Shenzhen | startup | TORA-ONE, DexH13 | Hall-effekt 6D taktile matrisesensorer + DexH13 fingerferdige hender og TORA-humanoid | $15M | [Lenke](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Beijing | national_center | Tiangong (天工), Tiangong Ultra | Åpen kildekode Tiangong/TienKung elektrisk humanoid, XR-1 VLA, RoboMIND-referansetest | Undisclosed | [Lenke](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Hangzhou | startup | Apollo, Black Panther II | Ultrahøyhastighets benbasert dynamikk spunnet ut fra Zhejiang University | Undisclosed | [Lenke](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Shenzhen | industrial_oem | Pudu D7, Pudu D9 | Global erfaring fra kommersielle serviceflåter utvidet til D7/D9-humanoider | Undisclosed | [Lenke](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Beijing | HKEX:1810 | CyberOne, CyberDog 2 | AI-økosystem for smarthjem og elbil, CyberOne-humanoid og CyberDog-firbeint | Undisclosed | [Lenke](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Shanghai | national_center | Qinglong (OpenLoong) | OpenAtom OpenLoong/Qinglong åpen kildekode-CAD, ROS-fritt C++-rammeverk, 5,000 m² treningsanlegg | Undisclosed | [Lenke](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Wuhu | automotive_oem | Mornine | Humanoid med to armer for bilutstillingslokaler og fabrikker (Mornine) | Undisclosed | [Lenke](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Shanghai | startup | Xingzhe 2 | Bionisk senedrevet lettvekts tobeint robot (Xingzhe 2) | Undisclosed | [Lenke](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Guangzhou | automotive_oem | GoMate | Hybridlokomosjon med variable hjul/ben (GoMate) | Undisclosed | [Lenke](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Shanghai | startup | Forerunner K2 | Lineære aktuatorer med planetarisk rulleskrue, Forerunner K2 for tung nyttelast | Undisclosed | [Lenke](https://www.gotokepler.com/) |

---

## 3. USA (`US`, 19) og Canada (`CA`, 1)

| Selskap | Land / By | Type / Notering | Flaggskipplattformer | Kjerneteknologi | Sporet finansiering | Nettsted |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / San Francisco | physical_ai | π0 / π0.5 Fleet | π0 / π0.5 Vision-Language-Action flow-matching generalist-grunnmodeller for roboter | $2.50B | [Lenke](https://www.pi.website/) |
| **Skild AI** | US / Pittsburgh | physical_ai | Skild Brain S1 | Allsidig robothjerne (S1) generalisert på tvers av tobeinte, firbeinte og armer | $2.20B | [Lenke](https://www.skild.ai/) |
| **Figure AI** | US / San Jose | startup | Figure 02, Figure 03 | Helix ende-til-ende VLA + BotQ produksjonslinje for humanoider i høyt volum | $1.75B | [Lenke](https://www.figure.ai/) |
| **Apptronik** | US / Austin | startup | Apollo | Modulær elektrisk Apollo-humanoid + Google DeepMind Gemini Robotics | $935M | [Lenke](https://apptronik.com/) |
| **Boston Dynamics** | US / Waltham | industrial_oem | Electric Atlas, Spot, Stretch | 360° elektriske ledd med høyt dreiemoment (Electric Atlas), tiår med lederskap innen dynamisk WBC | $880M | [Lenke](https://bostondynamics.com/) |
| **Agility Robotics** | US / Tangent | startup | Digit | Kommersiell RaaS-flåte (Digit), RoboFab masseproduksjon, Arc skybasert flåtestyring | $550M | [Lenke](https://agilityrobotics.com/) |
| **Dexterity** | US / Redwood City | industrial_oem | Mech | Flerarmede fysisk AI-superhumanoider for lossing av lastebiler (Mech) | $145M | [Lenke](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Redwood City | startup | DYNA 2.1 | Kommersielle fysiske agenter med høy ROI (DYNA 2.1) for vaskeri og fabrikker | $120M | [Lenke](https://www.dynarobotics.com/) |
| **GITAI** | US / Torrance | startup | S2, R1 | Strålingsherdede autonome romhumanoider/målerlarve-manipulatorer | $45M | [Lenke](https://gitai.tech/) |
| **Sunday Robotics** | US / Mountain View | startup | Memo | Hjulgående hjemmerobot i ALOHA-tradisjonen (Memo) trent med Skill Capture Gloves | $35M | [Lenke](https://www.sunday.ai/) |
| **Persona AI** | US / Houston | startup | Persona Heavy Humanoid | Robust tungindustrihumanoid bygget for skipsverft, sveising og stålarbeid | $27M | [Lenke](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / San Francisco | startup | Phantom MK1 | Robust industriell og flerbruks-humanoid med titanramme (Phantom MK1) | $11M | [Lenke](https://foundation.bot/) |
| **Reflex Robotics** | US / Brooklyn | startup | Reflex One | Rimelig hjulgående torso-manipulator + teleoperasjon med menneske i løkken | $7M | [Lenke](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Palo Alto | startup | K-Bot | Åpen kildekode utviklerhumanoid under $15k (K-Bot) og sim-to-real-verktøykjede | $4M | [Lenke](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Santa Clara | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor, Isaac Sim/Lab, Cosmos verdensmodell, GR00T N1 åpen humanoid-VLA | Undisclosed | [Lenke](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Mountain View | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics, RT-2, Open X-Embodiment, MuJoCo fysikkmotor | Undisclosed | [Lenke](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Austin | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | Egendefinerte FSD rene synsbaserte nevrale nettverk, egendefinerte lineære/roterende aktuatorer, Optimus Gen 2/3 | Undisclosed | [Lenke](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Pensacola | startup | Alex | Rimelig robust tobeint mobilitet spunnet ut fra IHMC | Undisclosed | [Lenke](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Austin | startup | Yogi | Kompakt og imøtekommende sosial og hjemmebasert humanoiddesign | Undisclosed | [Lenke](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Vancouver | startup | Phoenix | Carbon kognitiv AI + hydrauliske taktile hender med høy fingerferdighet (Phoenix) | $58M | [Lenke](https://www.sanctuary.ai/) |

---

## 4. Sør-Korea (`KR`, 10) og Japan (`JP`, 9)

| Selskap | Land / By | Type / Notering | Flaggskipplattformer | Kjerneteknologi | Sporet finansiering | Nettsted |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Seoul | KRX:005380 | Electric Atlas (Deployment) | Morselskap til Boston Dynamics, Robotics LAB, global investering i Atlas fabrikkutrulling | $2.10B | [Lenke](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Daejeon | KRX:277810 | RB-Y1, HUBO 2 | KAIST HUBO-tradisjon, proprietære aktuatorer, RB-Y1 mobil humanoid med to armer | $182M | [Lenke](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Seoul | startup | Friday | Autonom produksjonshumanoid (Friday) med hender med høy fingerferdighet | $103M | [Lenke](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Yongin | startup | ALLEX | Ettergivende lettvektsaktuatorer, bakgrunn fra eksoskjeletter, ALLEX universalhumanoid | $10M | [Lenke](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ansan | startup | Alice 4, Alice M1 | Hanyang Univ. ERICA-tradisjon, ALICE-serien for skipsbygging og anlegg | $4M | [Lenke](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Seoul | KRX:108490 | AI Worker, AI Sapiens | DYNAMIXEL smarte aktuatorer, Fysisk AI toarmet AI Worker | Undisclosed | [Lenke](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Seoul | KRX:066570 | CLOiD | Økosystem for hvitevarer + CLOiD bionisk hjemme-/servicehumanoid | Undisclosed | [Lenke](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Seongnam | KRX:035420 | Ambidex | ARC skyhjerne-robotikk, digitale tvillinger, Ambidex ettergivende manipulator | Undisclosed | [Lenke](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Seoul | physical_ai | RLDX Dexterity Model | Maskinvareuavhengige grunnmodeller for fingerferdighet (RLDX) og 4D+ fabrikkdatasett | Undisclosed | [Lenke](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Seoul | KRX:005930 | Samsung / Rainbow Future Fleet | Future Robotics Office, morselskap til Rainbow Robotics, AI-hjem og fabrikkautomatisering | Undisclosed | [Lenke](https://research.samsung.com/) |
| **Telexistence** | JP / Tokyo | startup | TX SCARA, GHOST | AI-roboter for varepåfylling i detaljhandelen (TX SCARA / GHOST) utplassert i stor skala i nærbutikker | $170M | [Lenke](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Tokyo | TYO:7267 | ASIMO, Honda Avatar Robot | Banebrytende tradisjon innen ZMP tobeint gange (ASIMO) og fjernstyrt avatarrobot | Undisclosed | [Lenke](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Tokyo | industrial_oem | NEXTAGE, HRP-5P | NEXTAGE industrihumanoid med to armer utplassert i elektronikk- og legemiddelfabrikker | Undisclosed | [Lenke](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Tokyo | startup | Sciurus17, Foodly | Kompakte ROS-baserte humanoider (Sciurus17, Foodly) og AI-utdanningsplattformer | Undisclosed | [Lenke](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Tokyo | TYO:6758 | QRIO (Historical), aibo | FoU innen aktuatorer, CMOS-bildesensorer og historisk tobeint underholdning (QRIO/SDR-4X) | Undisclosed | [Lenke](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Tokyo | startup | Torobo, Torobo Arm | Momentstyrte forskningsplattformer med to armer og humanoider (Torobo) | Undisclosed | [Lenke](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Toyota | TYO:7203 | Punyo, T-HR3 | Helkroppsmanipulasjon med myke bobler (Punyo), Diffusion Policy, teleoperert T-HR3 | Undisclosed | [Lenke](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Kobe | TYO:7012 | Kaleido 8 / 9 | Kraftig tobeint robot for katastrofe og industri (Kaleido 8/9), robust fallgjenoppretting | Undisclosed | [Lenke](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Kawasaki | startup | ugo | Sky-teleoperert sikkerhets- og servicerobot for bygninger (ugo) | Undisclosed | [Lenke](https://mirarobotics.io/) |

---

## 5. Europa (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| Selskap | Land / By | Type / Notering | Flaggskipplattformer | Kjerneteknologi | Sporet finansiering | Nettsted |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Metzingen | startup | 4NE-1, MiPA, MAiRA | Kognitiv krafttilbakemeldingsrobotikk, Neuraverse-skyen, Porsche-designet 4NE-1 | $1.52B | [Lenke](https://neura-robotics.com/) |
| **Agile Robots** | DE / Munich | industrial_oem | Diana 7, Agile ONE | DLR-tradisjon innen momentkontroll, Diana/Agile ONE industrielle AI-systemer | $220M | [Lenke](https://www.agile-robots.com/) |
| **Devanthro** | DE / Munich | startup | Robody | Senedrevet ettergivende muskel- og skjelettbasert telepresence-humanoid (Robody) | Undisclosed | [Lenke](https://www.devanthro.com/) |
| **1X Technologies** | NO / Moss | startup | NEO, EVE | Myke senedrevne ettergivende aktuatorer, hjemmesikker NEO-humanoid, støttet av OpenAI | $100M | [Lenke](https://www.1x.tech/) |
| **Wandercraft** | FR / Paris | startup | Atalante X, Calvin 40 | Selvbalanserende kliniske eksoskjeletter (Atalante) som utvides til industrielle humanoider | $75M | [Lenke](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Paris | startup | Mirokaï, Miroki | Stiliserte rullekule-servicehumanoider (Mirokaï/Miroki) for sykehus | $16M | [Lenke](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Paris | industrial_oem | NAO, Pepper | Ikoniske HRI-plattformer (NAO, Pepper) mye brukt i global utdanning og forskning | Undisclosed | [Lenke](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Bordeaux | startup | Reachy 2 | Uttrykksfull Reachy 2 med to armer og åpen kildekode, integrert med Hugging Face LeRobot | Undisclosed | [Lenke](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / London | startup | HMND 01 | Modulær hjulgående/tobeint industriell HMND 01-plattform for fabrikker og logistikk | $50M | [Lenke](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Falmouth | industrial_oem | Ameca, Mesmer | Ultrauttrykksfull ansiktsanimatronikk og sosial HRI-android (Ameca) | Undisclosed | [Lenke](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Besana in Brianza | startup | RoBee | CE-sertifisert kognitiv industrihumanoid (RoBee) bygget for EUs fabrikksikkerhet | $30M | [Lenke](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Genoa | startup | GENE.01 | Industriell spinout fra IIT iCub/ergoCub som tar GENE.01 inn i serieproduksjon | Undisclosed | [Lenke](https://www.iit.it/) |
| **PAL Robotics** | ES / Barcelona | industrial_oem | TALOS, Kangaroo, TIAGo | EUs flaggskip innen forskningshumanoider (TALOS, Kangaroo, REEM-C, TIAGo) | Undisclosed | [Lenke](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Wroclaw | startup | Clone Alpha, Protoclone | Hydrauliske/pneumatiske muskel- og skjelett-androider med kunstige muskler (Clone Alpha) | Undisclosed | [Lenke](https://clonerobotics.com/) |
| **ANYbotics** | CH / Zurich | industrial_oem | ANYmal, ANYmal X | ETH Zurich RSL-spinout, ATEX-sertifisert industriell firbeint robot (ANYmal) | $110M | [Lenke](https://www.anybotics.com/) |

---

## 6. Taiwan (`TW`), India (`IN`), Israel (`IL`), Midtøsten (`AE`, `SA`) og Russland (`RU`)

| Selskap | Land / By | Type / Notering | Flaggskipplattformer | Kjerneteknologi | Sporet finansiering | Nettsted |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / New Taipei | TWSE:2317 | Nurabot | Global EMS-produksjonsskala, NVIDIA Isaac digitale tvillinger, Nurabot-assistent | Undisclosed | [Lenke](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Taoyuan | TWSE:4585 | TM Humanoid | Quanta-støttede synsintegrerte coboter som utvides til toarmet TM Humanoid | Undisclosed | [Lenke](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Noida | industrial_oem | Elixis / Humanoid R&D | Reliance-støttet leder innen AMR/ASRS som utvider til industrielle humanoider | $132M | [Lenke](https://addverb.com/) |
| **Muks Robotics** | IN / Pune | startup | Spaceo M1 | Indiske prototyper av allsidige AI-humanoider (Spaceo M1) | Undisclosed | [Lenke](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Hyderabad | startup | Svaya Bimanual / Quadruped | Kraftstyrte coboter og toarmede humanoid-/eksoskjelettsystemer (DRDO-partner) | Undisclosed | [Lenke](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Tel Aviv | startup | MenteeBot | Sim-to-real ren synsbasert nevralt lærende humanoid kjøpt opp av Mobileye | $917M | [Lenke](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Dubai | public_oem | M1.5 Patrol | Autonome bakkekjøretøy og sikkerhetspatruljeplattformer med fysisk AI (M1.5) | Undisclosed | [Lenke](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Abu Dhabi | national_center | TII Humanoid (ARRC) | ATRC senter for autonom robotikk + NVIDIA NVAITC Jetson Thor humanoidlab | Undisclosed | [Lenke](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Riyadh | startup | Sara, Muhammad | Tospråklige arabisk/engelsk uttrykksfulle humanoider (Sara & Muhammad) | Undisclosed | [Lenke](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Moscow | public_oem | Green | Bedriftslab for AI og kroppsliggjort robotikk (Green humanoidprototype) | Undisclosed | [Lenke](https://www.sberbank.com/) |
