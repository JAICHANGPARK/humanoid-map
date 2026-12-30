# 11. Wereldwijd overzicht van humanoïde-robotbedrijven per land

> `as_of_date`: `2026-12-30`
> Gestructureerde datasets: [`data/companies.json`](../../data/companies.json) (**92 bedrijven · 19 landen**), [`data/robots.json`](../../data/robots.json) (152 platforms), [`data/investments.json`](../../data/investments.json) (101 gevolgde rondes)

Dit overzicht profileert **92 bedrijven op het gebied van humanoïde robotica en Physical AI in 19 landen**, rechtstreeks gekoppeld aan gevolgde hardwareplatforms, actieve open-source repositories en bekendgemaakte financieringsrondes uit `data/investments.json`. Niet-bekendgemaakte bedragen blijven aangeduid als `Undisclosed` in plaats van geschat te worden.

---

## 1. Wereldwijde verdeling van bedrijven per land

| Land | Code | Bedrijven | Gevolgde financiering | Toonaangevende bedrijven |
| :--- | :---: | ---: | ---: | :--- |
| China | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| Verenigde Staten | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| Zuid-Korea | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| Japan | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| Frankrijk | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| Duitsland | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| India | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| Verenigd Koninkrijk | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| Italië | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| Verenigde Arabische Emiraten | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| Taiwan | `TW` | 2 | - | Foxconn, Techman Robot |
| Israël | `IL` | 1 | $917M | Mentee Robotics |
| Zwitserland | `CH` | 1 | $110M | ANYbotics |
| Noorwegen | `NO` | 1 | $100M | 1X Technologies |
| Canada | `CA` | 1 | $58M | Sanctuary AI |
| Spanje | `ES` | 1 | - | PAL Robotics |
| Polen | `PL` | 1 | - | Clone Robotics |
| Rusland | `RU` | 1 | - | Sber Robotics Center |
| Saoedi-Arabië | `SA` | 1 | - | QSS AI & Robots |

---

## 2. China (`CN`, 28 bedrijven)

| Bedrijf | Land / Stad | Type / Beursnotering | Vlaggenschipplatforms | Kerntechnologie | Gevolgde financiering | Website |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Guangzhou | NYSE:XPEV | XPeng IRON | Turing AI-chips en vision-stack voor autonoom rijden uit EV's overgezet naar de IRON-humanoïde | $900M | [Link](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Beijing | startup | Galbot G1 | Opvouwbare twee-armige humanoïde op wielen, embodied grasping VLA (Peking Univ./BIGAI) | $746M | [Link](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Shenzhen | startup | TRON 1, CL-2, Oli | Multimodale punt-/wiel-/zool-locomotie (TRON 1), Oli/CL-2 op ware grootte | $428M | [Link](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Beijing | startup | STAR1, L7, Q5 | Hogesnelheids elektrische tweevoeter (STAR1), Humanoid-Gym RL, behendige hand XHand | $340M | [Link](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Shanghai | startup | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | PowerFlow-actuatoren, AimRT-middleware, AgiBot World & GO-1 VLA | $283M | [Link](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Hangzhou | startup | R1, G1, H1 / H1-2 | Betaalbare QDD-actuatoren, RL sim-to-real locomotie, CycloneDDS SDK2 | $236M | [Link](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Shenzhen | startup | SE01, PM01, SA01 | Natuurlijke loopgang met gestrekte knieën via RL, betaalbare PM01, SE01/T800 op ware grootte | $228M | [Link](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Shenzhen | startup | Kuavo (夸父) | Kuavo HarmonyOS-compatibele humanoïde op ware grootte, fabrieks- en logistieke pilots | $200M | [Link](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Shanghai | startup | GR-1, GR-2, GR-3 | Geïntegreerde FSA-actuatoren, uit revalidatie afgeleide krachtregeling, GR-1/GR-2/GR-3 | $172M | [Link](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Beijing | startup | Booster T1, Booster K1 | In RoboCup bewezen robuuste tweevoeters (T1/K1), open ontwikkelaars-SDK | $150M | [Link](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Shenzhen | HKEX:9880 | Walker S1, Walker S2, Walker X | Industriële Walker S-serie op ware grootte, autonome batterijwissel, vlootsoftware | $130M | [Link](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Shenzhen | startup | Astribot S1 | Ultrasnelle, wendbare kabel-/peesactuatie voor het bovenlichaam (Astribot S1) | $100M | [Link](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Shenzhen | HKEX:2432 | Dobot Atom | Cobot-toeleveringsketen en precisiearmen uitgebreid naar de Atom-humanoïde op ware grootte | $97M | [Link](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Hangzhou | physical_ai | Moz1 | Embodied foundation models voor vervormbare en contactrijke manipulatie | $73M | [Link](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Beijing | startup | N2, Hobbs | Snelle marathonlopende tweevoeters (N2), expressieve bionische gezichten | $42M | [Link](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Beijing | physical_ai | R1, R1 Pro | Mobiele twee-armige R1-hardware gekoppeld aan end-to-end embodied AI-modellen | $40M | [Link](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Hangzhou | industrial_oem | Jueying X30, Lynx M20 | Industriële viervoeters voor alle weersomstandigheden (X30/M20) en besturing van looprobots uitgebreid naar humanoïden | $30M | [Link](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Suzhou | startup | MagicBot | Door Dreame geïncubeerde elektrische actuatoren en de industriële MagicBot-humanoïde | $21M | [Link](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Shenzhen | startup | TORA-ONE, DexH13 | Hall-effect 6D-tactiele arraysensoren + DexH13 behendige handen en TORA-humanoïde | $15M | [Link](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Beijing | national_center | Tiangong (天工), Tiangong Ultra | Open-source elektrische Tiangong/TienKung-humanoïde, XR-1 VLA, RoboMIND-benchmark | Undisclosed | [Link](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Hangzhou | startup | Apollo, Black Panther II | Ultrasnelle dynamiek voor looprobots, spin-out van Zhejiang University | Undisclosed | [Link](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Shenzhen | industrial_oem | Pudu D7, Pudu D9 | Wereldwijde ervaring met commerciële servicerobotvloten uitgebreid naar D7/D9-humanoïden | Undisclosed | [Link](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Beijing | HKEX:1810 | CyberOne, CyberDog 2 | Smart-home- en EV-AI-ecosysteem, CyberOne-humanoïde en CyberDog-viervoeter | Undisclosed | [Link](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Shanghai | national_center | Qinglong (OpenLoong) | OpenAtom OpenLoong/Qinglong open-source CAD, ROS-vrij C++-raamwerk, trainingslocatie van 5,000 m² | Undisclosed | [Link](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Wuhu | automotive_oem | Mornine | Twee-armige humanoïde voor autoshowrooms en fabrieken (Mornine) | Undisclosed | [Link](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Shanghai | startup | Xingzhe 2 | Bionische, pees-aangedreven lichtgewicht tweevoeter (Xingzhe 2) | Undisclosed | [Link](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Guangzhou | automotive_oem | GoMate | Hybride locomotie met variabele wielen/benen (GoMate) | Undisclosed | [Link](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Shanghai | startup | Forerunner K2 | Lineaire actuatoren met planetaire rollenspindel, Forerunner K2 voor zware lasten | Undisclosed | [Link](https://www.gotokepler.com/) |

---

## 3. Verenigde Staten (`US`, 19) & Canada (`CA`, 1)

| Bedrijf | Land / Stad | Type / Beursnotering | Vlaggenschipplatforms | Kerntechnologie | Gevolgde financiering | Website |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / San Francisco | physical_ai | π0 / π0.5 Fleet | π0 / π0.5 Vision-Language-Action flow-matching generalistische robot-foundation-modellen | $2.50B | [Link](https://www.pi.website/) |
| **Skild AI** | US / Pittsburgh | physical_ai | Skild Brain S1 | Universeel robotbrein (S1) gegeneraliseerd voor tweevoeters, viervoeters en robotarmen | $2.20B | [Link](https://www.skild.ai/) |
| **Figure AI** | US / San Jose | startup | Figure 02, Figure 03 | Helix end-to-end VLA + BotQ-productielijn voor grootschalige humanoïdeproductie | $1.75B | [Link](https://www.figure.ai/) |
| **Apptronik** | US / Austin | startup | Apollo | Modulaire elektrische Apollo-humanoïde + Google DeepMind Gemini Robotics | $935M | [Link](https://apptronik.com/) |
| **Boston Dynamics** | US / Waltham | industrial_oem | Electric Atlas, Spot, Stretch | Elektrische gewrichten met hoog koppel en 360°-bereik (Electric Atlas), decennialang leiderschap in dynamische WBC | $880M | [Link](https://bostondynamics.com/) |
| **Agility Robotics** | US / Tangent | startup | Digit | Commerciële RaaS-vloot (Digit), RoboFab-massaproductie, Arc cloud-vlootbeheerder | $550M | [Link](https://agilityrobotics.com/) |
| **Dexterity** | US / Redwood City | industrial_oem | Mech | Meerarmige Physical AI-superhumanoïden voor het lossen van vrachtwagens (Mech) | $145M | [Link](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Redwood City | startup | DYNA 2.1 | Commerciële fysieke agents met hoge ROI (DYNA 2.1) voor wasserijen en fabrieken | $120M | [Link](https://www.dynarobotics.com/) |
| **GITAI** | US / Torrance | startup | S2, R1 | Stralingsbestendige autonome humanoïde en inchworm-manipulatoren voor de ruimtevaart | $45M | [Link](https://gitai.tech/) |
| **Sunday Robotics** | US / Mountain View | startup | Memo | Huishoudrobot op wielen uit de ALOHA-lijn (Memo), getraind met Skill Capture Gloves | $35M | [Link](https://www.sunday.ai/) |
| **Persona AI** | US / Houston | startup | Persona Heavy Humanoid | Robuuste humanoïde voor de zware industrie, gebouwd voor scheepswerven, laswerk en staalconstructie | $27M | [Link](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / San Francisco | startup | Phantom MK1 | Robuuste industriële en dual-use humanoïde met titanium frame (Phantom MK1) | $11M | [Link](https://foundation.bot/) |
| **Reflex Robotics** | US / Brooklyn | startup | Reflex One | Betaalbare torsomanipulator op wielen + human-in-the-loop teleoperatie | $7M | [Link](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Palo Alto | startup | K-Bot | Open-source ontwikkelaarshumanoïde onder $15k (K-Bot) en sim-to-real toolchain | $4M | [Link](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Santa Clara | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor, Isaac Sim/Lab, Cosmos-wereldmodel, GR00T N1 open humanoïde VLA | Undisclosed | [Link](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Mountain View | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics, RT-2, Open X-Embodiment, MuJoCo-fysica-engine | Undisclosed | [Link](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Austin | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | Eigen vision-only neurale netwerken van FSD, eigen lineaire/roterende actuatoren, Optimus Gen 2/3 | Undisclosed | [Link](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Pensacola | startup | Alex | Betaalbare, robuuste tweevoetige mobiliteit, spin-out van IHMC | Undisclosed | [Link](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Austin | startup | Yogi | Compact, toegankelijk ontwerp voor sociale en huishoudelijke humanoïden | Undisclosed | [Link](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Vancouver | startup | Phoenix | Carbon cognitieve AI + hydraulische tactiele handen met hoge behendigheid (Phoenix) | $58M | [Link](https://www.sanctuary.ai/) |

---

## 4. Zuid-Korea (`KR`, 10) & Japan (`JP`, 9)

| Bedrijf | Land / Stad | Type / Beursnotering | Vlaggenschipplatforms | Kerntechnologie | Gevolgde financiering | Website |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Seoul | KRX:005380 | Electric Atlas (Deployment) | Moederbedrijf van Boston Dynamics, Robotics LAB, wereldwijde CapEx voor Atlas-fabrieksinzet | $2.10B | [Link](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Daejeon | KRX:277810 | RB-Y1, HUBO 2 | KAIST HUBO-erfgoed, eigen actuatoren, mobiele twee-armige humanoïde RB-Y1 | $182M | [Link](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Seoul | startup | Friday | Autonome productiehumanoïde (Friday) met zeer behendige handen | $103M | [Link](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Yongin | startup | ALLEX | Compliante lichtgewicht actuatoren, wearable-erfgoed, multifunctionele humanoïde ALLEX | $10M | [Link](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ansan | startup | Alice 4, Alice M1 | Hanyang Univ. ERICA-afstamming, ALICE-serie voor scheepsbouw en bouwsector | $4M | [Link](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Seoul | KRX:108490 | AI Worker, AI Sapiens | DYNAMIXEL slimme actuatoren, Physical AI twee-armige AI Worker | Undisclosed | [Link](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Seoul | KRX:066570 | CLOiD | Ecosysteem voor huishoudelijke apparaten + bionische thuis-/servicehumanoïde CLOiD | Undisclosed | [Link](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Seongnam | KRX:035420 | Ambidex | ARC cloud-brain robotica, digital twins, compliante manipulator Ambidex | Undisclosed | [Link](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Seoul | physical_ai | RLDX Dexterity Model | Hardware-agnostische foundation-modellen voor behendigheid (RLDX) en 4D+-fabrieksdatasets | Undisclosed | [Link](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Seoul | KRX:005930 | Samsung / Rainbow Future Fleet | Future Robotics Office, moederbedrijf van Rainbow Robotics, AI-automatisering voor thuis en halfgeleiderfabrieken | Undisclosed | [Link](https://research.samsung.com/) |
| **Telexistence** | JP / Tokyo | startup | TX SCARA, GHOST | AI-bevoorradingsrobots voor de retail (TX SCARA / GHOST) op schaal ingezet in buurtwinkels | $170M | [Link](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Tokyo | TYO:7267 | ASIMO, Honda Avatar Robot | Baanbrekend erfgoed in tweevoetig lopen met ZMP (ASIMO) en op afstand bestuurbare avatarrobot | Undisclosed | [Link](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Tokyo | industrial_oem | NEXTAGE, HRP-5P | Twee-armige industriële humanoïde NEXTAGE, ingezet in elektronica- en farmaceutische fabrieken | Undisclosed | [Link](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Tokyo | startup | Sciurus17, Foodly | Compacte ROS-native humanoïden (Sciurus17, Foodly) en educatieve AI-platforms | Undisclosed | [Link](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Tokyo | TYO:6758 | QRIO (Historical), aibo | Actuatoren, CMOS-beeldsensoren en historische R&D rond tweevoetig entertainment (QRIO/SDR-4X) | Undisclosed | [Link](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Tokyo | startup | Torobo, Torobo Arm | Koppelgestuurde onderzoeksplatforms met twee armen en humanoïden (Torobo) | Undisclosed | [Link](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Toyota | TYO:7203 | Punyo, T-HR3 | Soft-bubble manipulatie met het hele lichaam (Punyo), Diffusion Policy, teleop T-HR3 | Undisclosed | [Link](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Kobe | TYO:7012 | Kaleido 8 / 9 | Zware tweevoeter voor rampenbestrijding en industrie (Kaleido 8/9), robuust valherstel | Undisclosed | [Link](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Kawasaki | startup | ugo | Via de cloud op afstand bestuurde beveiligings- en servicerobot voor gebouwen (ugo) | Undisclosed | [Link](https://mirarobotics.io/) |

---

## 5. Europa (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| Bedrijf | Land / Stad | Type / Beursnotering | Vlaggenschipplatforms | Kerntechnologie | Gevolgde financiering | Website |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Metzingen | startup | 4NE-1, MiPA, MAiRA | Cognitieve robotica met krachtterugkoppeling, Neuraverse-cloud, door Porsche vormgegeven 4NE-1 | $1.52B | [Link](https://neura-robotics.com/) |
| **Agile Robots** | DE / Munich | industrial_oem | Diana 7, Agile ONE | DLR-erfgoed in koppelregeling, industriële AI-systemen Diana/Agile ONE | $220M | [Link](https://www.agile-robots.com/) |
| **Devanthro** | DE / Munich | startup | Robody | Pees-aangedreven compliante musculoskeletale telepresence-humanoïde (Robody) | Undisclosed | [Link](https://www.devanthro.com/) |
| **1X Technologies** | NO / Moss | startup | NEO, EVE | Zachte pees-aangedreven compliante actuatoren, thuisveilige NEO-humanoïde, gesteund door OpenAI | $100M | [Link](https://www.1x.tech/) |
| **Wandercraft** | FR / Paris | startup | Atalante X, Calvin 40 | Zelfbalancerende klinische exoskeletten (Atalante), uitgebreid naar industriële humanoïden | $75M | [Link](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Paris | startup | Mirokaï, Miroki | Gestileerde servicehumanoïden op een rollende bol (Mirokaï/Miroki) voor ziekenhuizen | $16M | [Link](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Paris | industrial_oem | NAO, Pepper | Iconische HRI-platforms (NAO, Pepper), wereldwijd veel gebruikt in onderwijs en onderzoek | Undisclosed | [Link](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Bordeaux | startup | Reachy 2 | Open-source expressieve twee-armige Reachy 2, geïntegreerd met Hugging Face LeRobot | Undisclosed | [Link](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / London | startup | HMND 01 | Modulair industrieel HMND 01-platform (op wielen/twee benen) voor fabrieken en logistiek | $50M | [Link](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Falmouth | industrial_oem | Ameca, Mesmer | Zeer expressieve gezichtsanimatronica en sociale HRI-androïde (Ameca) | Undisclosed | [Link](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Besana in Brianza | startup | RoBee | CE-gecertificeerde cognitieve industriële humanoïde (RoBee), gebouwd voor EU-fabrieksveiligheid | $30M | [Link](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Genoa | startup | GENE.01 | Industriële spin-out van IIT iCub/ergoCub die GENE.01 naar serieproductie brengt | Undisclosed | [Link](https://www.iit.it/) |
| **PAL Robotics** | ES / Barcelona | industrial_oem | TALOS, Kangaroo, TIAGo | Europese toonaangevende onderzoekshumanoïden (TALOS, Kangaroo, REEM-C, TIAGo) | Undisclosed | [Link](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Wroclaw | startup | Clone Alpha, Protoclone | Hydraulische/pneumatische musculoskeletale androïden met kunstmatige spieren (Clone Alpha) | Undisclosed | [Link](https://clonerobotics.com/) |
| **ANYbotics** | CH / Zurich | industrial_oem | ANYmal, ANYmal X | Spin-out van ETH Zurich RSL, ATEX-gecertificeerde industriële viervoeter (ANYmal) | $110M | [Link](https://www.anybotics.com/) |

---

## 6. Taiwan (`TW`), India (`IN`), Israël (`IL`), Midden-Oosten (`AE`, `SA`) & Rusland (`RU`)

| Bedrijf | Land / Stad | Type / Beursnotering | Vlaggenschipplatforms | Kerntechnologie | Gevolgde financiering | Website |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / New Taipei | TWSE:2317 | Nurabot | Wereldwijde EMS-productieschaal, NVIDIA Isaac digital twins, Nurabot-assistent | Undisclosed | [Link](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Taoyuan | TWSE:4585 | TM Humanoid | Door Quanta gesteunde cobots met geïntegreerde vision, uitgebreid naar twee-armige TM Humanoid | Undisclosed | [Link](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Noida | industrial_oem | Elixis / Humanoid R&D | Door Reliance gesteunde marktleider in AMR/ASRS, uitbreidend naar industriële humanoïden | $132M | [Link](https://addverb.com/) |
| **Muks Robotics** | IN / Pune | startup | Spaceo M1 | Indiase multifunctionele AI-humanoïdeprototypes (Spaceo M1) | Undisclosed | [Link](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Hyderabad | startup | Svaya Bimanual / Quadruped | Krachtgestuurde cobots en tweehandige humanoïde-/exoskeletsystemen (DRDO-partner) | Undisclosed | [Link](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Tel Aviv | startup | MenteeBot | Sim-to-real vision-only neuraal lerende humanoïde, overgenomen door Mobileye | $917M | [Link](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Dubai | public_oem | M1.5 Patrol | Autonome grondvoertuigen en Physical AI-beveiligingspatrouilleplatforms (M1.5) | Undisclosed | [Link](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Abu Dhabi | national_center | TII Humanoid (ARRC) | ATRC autonoom roboticacentrum + NVIDIA NVAITC Jetson Thor humanoïde-lab | Undisclosed | [Link](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Riyadh | startup | Sara, Muhammad | Tweetalige Arabisch/Engelse expressieve humanoïden (Sara & Muhammad) | Undisclosed | [Link](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Moscow | public_oem | Green | Bedrijfs-AI- en embodied-roboticalab (Green humanoïdeprototype) | Undisclosed | [Link](https://www.sberbank.com/) |
