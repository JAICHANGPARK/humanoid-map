# 11. Globalny katalog firm produkujących roboty humanoidalne według krajów

> `as_of_date`: `2026-12-30`
> Ustrukturyzowane zbiory danych: [`data/companies.json`](../../data/companies.json) (**92 firmy · 19 krajów**), [`data/robots.json`](../../data/robots.json) (152 platformy), [`data/investments.json`](../../data/investments.json) (101 monitorowanych rund)

Niniejszy katalog opisuje **92 firmy z obszaru robotyki humanoidalnej i Physical AI w 19 krajach**, bezpośrednio powiązane z monitorowanymi platformami sprzętowymi, aktywnymi repozytoriami open-source oraz ujawnionymi rundami finansowania z pliku `data/investments.json`. Nieujawnione wartości pozostają oznaczone jako `Undisclosed`, a nie szacowane.

---

## 1. Globalny rozkład firm według krajów

| Kraj | Kod | Firmy | Monitorowane finansowanie | Wiodące firmy |
| :--- | :---: | ---: | ---: | :--- |
| Chiny | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| Stany Zjednoczone | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| Korea Południowa | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| Japonia | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| Francja | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| Niemcy | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| Indie | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| Wielka Brytania | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| Włochy | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| Zjednoczone Emiraty Arabskie | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| Tajwan | `TW` | 2 | - | Foxconn, Techman Robot |
| Izrael | `IL` | 1 | $917M | Mentee Robotics |
| Szwajcaria | `CH` | 1 | $110M | ANYbotics |
| Norwegia | `NO` | 1 | $100M | 1X Technologies |
| Kanada | `CA` | 1 | $58M | Sanctuary AI |
| Hiszpania | `ES` | 1 | - | PAL Robotics |
| Polska | `PL` | 1 | - | Clone Robotics |
| Rosja | `RU` | 1 | - | Sber Robotics Center |
| Arabia Saudyjska | `SA` | 1 | - | QSS AI & Robots |

---

## 2. Chiny (`CN`, 28 firm)

| Firma | Kraj / Miasto | Typ / Notowanie | Flagowe platformy | Kluczowa technologia | Monitorowane finansowanie | Strona WWW |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Guangzhou | NYSE:XPEV | XPeng IRON | Układy Turing AI i stos wizyjny z jazdy autonomicznej EV przeniesione do humanoida IRON | $900M | [Link](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Beijing | startup | Galbot G1 | Składany dwuramienny humanoid na kołach, ucieleśniony VLA do chwytania (Peking Univ./BIGAI) | $746M | [Link](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Shenzhen | startup | TRON 1, CL-2, Oli | Wielomodalna lokomocja punktowa/kołowa/stopowa (TRON 1), pełnowymiarowe Oli/CL-2 | $428M | [Link](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Beijing | startup | STAR1, L7, Q5 | Szybki dwunożny robot elektryczny (STAR1), Humanoid-Gym RL, dłoń zręcznościowa XHand | $340M | [Link](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Shanghai | startup | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | Siłowniki PowerFlow, middleware AimRT, AgiBot World i GO-1 VLA | $283M | [Link](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Hangzhou | startup | R1, G1, H1 / H1-2 | Niskokosztowe siłowniki QDD, lokomocja RL sim-to-real, CycloneDDS SDK2 | $236M | [Link](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Shenzhen | startup | SE01, PM01, SA01 | Naturalny chód RL z wyprostowanymi kolanami, niskokosztowy PM01, pełnowymiarowe SE01/T800 | $228M | [Link](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Shenzhen | startup | Kuavo (夸父) | Pełnowymiarowy humanoid Kuavo kompatybilny z HarmonyOS, pilotaże fabryczne i logistyczne | $200M | [Link](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Shanghai | startup | GR-1, GR-2, GR-3 | Zintegrowane siłowniki FSA, sterowanie siłowe wywodzące się z rehabilitacji, GR-1/GR-2/GR-3 | $172M | [Link](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Beijing | startup | Booster T1, Booster K1 | Wytrzymałe roboty dwunożne sprawdzone w RoboCup (T1/K1), otwarte SDK dla programistów | $150M | [Link](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Shenzhen | HKEX:9880 | Walker S1, Walker S2, Walker X | Przemysłowa pełnowymiarowa seria Walker S, autonomiczna wymiana baterii, oprogramowanie flotowe | $130M | [Link](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Shenzhen | startup | Astribot S1 | Ultraszybki i zwinny napęd linkowy/ścięgnowy górnej części ciała (Astribot S1) | $100M | [Link](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Shenzhen | HKEX:2432 | Dobot Atom | Łańcuch dostaw kobotów i precyzyjne ramiona rozszerzone do pełnowymiarowego humanoida Atom | $97M | [Link](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Hangzhou | physical_ai | Moz1 | Ucieleśnione modele bazowe do manipulacji obiektami odkształcalnymi i o bogatym kontakcie | $73M | [Link](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Beijing | startup | N2, Hobbs | Szybkie roboty dwunożne do biegu maratońskiego (N2), ekspresyjne bioniczne twarze | $42M | [Link](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Beijing | physical_ai | R1, R1 Pro | Mobilny dwuramienny sprzęt R1 połączony z kompleksowymi modelami ucieleśnionej AI | $40M | [Link](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Hangzhou | industrial_oem | Jueying X30, Lynx M20 | Przemysłowe czworonogi na każdą pogodę (X30/M20) i sterowanie kroczące rozwijane w stronę humanoidów | $30M | [Link](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Suzhou | startup | MagicBot | Inkubowane przez Dreame siłowniki elektryczne oraz przemysłowy humanoid MagicBot | $21M | [Link](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Shenzhen | startup | TORA-ONE, DexH13 | Macierze czujników dotykowych 6D oparte na efekcie Halla + dłonie zręcznościowe DexH13 i humanoid TORA | $15M | [Link](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Beijing | national_center | Tiangong (天工), Tiangong Ultra | Elektryczny humanoid open-source Tiangong/TienKung, XR-1 VLA, benchmark RoboMIND | Undisclosed | [Link](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Hangzhou | startup | Apollo, Black Panther II | Ultraszybka dynamika lokomocji nożnej wywodząca się z Uniwersytetu Zhejiang | Undisclosed | [Link](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Shenzhen | industrial_oem | Pudu D7, Pudu D9 | Globalne doświadczenie w komercyjnych flotach usługowych przeniesione na humanoidy D7/D9 | Undisclosed | [Link](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Beijing | HKEX:1810 | CyberOne, CyberDog 2 | Ekosystem AI dla smart home i EV, humanoid CyberOne oraz czworonóg CyberDog | Undisclosed | [Link](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Shanghai | national_center | Qinglong (OpenLoong) | Open-source CAD OpenAtom OpenLoong/Qinglong, framework C++ bez ROS, ośrodek treningowy o pow. 5,000 m² | Undisclosed | [Link](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Wuhu | automotive_oem | Mornine | Dwuramienny humanoid do salonów samochodowych i fabryk (Mornine) | Undisclosed | [Link](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Shanghai | startup | Xingzhe 2 | Lekki bioniczny robot dwunożny z napędem ścięgnowym (Xingzhe 2) | Undisclosed | [Link](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Guangzhou | automotive_oem | GoMate | Hybrydowa lokomocja o zmiennej konfiguracji koło/noga (GoMate) | Undisclosed | [Link](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Shanghai | startup | Forerunner K2 | Siłowniki liniowe z planetarną śrubą rolkową, ciężki humanoid Forerunner K2 o dużym udźwigu | Undisclosed | [Link](https://www.gotokepler.com/) |

---

## 3. Stany Zjednoczone (`US`, 19) i Kanada (`CA`, 1)

| Firma | Kraj / Miasto | Typ / Notowanie | Flagowe platformy | Kluczowa technologia | Monitorowane finansowanie | Strona WWW |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / San Francisco | physical_ai | π0 / π0.5 Fleet | Generalistyczne modele bazowe robotów typu Vision-Language-Action z dopasowaniem przepływu (π0 / π0.5) | $2.50B | [Link](https://www.pi.website/) |
| **Skild AI** | US / Pittsburgh | physical_ai | Skild Brain S1 | Uniwersalny mózg robota (S1) generalizujący na roboty dwunożne, czworonożne i ramiona | $2.20B | [Link](https://www.skild.ai/) |
| **Figure AI** | US / San Jose | startup | Figure 02, Figure 03 | Kompleksowy VLA Helix + linia masowej produkcji humanoidów BotQ | $1.75B | [Link](https://www.figure.ai/) |
| **Apptronik** | US / Austin | startup | Apollo | Modułowy elektryczny humanoid Apollo + Google DeepMind Gemini Robotics | $935M | [Link](https://apptronik.com/) |
| **Boston Dynamics** | US / Waltham | industrial_oem | Electric Atlas, Spot, Stretch | Przeguby elektryczne o wysokim momencie i zakresie 360° (Electric Atlas), dekady wiodącej pozycji w dynamicznym WBC | $880M | [Link](https://bostondynamics.com/) |
| **Agility Robotics** | US / Tangent | startup | Digit | Komercyjna flota RaaS (Digit), masowa produkcja RoboFab, chmurowy menedżer floty Arc | $550M | [Link](https://agilityrobotics.com/) |
| **Dexterity** | US / Redwood City | industrial_oem | Mech | Wieloramienne superhumanoidy Physical AI do rozładunku ciężarówek (Mech) | $145M | [Link](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Redwood City | startup | DYNA 2.1 | Komercyjni agenci fizyczni o wysokim ROI (DYNA 2.1) dla pralni i fabryk | $120M | [Link](https://www.dynarobotics.com/) |
| **GITAI** | US / Torrance | startup | S2, R1 | Odporne na promieniowanie autonomiczne kosmiczne manipulatory humanoidalne/kroczące | $45M | [Link](https://gitai.tech/) |
| **Sunday Robotics** | US / Mountain View | startup | Memo | Domowy robot kołowy wywodzący się z ALOHA (Memo), trenowany za pomocą rękawic Skill Capture Gloves | $35M | [Link](https://www.sunday.ai/) |
| **Persona AI** | US / Houston | startup | Persona Heavy Humanoid | Wytrzymały humanoid dla przemysłu ciężkiego zbudowany do pracy w stoczniach, przy spawaniu i konstrukcjach stalowych | $27M | [Link](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / San Francisco | startup | Phantom MK1 | Wytrzymały przemysłowy i dwuzadaniowy humanoid o tytanowej ramie (Phantom MK1) | $11M | [Link](https://foundation.bot/) |
| **Reflex Robotics** | US / Brooklyn | startup | Reflex One | Niskokosztowy manipulator tułowiowy na kołach + teleoperacja z udziałem człowieka w pętli | $7M | [Link](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Palo Alto | startup | K-Bot | Deweloperski humanoid open-source poniżej $15k (K-Bot) i zestaw narzędzi sim-to-real | $4M | [Link](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Santa Clara | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor, Isaac Sim/Lab, model świata Cosmos, otwarty VLA dla humanoidów GR00T N1 | Undisclosed | [Link](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Mountain View | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics, RT-2, Open X-Embodiment, silnik fizyki MuJoCo | Undisclosed | [Link](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Austin | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | Własne sieci neuronowe FSD oparte wyłącznie na wizji, autorskie siłowniki liniowe/obrotowe, Optimus Gen 2/3 | Undisclosed | [Link](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Pensacola | startup | Alex | Niskokosztowa wytrzymała mobilność dwunożna wywodząca się z IHMC | Undisclosed | [Link](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Austin | startup | Yogi | Kompaktowa, przyjazna konstrukcja humanoida społecznego i domowego | Undisclosed | [Link](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Vancouver | startup | Phoenix | Kognitywna AI Carbon + hydrauliczne dłonie dotykowe o wysokiej zręczności (Phoenix) | $58M | [Link](https://www.sanctuary.ai/) |

---

## 4. Korea Południowa (`KR`, 10) i Japonia (`JP`, 9)

| Firma | Kraj / Miasto | Typ / Notowanie | Flagowe platformy | Kluczowa technologia | Monitorowane finansowanie | Strona WWW |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Seoul | KRX:005380 | Electric Atlas (Deployment) | Właściciel Boston Dynamics, Robotics LAB, globalny CapEx na wdrożenia fabryczne robota Atlas | $2.10B | [Link](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Daejeon | KRX:277810 | RB-Y1, HUBO 2 | Dziedzictwo KAIST HUBO, autorskie siłowniki, mobilny dwuramienny humanoid RB-Y1 | $182M | [Link](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Seoul | startup | Friday | Autonomiczny humanoid produkcyjny (Friday) z dłońmi o wysokiej zręczności | $103M | [Link](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Yongin | startup | ALLEX | Podatne lekkie siłowniki, doświadczenie w robotyce noszonej (wearable), uniwersalny humanoid ALLEX | $10M | [Link](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ansan | startup | Alice 4, Alice M1 | Dziedzictwo Hanyang Univ. ERICA, seria ALICE dla przemysłu stoczniowego i budownictwa | $4M | [Link](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Seoul | KRX:108490 | AI Worker, AI Sapiens | Inteligentne siłowniki DYNAMIXEL, dwuramienny robot Physical AI o nazwie AI Worker | Undisclosed | [Link](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Seoul | KRX:066570 | CLOiD | Ekosystem sprzętu AGD + bioniczny humanoid domowo-usługowy CLOiD | Undisclosed | [Link](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Seongnam | KRX:035420 | Ambidex | Robotyka z chmurowym mózgiem ARC, cyfrowe bliźniaki, podatny manipulator Ambidex | Undisclosed | [Link](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Seoul | physical_ai | RLDX Dexterity Model | Niezależne od sprzętu modele bazowe zręczności (RLDX) i fabryczne zbiory danych 4D+ | Undisclosed | [Link](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Seoul | KRX:005930 | Samsung / Rainbow Future Fleet | Future Robotics Office, spółka dominująca Rainbow Robotics, automatyzacja AI dla domu i fabryk półprzewodników | Undisclosed | [Link](https://research.samsung.com/) |
| **Telexistence** | JP / Tokyo | startup | TX SCARA, GHOST | Roboty AI uzupełniające towar w handlu detalicznym (TX SCARA / GHOST) wdrożone na szeroką skalę w sklepach typu convenience | $170M | [Link](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Tokyo | TYO:7267 | ASIMO, Honda Avatar Robot | Pionierskie dziedzictwo dwunożnego chodu ZMP (ASIMO) oraz zdalny robot-awatar | Undisclosed | [Link](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Tokyo | industrial_oem | NEXTAGE, HRP-5P | Dwuramienny humanoid przemysłowy NEXTAGE wdrożony w fabrykach elektroniki i farmaceutyków | Undisclosed | [Link](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Tokyo | startup | Sciurus17, Foodly | Kompaktowe humanoidy natywne dla ROS (Sciurus17, Foodly) oraz edukacyjne platformy AI | Undisclosed | [Link](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Tokyo | TYO:6758 | QRIO (Historical), aibo | Siłowniki, matryce obrazu CMOS oraz historyczne badania B+R nad dwunożną rozrywką QRIO/SDR-4X | Undisclosed | [Link](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Tokyo | startup | Torobo, Torobo Arm | Badawcze platformy dwuramienne i humanoidalne ze sterowaniem momentem obrotowym (Torobo) | Undisclosed | [Link](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Toyota | TYO:7203 | Punyo, T-HR3 | Manipulacja całym ciałem z miękkimi poduszkami (Punyo), Diffusion Policy, teleoperowany T-HR3 | Undisclosed | [Link](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Kobe | TYO:7012 | Kaleido 8 / 9 | Ciężki dwunożny robot ratowniczy i przemysłowy (Kaleido 8/9), niezawodne wstawanie po upadku | Undisclosed | [Link](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Kawasaki | startup | ugo | Zdalnie teleoperowany z chmury robot ochrony budynków i usługowy (ugo) | Undisclosed | [Link](https://mirarobotics.io/) |

---

## 5. Europa (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| Firma | Kraj / Miasto | Typ / Notowanie | Flagowe platformy | Kluczowa technologia | Monitorowane finansowanie | Strona WWW |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Metzingen | startup | 4NE-1, MiPA, MAiRA | Robotyka kognitywna ze sprzężeniem siłowym, chmura Neuraverse, 4NE-1 w stylistyce Porsche | $1.52B | [Link](https://neura-robotics.com/) |
| **Agile Robots** | DE / Munich | industrial_oem | Diana 7, Agile ONE | Dziedzictwo sterowania momentem DLR, przemysłowe systemy AI Diana/Agile ONE | $220M | [Link](https://www.agile-robots.com/) |
| **Devanthro** | DE / Munich | startup | Robody | Podatny humanoid teleobecności z układem mięśniowo-szkieletowym napędzanym ścięgnami (Robody) | Undisclosed | [Link](https://www.devanthro.com/) |
| **1X Technologies** | NO / Moss | startup | NEO, EVE | Miękkie podatne siłowniki ścięgnowe, bezpieczny do domu humanoid NEO, wspierany przez OpenAI | $100M | [Link](https://www.1x.tech/) |
| **Wandercraft** | FR / Paris | startup | Atalante X, Calvin 40 | Samobalansujące egzoszkielety kliniczne (Atalante) rozwijane w kierunku humanoidów przemysłowych | $75M | [Link](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Paris | startup | Mirokaï, Miroki | Stylizowane humanoidy usługowe na kulach jezdnych (Mirokaï/Miroki) dla szpitali | $16M | [Link](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Paris | industrial_oem | NAO, Pepper | Kultowe platformy HRI (NAO, Pepper) szeroko stosowane w globalnej edukacji i badaniach | Undisclosed | [Link](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Bordeaux | startup | Reachy 2 | Ekspresyjny dwuramienny Reachy 2 open-source zintegrowany z Hugging Face LeRobot | Undisclosed | [Link](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / London | startup | HMND 01 | Modułowa kołowo-dwunożna platforma przemysłowa HMND 01 dla fabryk i logistyki | $50M | [Link](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Falmouth | industrial_oem | Ameca, Mesmer | Ultraekspresyjna animatronika twarzy i społeczny android HRI (Ameca) | Undisclosed | [Link](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Besana in Brianza | startup | RoBee | Certyfikowany znakiem CE kognitywny humanoid przemysłowy (RoBee) zaprojektowany pod kątem bezpieczeństwa w fabrykach UE | $30M | [Link](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Genoa | startup | GENE.01 | Przemysłowy spinout z projektów IIT iCub/ergoCub wprowadzający GENE.01 do produkcji seryjnej | Undisclosed | [Link](https://www.iit.it/) |
| **PAL Robotics** | ES / Barcelona | industrial_oem | TALOS, Kangaroo, TIAGo | Flagowe europejskie humanoidy badawcze (TALOS, Kangaroo, REEM-C, TIAGo) | Undisclosed | [Link](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Wroclaw | startup | Clone Alpha, Protoclone | Androidy mięśniowo-szkieletowe z hydraulicznymi/pneumatycznymi sztucznymi mięśniami (Clone Alpha) | Undisclosed | [Link](https://clonerobotics.com/) |
| **ANYbotics** | CH / Zurich | industrial_oem | ANYmal, ANYmal X | Spinout z ETH Zurich RSL, przemysłowy czworonóg z certyfikatem ATEX (ANYmal) | $110M | [Link](https://www.anybotics.com/) |

---

## 6. Tajwan (`TW`), Indie (`IN`), Izrael (`IL`), Bliski Wschód (`AE`, `SA`) i Rosja (`RU`)

| Firma | Kraj / Miasto | Typ / Notowanie | Flagowe platformy | Kluczowa technologia | Monitorowane finansowanie | Strona WWW |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / New Taipei | TWSE:2317 | Nurabot | Globalna skala produkcji kontraktowej EMS, cyfrowe bliźniaki NVIDIA Isaac, asystent Nurabot | Undisclosed | [Link](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Taoyuan | TWSE:4585 | TM Humanoid | Wspierane przez Quanta koboty ze zintegrowaną wizją rozwijane do dwuramiennego TM Humanoid | Undisclosed | [Link](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Noida | industrial_oem | Elixis / Humanoid R&D | Wspierany przez Reliance lider systemów AMR/ASRS wchodzący w obszar humanoidów przemysłowych | $132M | [Link](https://addverb.com/) |
| **Muks Robotics** | IN / Pune | startup | Spaceo M1 | Indyjskie prototypy uniwersalnych humanoidów AI (Spaceo M1) | Undisclosed | [Link](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Hyderabad | startup | Svaya Bimanual / Quadruped | Koboty ze sterowaniem siłowym oraz dwuramienne systemy humanoidalne i egzoszkieletowe (partner DRDO) | Undisclosed | [Link](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Tel Aviv | startup | MenteeBot | Humanoid z uczeniem neuronowym sim-to-real opartym wyłącznie na wizji, przejęty przez Mobileye | $917M | [Link](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Dubai | public_oem | M1.5 Patrol | Autonomiczne pojazdy lądowe oraz platformy patrolu bezpieczeństwa z Physical AI (M1.5) | Undisclosed | [Link](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Abu Dhabi | national_center | TII Humanoid (ARRC) | Centrum robotyki autonomicznej ATRC + laboratorium humanoidów NVIDIA NVAITC Jetson Thor | Undisclosed | [Link](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Riyadh | startup | Sara, Muhammad | Dwujęzyczne arabsko-angielskie ekspresyjne humanoidy (Sara i Muhammad) | Undisclosed | [Link](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Moscow | public_oem | Green | Korporacyjne laboratorium AI i robotyki ucieleśnionej (prototyp humanoida Green) | Undisclosed | [Link](https://www.sberbank.com/) |
