# 11. Maailman humanoidirobottiyritysten hakemisto maittain

> `as_of_date`: `2026-12-30`
> Strukturoidut tietoaineistot: [`data/companies.json`](../../data/companies.json) (**92 yritystä · 19 maata**), [`data/robots.json`](../../data/robots.json) (152 alustaa), [`data/investments.json`](../../data/investments.json) (101 seurattua kierrosta)

Tämä hakemisto esittelee **92 humanoidirobotiikan ja fyysisen tekoälyn (Physical AI) yritystä 19 maasta**, ja se on linkitetty suoraan seurattuihin laitteistoalustoihin, aktiivisiin avoimen lähdekoodin tietovarastoihin sekä julkistettuihin rahoituskierroksiin tiedostosta `data/investments.json`. Julkistamattomat luvut on merkitty arvioinnin sijaan tunnisteella `Undisclosed`.

---

## 1. Yritysten maailmanlaajuinen jakauma maittain

| Maa | Koodi | Yritykset | Seurattu rahoitus | Johtavat yritykset |
| :--- | :---: | ---: | ---: | :--- |
| Kiina | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| Yhdysvallat | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| Etelä-Korea | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| Japani | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| Ranska | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| Saksa | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| Intia | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| Yhdistynyt kuningaskunta | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| Italia | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| Yhdistyneet arabiemiirikunnat | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| Taiwan | `TW` | 2 | - | Foxconn, Techman Robot |
| Israel | `IL` | 1 | $917M | Mentee Robotics |
| Sveitsi | `CH` | 1 | $110M | ANYbotics |
| Norja | `NO` | 1 | $100M | 1X Technologies |
| Kanada | `CA` | 1 | $58M | Sanctuary AI |
| Espanja | `ES` | 1 | - | PAL Robotics |
| Puola | `PL` | 1 | - | Clone Robotics |
| Venäjä | `RU` | 1 | - | Sber Robotics Center |
| Saudi-Arabia | `SA` | 1 | - | QSS AI & Robots |

---

## 2. Kiina (`CN`, 28 yritystä)

| Yritys | Maa / Kaupunki | Tyyppi / Listaus | Lippulaiva-alustat | Ydinteknologia | Seurattu rahoitus | Verkkosivusto |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Guangzhou | NYSE:XPEV | XPeng IRON | Sähköautojen autonomisen ajamisen Turing AI -sirut ja näköpino siirretty IRON-humanoidiin | $900M | [Linkki](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Beijing | startup | Galbot G1 | Pyörillä kulkeva kokoontaitettava kaksikätinen humanoidi, ruumiillistuneen tarttumisen VLA (Peking Univ./BIGAI) | $746M | [Linkki](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Shenzhen | startup | TRON 1, CL-2, Oli | Monimodaalinen piste-/pyörä-/jalkapohjaliikkuminen (TRON 1), täysikokoinen Oli/CL-2 | $428M | [Linkki](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Beijing | startup | STAR1, L7, Q5 | Suurinopeuksinen sähköinen kaksijalkainen robotti (STAR1), Humanoid-Gym RL, näppärä käsi XHand | $340M | [Linkki](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Shanghai | startup | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | PowerFlow-toimilaitteet, AimRT-väliohjelmisto, AgiBot World & GO-1 VLA | $283M | [Linkki](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Hangzhou | startup | R1, G1, H1 / H1-2 | Edulliset QDD-toimilaitteet, RL sim-to-real -liikkuminen, CycloneDDS SDK2 | $236M | [Linkki](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Shenzhen | startup | SE01, PM01, SA01 | Suorapolvinen luonnollinen kävely RL:llä, edullinen PM01, täysikokoinen SE01/T800 | $228M | [Linkki](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Shenzhen | startup | Kuavo (夸父) | Täysikokoinen HarmonyOS-yhteensopiva Kuavo-humanoidi, tehdas- ja logistiikkapilotit | $200M | [Linkki](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Shanghai | startup | GR-1, GR-2, GR-3 | Integroidut FSA-toimilaitteet, kuntoutusteknologiasta johdettu voimasäätö, GR-1/GR-2/GR-3 | $172M | [Linkki](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Beijing | startup | Booster T1, Booster K1 | RoboCupissa koetellut kestävät kaksijalkaiset robotit (T1/K1), avoin kehittäjä-SDK | $150M | [Linkki](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Shenzhen | HKEX:9880 | Walker S1, Walker S2, Walker X | Teollinen täysikokoinen Walker S -sarja, autonominen akunvaihto, laivasto-ohjelmisto | $130M | [Linkki](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Shenzhen | startup | Astribot S1 | Erittäin nopea ja ketterä ylävartalon vaijeri-/jännetoimilaitejärjestelmä (Astribot S1) | $100M | [Linkki](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Shenzhen | HKEX:2432 | Dobot Atom | Yhteistyörobottien toimitusketju ja tarkkuuskäsivarret laajennettu täysikokoiseen Atom-humanoidiin | $97M | [Linkki](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Hangzhou | physical_ai | Moz1 | Ruumiillistuneet perusmallit muotoutuvien ja kontaktipitoisten kohteiden manipulaatioon | $73M | [Linkki](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Beijing | startup | N2, Hobbs | Suurinopeuksiset maratonjuoksuun kykenevät kaksijalkaiset robotit (N2), ilmeikkäät bioniset kasvot | $42M | [Linkki](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Beijing | physical_ai | R1, R1 Pro | Mobiili kaksikätinen R1-laitteisto yhdistettynä päästä päähän -koulutettuihin ruumiillistuneen tekoälyn malleihin | $40M | [Linkki](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Hangzhou | industrial_oem | Jueying X30, Lynx M20 | Kaikissa sääolosuhteissa toimivat teolliset nelijalkaiset robotit (X30/M20) ja jalkarobottien ohjaus laajenemassa humanoideihin | $30M | [Linkki](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Suzhou | startup | MagicBot | Dreamen hautomot sähköiset toimilaitteet ja teollinen MagicBot-humanoidi | $21M | [Linkki](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Shenzhen | startup | TORA-ONE, DexH13 | Hall-ilmiöön perustuvat 6D-tuntoanturimatriisit + näppärät DexH13-kädet ja TORA-humanoidi | $15M | [Linkki](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Beijing | national_center | Tiangong (天工), Tiangong Ultra | Avoimen lähdekoodin sähköinen Tiangong/TienKung-humanoidi, XR-1 VLA, RoboMIND-vertailuaineisto | Undisclosed | [Linkki](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Hangzhou | startup | Apollo, Black Panther II | Zhejiangin yliopistosta spinoffina syntynyt huippunopea jalkarobotiikan dynamiikka | Undisclosed | [Linkki](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Shenzhen | industrial_oem | Pudu D7, Pudu D9 | Globaali kaupallisten palvelurobottilaivastojen kokemus laajennettu D7/D9-humanoideihin | Undisclosed | [Linkki](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Beijing | HKEX:1810 | CyberOne, CyberDog 2 | Älykoti- ja sähköauto-tekoälyekosysteemi, CyberOne-humanoidi ja CyberDog-nelijalkainen robotti | Undisclosed | [Linkki](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Shanghai | national_center | Qinglong (OpenLoong) | OpenAtom OpenLoong/Qinglong -avoimen lähdekoodin CAD, ROS-riippumaton C++-kehys, 5,000 m² koulutustila | Undisclosed | [Linkki](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Wuhu | automotive_oem | Mornine | Autokaupan esittelytiloihin ja tehtaisiin suunnattu kaksikätinen humanoidi (Mornine) | Undisclosed | [Linkki](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Shanghai | startup | Xingzhe 2 | Bioninen jännekäyttöinen kevyt kaksijalkainen robotti (Xingzhe 2) | Undisclosed | [Linkki](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Guangzhou | automotive_oem | GoMate | Muuntautuva pyörä-/jalkahybridiliikkuminen (GoMate) | Undisclosed | [Linkki](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Shanghai | startup | Forerunner K2 | Planeettarullaruuvilla toimivat lineaariset toimilaitteet, raskaan hyötykuorman Forerunner K2 | Undisclosed | [Linkki](https://www.gotokepler.com/) |

---

## 3. Yhdysvallat (`US`, 19) ja Kanada (`CA`, 1)

| Yritys | Maa / Kaupunki | Tyyppi / Listaus | Lippulaiva-alustat | Ydinteknologia | Seurattu rahoitus | Verkkosivusto |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / San Francisco | physical_ai | π0 / π0.5 Fleet | π0 / π0.5 Vision-Language-Action flow-matching -yleisrobottiperusmallit | $2.50B | [Linkki](https://www.pi.website/) |
| **Skild AI** | US / Pittsburgh | physical_ai | Skild Brain S1 | Kaksijalkaisiin, nelijalkaisiin ja robottikäsivarsiin yleistyvä yleiskäyttöinen robottiaivo (S1) | $2.20B | [Linkki](https://www.skild.ai/) |
| **Figure AI** | US / San Jose | startup | Figure 02, Figure 03 | Helix päästä päähän -VLA + suuren volyymin BotQ-humanoidituotantolinja | $1.75B | [Linkki](https://www.figure.ai/) |
| **Apptronik** | US / Austin | startup | Apollo | Modulaarinen sähköinen Apollo-humanoidi + Google DeepMind Gemini Robotics | $935M | [Linkki](https://apptronik.com/) |
| **Boston Dynamics** | US / Waltham | industrial_oem | Electric Atlas, Spot, Stretch | 360° suuren vääntömomentin sähkönivelet (Electric Atlas), vuosikymmenten johtoasema dynaamisessa WBC:ssä | $880M | [Linkki](https://bostondynamics.com/) |
| **Agility Robotics** | US / Tangent | startup | Digit | Kaupallinen RaaS-laivasto (Digit), RoboFab-massatuotanto, Arc-pilvilaivastonhallinta | $550M | [Linkki](https://agilityrobotics.com/) |
| **Dexterity** | US / Redwood City | industrial_oem | Mech | Monikätiset fyysisen tekoälyn kuorma-autonpurkusuperhumanoidit (Mech) | $145M | [Linkki](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Redwood City | startup | DYNA 2.1 | Korkean sijoitetun pääoman tuoton kaupalliset fyysiset agentit (DYNA 2.1) pesuloihin ja tehtaisiin | $120M | [Linkki](https://www.dynarobotics.com/) |
| **GITAI** | US / Torrance | startup | S2, R1 | Säteilynkestävät autonomiset avaruushumanoidit ja matomaiset manipulaattorit | $45M | [Linkki](https://gitai.tech/) |
| **Sunday Robotics** | US / Mountain View | startup | Memo | ALOHA-sukuinen kotikäyttöön tarkoitettu pyörillä liikkuva robotti (Memo), koulutettu Skill Capture Gloves -käsineillä | $35M | [Linkki](https://www.sunday.ai/) |
| **Persona AI** | US / Houston | startup | Persona Heavy Humanoid | Raskaaseen teollisuuteen, telakoille, hitsaukseen ja terästöihin rakennettu kestävä humanoidi | $27M | [Linkki](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / San Francisco | startup | Phantom MK1 | Kestävä titaanirunkoinen teollinen ja kaksikäyttöinen humanoidi (Phantom MK1) | $11M | [Linkki](https://foundation.bot/) |
| **Reflex Robotics** | US / Brooklyn | startup | Reflex One | Edullinen pyörillä kulkeva torsomanipulaattori + human-in-the-loop-teleoperaatio | $7M | [Linkki](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Palo Alto | startup | K-Bot | Avoimen lähdekoodin alle $15k kehittäjähumanoidi (K-Bot) ja sim-to-real-työkaluketju | $4M | [Linkki](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Santa Clara | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor, Isaac Sim/Lab, Cosmos-maailmamalli, avoin GR00T N1 -humanoidi-VLA | Undisclosed | [Linkki](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Mountain View | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics, RT-2, Open X-Embodiment, MuJoCo-fysiikkamoottori | Undisclosed | [Linkki](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Austin | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | Räätälöidyt pelkkään näköön perustuvat FSD-neuroverkot, omat lineaari-/kiertotoimilaitteet, Optimus Gen 2/3 | Undisclosed | [Linkki](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Pensacola | startup | Alex | IHMC:stä spinoffina syntynyt edullinen ja kestävä kaksijalkainen liikkuminen | Undisclosed | [Linkki](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Austin | startup | Yogi | Kompakti, lähestyttävä sosiaalinen ja kotikäyttöön suunniteltu humanoidimuotoilu | Undisclosed | [Linkki](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Vancouver | startup | Phoenix | Kognitiivinen Carbon-tekoäly + hydrauliset erittäin näppärät tuntoherkät kädet (Phoenix) | $58M | [Linkki](https://www.sanctuary.ai/) |

---

## 4. Etelä-Korea (`KR`, 10) ja Japani (`JP`, 9)

| Yritys | Maa / Kaupunki | Tyyppi / Listaus | Lippulaiva-alustat | Ydinteknologia | Seurattu rahoitus | Verkkosivusto |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Seoul | KRX:005380 | Electric Atlas (Deployment) | Boston Dynamicsin emoyhtiö, Robotics LAB, globaali Atlas-tehdaskäyttöönoton pääomainvestointiohjelma (CapEx) | $2.10B | [Linkki](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Daejeon | KRX:277810 | RB-Y1, HUBO 2 | KAIST HUBO -perimä, omat toimilaitteet, mobiili kaksikätinen RB-Y1-humanoidi | $182M | [Linkki](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Seoul | startup | Friday | Autonominen valmistusteollisuuden humanoidi (Friday) erittäin näppärillä käsillä | $103M | [Linkki](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Yongin | startup | ALLEX | Mukautuvat kevyet toimilaitteet, puettavan robotiikan tausta, yleiskäyttöinen ALLEX-humanoidi | $10M | [Linkki](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ansan | startup | Alice 4, Alice M1 | Hanyang Univ. ERICA -tausta, ALICE-sarja laivanrakennukseen ja rakentamiseen | $4M | [Linkki](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Seoul | KRX:108490 | AI Worker, AI Sapiens | Älykkäät DYNAMIXEL-toimilaitteet, fyysisen tekoälyn kaksikätinen AI Worker | Undisclosed | [Linkki](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Seoul | KRX:066570 | CLOiD | Kodinkone-ekosysteemi + bioninen koti-/palveluhumanoidi CLOiD | Undisclosed | [Linkki](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Seongnam | KRX:035420 | Ambidex | ARC-pilviaivorobotiikka, digitaaliset kaksoset, mukautuva manipulaattori Ambidex | Undisclosed | [Linkki](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Seoul | physical_ai | RLDX Dexterity Model | Laitteistoriippumattomat näppäryyden perusmallit (RLDX) ja 4D+ tehdasdata-aineistot | Undisclosed | [Linkki](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Seoul | KRX:005930 | Samsung / Rainbow Future Fleet | Future Robotics Office, Rainbow Roboticsin emoyhtiö, tekoälypohjainen koti- ja puolijohdetehdasautomaatio | Undisclosed | [Linkki](https://research.samsung.com/) |
| **Telexistence** | JP / Tokyo | startup | TX SCARA, GHOST | Vähittäiskaupan tekoälyhyllytysrobotit (TX SCARA / GHOST) laajamittaisessa käytössä lähikaupoissa | $170M | [Linkki](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Tokyo | TYO:7267 | ASIMO, Honda Avatar Robot | Uranauurtava ZMP-kaksijalkaiskävelyperimä (ASIMO) ja etäohjattava avatar-robotti | Undisclosed | [Linkki](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Tokyo | industrial_oem | NEXTAGE, HRP-5P | Kaksikätinen teollisuushumanoidi NEXTAGE käytössä elektroniikka- ja lääketehtaissa | Undisclosed | [Linkki](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Tokyo | startup | Sciurus17, Foodly | Kompaktit ROS-natiivit humanoidit (Sciurus17, Foodly) ja tekoälykoulutusalustat | Undisclosed | [Linkki](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Tokyo | TYO:6758 | QRIO (Historical), aibo | Toimilaite-, CMOS-kuva-anturi- sekä historiallinen QRIO/SDR-4X-viihdekaksijalkais-T&K | Undisclosed | [Linkki](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Tokyo | startup | Torobo, Torobo Arm | Vääntömomenttiohjatut tutkimuskäyttöön tarkoitetut kaksikätiset ja humanoidialustat (Torobo) | Undisclosed | [Linkki](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Toyota | TYO:7203 | Punyo, T-HR3 | Pehmeäkuplainen koko kehon manipulaatio (Punyo), Diffusion Policy, teleoperoitu T-HR3 | Undisclosed | [Linkki](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Kobe | TYO:7012 | Kaleido 8 / 9 | Raskaan käytön katastrofi- ja teollisuuskaksijalkainen (Kaleido 8/9), luotettava kaatumisesta palautuminen | Undisclosed | [Linkki](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Kawasaki | startup | ugo | Pilviteleoperoitu kiinteistöturvallisuus- ja palvelurobotti (ugo) | Undisclosed | [Linkki](https://mirarobotics.io/) |

---

## 5. Eurooppa (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| Yritys | Maa / Kaupunki | Tyyppi / Listaus | Lippulaiva-alustat | Ydinteknologia | Seurattu rahoitus | Verkkosivusto |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Metzingen | startup | 4NE-1, MiPA, MAiRA | Kognitiivinen voimapalauterobotiikka, Neuraverse-pilvi, Porschen muotoilema 4NE-1 | $1.52B | [Linkki](https://neura-robotics.com/) |
| **Agile Robots** | DE / Munich | industrial_oem | Diana 7, Agile ONE | DLR-vääntömomenttiohjausperimä, teolliset Diana/Agile ONE -tekoälyjärjestelmät | $220M | [Linkki](https://www.agile-robots.com/) |
| **Devanthro** | DE / Munich | startup | Robody | Jännekäyttöinen mukautuva tuki- ja liikuntaelimistöön perustuva telepresenssihumanoidi (Robody) | Undisclosed | [Linkki](https://www.devanthro.com/) |
| **1X Technologies** | NO / Moss | startup | NEO, EVE | Pehmeät jännekäyttöiset mukautuvat toimilaitteet, kotiturvallinen NEO-humanoidi, OpenAI:n tukema | $100M | [Linkki](https://www.1x.tech/) |
| **Wandercraft** | FR / Paris | startup | Atalante X, Calvin 40 | Itsetasapainottavat kliiniset eksoskeletonit (Atalante) laajenemassa teollisiin humanoideihin | $75M | [Linkki](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Paris | startup | Mirokaï, Miroki | Tyylitellyt pyörivällä pallopohjalla liikkuvat palveluhumanoidit (Mirokaï/Miroki) sairaaloihin | $16M | [Linkki](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Paris | industrial_oem | NAO, Pepper | Ikoniset HRI-alustat (NAO, Pepper) laajassa käytössä globaalissa koulutuksessa ja tutkimuksessa | Undisclosed | [Linkki](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Bordeaux | startup | Reachy 2 | Avoimen lähdekoodin ilmeikäs kaksikätinen Reachy 2 integroituna Hugging Face LeRobotiin | Undisclosed | [Linkki](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / London | startup | HMND 01 | Modulaarinen pyörä-/kaksijalkainen teollinen HMND 01 -alusta tehtaisiin ja logistiikkaan | $50M | [Linkki](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Falmouth | industrial_oem | Ameca, Mesmer | Erittäin ilmeikäs kasvoanimatroniikka ja sosiaalinen HRI-androidi (Ameca) | Undisclosed | [Linkki](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Besana in Brianza | startup | RoBee | CE-sertifioitu kognitiivinen teollisuushumanoidi (RoBee), suunniteltu EU:n tehdasturvallisuuteen | $30M | [Linkki](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Genoa | startup | GENE.01 | IIT iCub/ergoCub -teollisuusspinoff, joka vie GENE.01:n sarjatuotantoon | Undisclosed | [Linkki](https://www.iit.it/) |
| **PAL Robotics** | ES / Barcelona | industrial_oem | TALOS, Kangaroo, TIAGo | EU:n lippulaivatutkimushumanoidit (TALOS, Kangaroo, REEM-C, TIAGo) | Undisclosed | [Linkki](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Wroclaw | startup | Clone Alpha, Protoclone | Hydrauliset/pneumaattiset keinolihastoimiset tuki- ja liikuntaelinandroidit (Clone Alpha) | Undisclosed | [Linkki](https://clonerobotics.com/) |
| **ANYbotics** | CH / Zurich | industrial_oem | ANYmal, ANYmal X | ETH Zürich RSL -spinoff, ATEX-sertifioitu teollinen nelijalkainen robotti (ANYmal) | $110M | [Linkki](https://www.anybotics.com/) |

---

## 6. Taiwan (`TW`), Intia (`IN`), Israel (`IL`), Lähi-itä (`AE`, `SA`) ja Venäjä (`RU`)

| Yritys | Maa / Kaupunki | Tyyppi / Listaus | Lippulaiva-alustat | Ydinteknologia | Seurattu rahoitus | Verkkosivusto |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / New Taipei | TWSE:2317 | Nurabot | Globaali EMS-valmistusmittakaava, NVIDIA Isaac -digitaaliset kaksoset, Nurabot-avustaja | Undisclosed | [Linkki](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Taoyuan | TWSE:4585 | TM Humanoid | Quantan tukemat näköintegroidut yhteistyörobotit laajenemassa kaksikätiseen TM Humanoidiin | Undisclosed | [Linkki](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Noida | industrial_oem | Elixis / Humanoid R&D | Reliancen tukema AMR/ASRS-johtaja laajenemassa teollisiin humanoideihin | $132M | [Linkki](https://addverb.com/) |
| **Muks Robotics** | IN / Pune | startup | Spaceo M1 | Intialaiset yleiskäyttöiset tekoälyhumanoidiprototyypit (Spaceo M1) | Undisclosed | [Linkki](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Hyderabad | startup | Svaya Bimanual / Quadruped | Voimaohjatut yhteistyörobotit sekä kaksikätiset humanoidi- ja eksoskeletonijärjestelmät (DRDO-kumppani) | Undisclosed | [Linkki](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Tel Aviv | startup | MenteeBot | Mobileyen ostama pelkästään näköön perustuvalla neuroverkko-oppimisella koulutettu sim-to-real-humanoidi | $917M | [Linkki](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Dubai | public_oem | M1.5 Patrol | Autonomiset maa-ajoneuvot ja fyysisen tekoälyn turvapartiointialustat (M1.5) | Undisclosed | [Linkki](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Abu Dhabi | national_center | TII Humanoid (ARRC) | ATRC:n autonomisen robotiikan keskus + NVIDIA NVAITC Jetson Thor -humanoidilaboratorio | Undisclosed | [Linkki](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Riyadh | startup | Sara, Muhammad | Kaksikieliset arabiaa/englantia puhuvat ilmeikkäät humanoidit (Sara & Muhammad) | Undisclosed | [Linkki](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Moscow | public_oem | Green | Yrityksen tekoäly- ja ruumiillistuneen robotiikan laboratorio (Green-humanoidiprototyyppi) | Undisclosed | [Linkki](https://www.sberbank.com/) |
