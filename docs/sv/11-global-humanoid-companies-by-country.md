# 11. Global katalog över humanoidrobotföretag per land

> `as_of_date`: `2026-12-30`
> Strukturerade dataset: [`data/companies.json`](../../data/companies.json) (**92 företag · 19 länder**), [`data/robots.json`](../../data/robots.json) (152 plattformar), [`data/investments.json`](../../data/investments.json) (101 spårade rundor)

Denna katalog profilerar **92 företag inom humanoid robotik och Physical AI i 19 länder**, direkt korslänkade mot spårade hårdvaruplattformar, aktiva kodarkiv med öppen källkod och offentliggjorda finansieringsrundor från `data/investments.json`. Ej offentliggjorda belopp markeras som ej offentliggjorda (`Undisclosed`) snarare än att uppskattas.

---

## 1. Global företagsfördelning per land

| Land | Kod | Företag | Spårad finansiering | Ledande företag |
| :--- | :---: | ---: | ---: | :--- |
| Kina | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| USA | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| Sydkorea | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| Japan | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| Frankrike | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| Tyskland | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| Indien | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| Storbritannien | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| Italien | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| Förenade Arabemiraten | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| Taiwan | `TW` | 2 | - | Foxconn, Techman Robot |
| Israel | `IL` | 1 | $917M | Mentee Robotics |
| Schweiz | `CH` | 1 | $110M | ANYbotics |
| Norge | `NO` | 1 | $100M | 1X Technologies |
| Kanada | `CA` | 1 | $58M | Sanctuary AI |
| Spanien | `ES` | 1 | - | PAL Robotics |
| Polen | `PL` | 1 | - | Clone Robotics |
| Ryssland | `RU` | 1 | - | Sber Robotics Center |
| Saudiarabien | `SA` | 1 | - | QSS AI & Robots |

---

## 2. Kina (`CN`, 28 företag)

| Företag | Land / stad | Typ / notering | Flaggskeppsplattformar | Kärnteknik | Spårad finansiering | Webbplats |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Guangzhou | NYSE:XPEV | XPeng IRON | Autonoma Turing AI-chipp och visionsstack från elbilar överförda till humanoiden IRON | $900M | [Länk](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Beijing | startup | Galbot G1 | Hjuldriven hopfällbar tvåarmad humanoid, förkroppsligad grip-VLA (Peking Univ./BIGAI) | $746M | [Länk](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Shenzhen | startup | TRON 1, CL-2, Oli | Multimodal punkt-/hjul-/sula-lokomotion (TRON 1), fullskaliga Oli/CL-2 | $428M | [Länk](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Beijing | startup | STAR1, L7, Q5 | Snabb elektrisk tvåbent robot (STAR1), Humanoid-Gym RL, fingerfärdig hand XHand | $340M | [Länk](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Shanghai | startup | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | PowerFlow-aktuatorer, mellanvaran AimRT, AgiBot World och GO-1 VLA | $283M | [Länk](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Hangzhou | startup | R1, G1, H1 / H1-2 | Kostnadseffektiva QDD-aktuatorer, RL sim-to-real-lokomotion, CycloneDDS SDK2 | $236M | [Länk](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Shenzhen | startup | SE01, PM01, SA01 | Naturlig gång med raka knän via RL, kostnadseffektiv PM01, fullskalig SE01/T800 | $228M | [Länk](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Shenzhen | startup | Kuavo (夸父) | Fullskalig Kuavo-humanoid kompatibel med HarmonyOS, pilotprojekt i fabrik och logistik | $200M | [Länk](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Shanghai | startup | GR-1, GR-2, GR-3 | Integrerade FSA-aktuatorer, kraftstyrning härledd från rehabilitering, GR-1/GR-2/GR-3 | $172M | [Länk](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Beijing | startup | Booster T1, Booster K1 | RoboCup-beprövade robusta tvåbenta robotar (T1/K1), öppet utvecklar-SDK | $150M | [Länk](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Shenzhen | HKEX:9880 | Walker S1, Walker S2, Walker X | Industriell fullskalig Walker S-serie, autonomt batteribyte, flottprogramvara | $130M | [Länk](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Shenzhen | startup | Astribot S1 | Ultrasnabb smidig vajer-/sendrift för överkroppen (Astribot S1) | $100M | [Länk](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Shenzhen | HKEX:2432 | Dobot Atom | Leveranskedja för cobotar och precisionsarmar utökad till fullskaliga humanoiden Atom | $97M | [Länk](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Hangzhou | physical_ai | Moz1 | Grundmodeller för Embodied AI för deformerbar och kontaktintensiv manipulation | $73M | [Länk](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Beijing | startup | N2, Hobbs | Snabba maratonlöpande tvåbenta robotar (N2), uttrycksfulla bioniska ansikten | $42M | [Länk](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Beijing | physical_ai | R1, R1 Pro | Mobil tvåarmad R1-hårdvara kombinerad med end-to-end-modeller för Embodied AI | $40M | [Länk](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Hangzhou | industrial_oem | Jueying X30, Lynx M20 | Allväders industriella fyrbenta robotar (X30/M20) och benbaserad styrning som utökas till humanoider | $30M | [Länk](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Suzhou | startup | MagicBot | Dreame-inkuberade elektriska aktuatorer och den industriella humanoiden MagicBot | $21M | [Länk](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Shenzhen | startup | TORA-ONE, DexH13 | Taktila 6D-matrissensorer med Hall-effekt + fingerfärdiga händer DexH13 och humanoiden TORA | $15M | [Länk](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Beijing | national_center | Tiangong (天工), Tiangong Ultra | Elektrisk humanoid Tiangong/TienKung med öppen källkod, XR-1 VLA, riktmärket RoboMIND | Ej offentliggjort | [Länk](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Hangzhou | startup | Apollo, Black Panther II | Ultrasnabb benbaserad dynamik avknoppad från Zhejiang University | Ej offentliggjort | [Länk](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Shenzhen | industrial_oem | Pudu D7, Pudu D9 | Global erfarenhet av kommersiella serviceflottor utökad till humanoiderna D7/D9 | Ej offentliggjort | [Länk](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Beijing | HKEX:1810 | CyberOne, CyberDog 2 | AI-ekosystem för smarta hem och elbilar, humanoiden CyberOne och fyrbenta CyberDog | Ej offentliggjort | [Länk](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Shanghai | national_center | Qinglong (OpenLoong) | OpenAtom OpenLoong/Qinglong CAD med öppen källkod, ROS-fritt C++-ramverk, 5,000 m² träningsanläggning | Ej offentliggjort | [Länk](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Wuhu | automotive_oem | Mornine | Tvåarmad humanoid för bilutställningshallar och fabriker (Mornine) | Ej offentliggjort | [Länk](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Shanghai | startup | Xingzhe 2 | Bionisk sendriven lättviktsbiped (Xingzhe 2) | Ej offentliggjort | [Länk](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Guangzhou | automotive_oem | GoMate | Variabel hybridlokomotion med hjul och ben (GoMate) | Ej offentliggjort | [Länk](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Shanghai | startup | Forerunner K2 | Linjära aktuatorer med planetrullskruv, tungt lastande Forerunner K2 | Ej offentliggjort | [Länk](https://www.gotokepler.com/) |

---

## 3. USA (`US`, 19) och Kanada (`CA`, 1)

| Företag | Land / stad | Typ / notering | Flaggskeppsplattformar | Kärnteknik | Spårad finansiering | Webbplats |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / San Francisco | physical_ai | π0 / π0.5 Fleet | Generella robotgrundmodeller π0 / π0.5 med Vision-Language-Action och flow matching | $2.50B | [Länk](https://www.pi.website/) |
| **Skild AI** | US / Pittsburgh | physical_ai | Skild Brain S1 | Kroppsoberoende robothjärna (S1) generaliserad över tvåbenta, fyrbenta och robotarmar | $2.20B | [Länk](https://www.skild.ai/) |
| **Figure AI** | US / San Jose | startup | Figure 02, Figure 03 | Helix end-to-end VLA + BotQ-tillverkningslina för högvolymproduktion av humanoider | $1.75B | [Länk](https://www.figure.ai/) |
| **Apptronik** | US / Austin | startup | Apollo | Modulär elektrisk Apollo-humanoid + Google DeepMind Gemini Robotics | $935M | [Länk](https://apptronik.com/) |
| **Boston Dynamics** | US / Waltham | industrial_oem | Electric Atlas, Spot, Stretch | 360° elektriska leder med högt vridmoment (Electric Atlas), årtionden av ledarskap inom dynamisk WBC | $880M | [Länk](https://bostondynamics.com/) |
| **Agility Robotics** | US / Tangent | startup | Digit | Kommersiell RaaS-flotta (Digit), masstillverkning i RoboFab, molnbaserad flotthanterare Arc | $550M | [Länk](https://agilityrobotics.com/) |
| **Dexterity** | US / Redwood City | industrial_oem | Mech | Flerarmade Physical AI-superhumanoider för lastbilsurlastning (Mech) | $145M | [Länk](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Redwood City | startup | DYNA 2.1 | Kommersiella fysiska agenter med hög ROI (DYNA 2.1) för tvätt och fabriker | $120M | [Länk](https://www.dynarobotics.com/) |
| **GITAI** | US / Torrance | startup | S2, R1 | Strålningståliga autonoma rymdhumanoider/inchworm-manipulatorer | $45M | [Länk](https://gitai.tech/) |
| **Sunday Robotics** | US / Mountain View | startup | Memo | Hjuldriven hushållsrobot i ALOHA-linjen (Memo) tränad med Skill Capture Gloves | $35M | [Länk](https://www.sunday.ai/) |
| **Persona AI** | US / Houston | startup | Persona Heavy Humanoid | Robust tungindustrihumanoid byggd för skeppsvarv, svetsning och stålverk | $27M | [Länk](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / San Francisco | startup | Phantom MK1 | Robust industriell och dubbelsyftande humanoid med titanram (Phantom MK1) | $11M | [Länk](https://foundation.bot/) |
| **Reflex Robotics** | US / Brooklyn | startup | Reflex One | Kostnadseffektiv hjuldriven torsomanipulator + teleoperation med människa i loopen | $7M | [Länk](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Palo Alto | startup | K-Bot | Utvecklarhumanoid under $15k med öppen källkod (K-Bot) och sim-to-real-verktygskedja | $4M | [Länk](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Santa Clara | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor, Isaac Sim/Lab, världsmodellen Cosmos, öppen humanoid-VLA GR00T N1 | Ej offentliggjort | [Länk](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Mountain View | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics, RT-2, Open X-Embodiment, fysikmotorn MuJoCo | Ej offentliggjort | [Länk](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Austin | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | Egna FSD-neurala nätverk med enbart vision, egna linjära/roterande aktuatorer, Optimus Gen 2/3 | Ej offentliggjort | [Länk](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Pensacola | startup | Alex | Kostnadseffektiv robust tvåbent mobilitet avknoppad från IHMC | Ej offentliggjort | [Länk](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Austin | startup | Yogi | Kompakt och lättillgänglig social humanoid- och hemdesign | Ej offentliggjort | [Länk](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Vancouver | startup | Phoenix | Kognitiv AI (Carbon) + hydrauliska taktila händer med hög fingerfärdighet (Phoenix) | $58M | [Länk](https://www.sanctuary.ai/) |

---

## 4. Sydkorea (`KR`, 10) och Japan (`JP`, 9)

| Företag | Land / stad | Typ / notering | Flaggskeppsplattformar | Kärnteknik | Spårad finansiering | Webbplats |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Seoul | KRX:005380 | Electric Atlas (driftsättning) | Moderbolag till Boston Dynamics, Robotics LAB, global investering för driftsättning av Atlas i fabriker | $2.10B | [Länk](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Daejeon | KRX:277810 | RB-Y1, HUBO 2 | KAIST HUBO-arv, egenutvecklade aktuatorer, mobil tvåarmad humanoid RB-Y1 | $182M | [Länk](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Seoul | startup | Friday | Autonom tillverkningshumanoid (Friday) med händer med hög fingerfärdighet | $103M | [Länk](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Yongin | startup | ALLEX | Följsamma lättviktsaktuatorer, arv från exoskelett, universell humanoid ALLEX | $10M | [Länk](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ansan | startup | Alice 4, Alice M1 | Hanyang Univ. ERICA-arv, ALICE-serien för varvs- och byggindustri | $4M | [Länk](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Seoul | KRX:108490 | AI Worker, AI Sapiens | Smarta aktuatorer (DYNAMIXEL), tvåarmad Physical AI-robot AI Worker | Ej offentliggjort | [Länk](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Seoul | KRX:066570 | CLOiD | Ekosystem för hushållsapparater + bionisk hem- och servicehumanoid CLOiD | Ej offentliggjort | [Länk](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Seongnam | KRX:035420 | Ambidex | Molnhjärnrobotik (ARC), digitala tvillingar, följsam manipulator Ambidex | Ej offentliggjort | [Länk](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Seoul | physical_ai | RLDX Dexterity Model | Hårdvaruoberoende grundmodeller för fingerfärdighet (RLDX) och 4D+-fabriksdataset | Ej offentliggjort | [Länk](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Seoul | KRX:005930 | Samsung / Rainbow Future Fleet | Future Robotics Office, moderbolag till Rainbow Robotics, AI-automation för hem och halvledarfabriker | Ej offentliggjort | [Länk](https://research.samsung.com/) |
| **Telexistence** | JP / Tokyo | startup | TX SCARA, GHOST | AI-robotar för varupåfyllning i detaljhandeln (TX SCARA / GHOST) driftsatta i stor skala i närbutiker | $170M | [Länk](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Tokyo | TYO:7267 | ASIMO, Honda Avatar Robot | Banbrytande arv inom tvåbent ZMP-gång (ASIMO) och fjärrstyrd avatarrobot | Ej offentliggjort | [Länk](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Tokyo | industrial_oem | NEXTAGE, HRP-5P | Tvåarmad industrihumanoid (NEXTAGE) driftsatt i elektronik- och läkemedelsfabriker | Ej offentliggjort | [Länk](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Tokyo | startup | Sciurus17, Foodly | Kompakta ROS-baserade humanoider (Sciurus17, Foodly) och AI-utbildningsplattformar | Ej offentliggjort | [Länk](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Tokyo | TYO:6758 | QRIO (historisk), aibo | Aktuatorer, CMOS-bildsensorer samt historisk FoU inom tvåbent underhållning (QRIO/SDR-4X) | Ej offentliggjort | [Länk](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Tokyo | startup | Torobo, Torobo Arm | Momentstyrda tvåarmade plattformar och humanoidplattformar för forskning (Torobo) | Ej offentliggjort | [Länk](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Toyota | TYO:7203 | Punyo, T-HR3 | Helkroppsmanipulation med mjuka bubblor (Punyo), Diffusion Policy, teleopererad T-HR3 | Ej offentliggjort | [Länk](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Kobe | TYO:7012 | Kaleido 8 / 9 | Tung katastrof- och industriell tvåbent robot (Kaleido 8/9), robust fallåterhämtning | Ej offentliggjort | [Länk](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Kawasaki | startup | ugo | Molnteleopererad säkerhets- och servicerobot för byggnader (ugo) | Ej offentliggjort | [Länk](https://mirarobotics.io/) |

---

## 5. Europa (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| Företag | Land / stad | Typ / notering | Flaggskeppsplattformar | Kärnteknik | Spårad finansiering | Webbplats |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Metzingen | startup | 4NE-1, MiPA, MAiRA | Kognitiv robotik med kraftåterkoppling, Neuraverse-molnet, Porsche-designade 4NE-1 | $1.52B | [Länk](https://neura-robotics.com/) |
| **Agile Robots** | DE / Munich | industrial_oem | Diana 7, Agile ONE | DLR-arv inom momentstyrning, industriella AI-systemen Diana/Agile ONE | $220M | [Länk](https://www.agile-robots.com/) |
| **Devanthro** | DE / Munich | startup | Robody | Sendriven följsam muskuloskeletal telepresenshumanoid (Robody) | Ej offentliggjort | [Länk](https://www.devanthro.com/) |
| **1X Technologies** | NO / Moss | startup | NEO, EVE | Mjuka sendrivna följsamma aktuatorer, hemsäkra humanoiden NEO, uppbackad av OpenAI | $100M | [Länk](https://www.1x.tech/) |
| **Wandercraft** | FR / Paris | startup | Atalante X, Calvin 40 | Självbalanserande kliniska exoskelett (Atalante) som utökas till industriella humanoider | $75M | [Länk](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Paris | startup | Mirokaï, Miroki | Stiliserade servicehumanoider på rullande klot (Mirokaï/Miroki) för sjukhus | $16M | [Länk](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Paris | industrial_oem | NAO, Pepper | Ikoniska HRI-plattformar (NAO, Pepper) som används brett inom global utbildning och forskning | Ej offentliggjort | [Länk](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Bordeaux | startup | Reachy 2 | Uttrycksfull tvåarmad Reachy 2 med öppen källkod integrerad med Hugging Face LeRobot | Ej offentliggjort | [Länk](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / London | startup | HMND 01 | Modulär hjul-/tvåbent industriell plattform (HMND 01) för fabriker och logistik | $50M | [Länk](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Falmouth | industrial_oem | Ameca, Mesmer | Ultrauttrycksfull ansiktsanimatronik och social HRI-android (Ameca) | Ej offentliggjort | [Länk](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Besana in Brianza | startup | RoBee | CE-certifierad kognitiv industrihumanoid (RoBee) byggd för EU:s fabrikssäkerhet | $30M | [Länk](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Genoa | startup | GENE.01 | Industriell avknoppning från IIT iCub/ergoCub som tar GENE.01 till serieproduktion | Ej offentliggjort | [Länk](https://www.iit.it/) |
| **PAL Robotics** | ES / Barcelona | industrial_oem | TALOS, Kangaroo, TIAGo | EU:s flaggskeppshumanoider för forskning (TALOS, Kangaroo, REEM-C, TIAGo) | Ej offentliggjort | [Länk](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Wroclaw | startup | Clone Alpha, Protoclone | Hydrauliska/pneumatiska muskuloskeletala androider med konstgjorda muskler (Clone Alpha) | Ej offentliggjort | [Länk](https://clonerobotics.com/) |
| **ANYbotics** | CH / Zurich | industrial_oem | ANYmal, ANYmal X | Avknoppning från ETH Zurich RSL, ATEX-certifierad industriell fyrbent robot (ANYmal) | $110M | [Länk](https://www.anybotics.com/) |

---

## 6. Taiwan (`TW`), Indien (`IN`), Israel (`IL`), Mellanöstern (`AE`, `SA`) och Ryssland (`RU`)

| Företag | Land / stad | Typ / notering | Flaggskeppsplattformar | Kärnteknik | Spårad finansiering | Webbplats |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / New Taipei | TWSE:2317 | Nurabot | Global EMS-tillverkningsskala, digitala tvillingar med NVIDIA Isaac, assistenten Nurabot | Ej offentliggjort | [Länk](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Taoyuan | TWSE:4585 | TM Humanoid | Quanta-uppbackade visionsintegrerade cobotar som utökas till den tvåarmade TM Humanoid | Ej offentliggjort | [Länk](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Noida | industrial_oem | Elixis / Humanoid R&D | Reliance-uppbackad ledare inom AMR/ASRS som expanderar till industriella humanoider | $132M | [Länk](https://addverb.com/) |
| **Muks Robotics** | IN / Pune | startup | Spaceo M1 | Indiska universella AI-humanoidprototyper (Spaceo M1) | Ej offentliggjort | [Länk](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Hyderabad | startup | Svaya Bimanual / Quadruped | Kraftstyrda cobotar och tvåarmade humanoid-/exoskelettsystem (DRDO-partner) | Ej offentliggjort | [Länk](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Tel Aviv | startup | MenteeBot | Sim-to-real-humanoid med enbart vision och neural inlärning, förvärvad av Mobileye | $917M | [Länk](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Dubai | public_oem | M1.5 Patrol | Autonoma markfordon och Physical AI-plattformar för säkerhetspatrullering (M1.5) | Ej offentliggjort | [Länk](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Abu Dhabi | national_center | TII Humanoid (ARRC) | ATRC centrum för autonom robotik + NVIDIA NVAITC Jetson Thor humanoidlabb | Ej offentliggjort | [Länk](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Riyadh | startup | Sara, Muhammad | Tvåspråkiga uttrycksfulla humanoider på arabiska/engelska (Sara och Muhammad) | Ej offentliggjort | [Länk](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Moscow | public_oem | Green | Företags-AI och labb för förkroppsligad robotik (humanoidprototypen Green) | Ej offentliggjort | [Länk](https://www.sberbank.com/) |
