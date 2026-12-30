# 11. দেশভিত্তিক বৈশ্বিক হিউম্যানয়েড রোবট কোম্পানির ডিরেক্টরি

> `as_of_date`: `2026-12-30`
> কাঠামোগত ডেটাসেট: [`data/companies.json`](../../data/companies.json) (**92টি কোম্পানি · 19টি দেশ**), [`data/robots.json`](../../data/robots.json) (152টি প্ল্যাটফর্ম), [`data/investments.json`](../../data/investments.json) (101টি ট্র্যাককৃত রাউন্ড)

এই ডিরেক্টরিতে **19টি দেশের 92টি হিউম্যানয়েড রোবটিক্স এবং Physical AI কোম্পানির** প্রোফাইল রয়েছে, যা সরাসরি ট্র্যাককৃত হার্ডওয়্যার প্ল্যাটফর্ম, লাইভ ওপেন-সোর্স রিপোজিটরি এবং `data/investments.json` থেকে প্রাপ্ত প্রকাশিত ফান্ডিং রাউন্ডের সাথে ক্রস-লিঙ্ক করা হয়েছে। অপ্রকাশিত পরিসংখ্যান অনুমান না করে `Undisclosed` রাখা হয়েছে।

---

## 1. দেশ অনুযায়ী বৈশ্বিক কোম্পানির বণ্টন

| দেশ | কোড | কোম্পানি | ট্র্যাককৃত ফান্ডিং | শীর্ষস্থানীয় কোম্পানি |
| :--- | :---: | ---: | ---: | :--- |
| চীন | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| যুক্তরাষ্ট্র | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| দক্ষিণ কোরিয়া | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| জাপান | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| ফ্রান্স | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| জার্মানি | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| ভারত | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| যুক্তরাজ্য | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| ইতালি | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| সংযুক্ত আরব আমিরাত | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| তাইওয়ান | `TW` | 2 | - | Foxconn, Techman Robot |
| ইসরায়েল | `IL` | 1 | $917M | Mentee Robotics |
| সুইজারল্যান্ড | `CH` | 1 | $110M | ANYbotics |
| নরওয়ে | `NO` | 1 | $100M | 1X Technologies |
| কানাডা | `CA` | 1 | $58M | Sanctuary AI |
| স্পেন | `ES` | 1 | - | PAL Robotics |
| পোল্যান্ড | `PL` | 1 | - | Clone Robotics |
| রাশিয়া | `RU` | 1 | - | Sber Robotics Center |
| সৌদি আরব | `SA` | 1 | - | QSS AI & Robots |

---

## 2. চীন (`CN`, 28টি কোম্পানি)

| কোম্পানি | দেশ / শহর | ধরন / তালিকাভুক্তি | ফ্ল্যাগশিপ প্ল্যাটফর্ম | মূল প্রযুক্তি | ট্র্যাককৃত ফান্ডিং | ওয়েবসাইট |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Guangzhou | NYSE:XPEV | XPeng IRON | IRON হিউম্যানয়েডে স্থানান্তরিত EV স্বায়ত্তশাসিত ড্রাইভিং Turing AI চিপ ও ভিশন স্ট্যাক | $900M | [লিংক](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Beijing | startup | Galbot G1 | চাকাযুক্ত ভাঁজযোগ্য ডুয়াল-আর্ম হিউম্যানয়েড, এমবডিড গ্রাসপিং VLA (Peking Univ./BIGAI) | $746M | [লিংক](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Shenzhen | startup | TRON 1, CL-2, Oli | মাল্টি-মডাল পয়েন্ট/হুইল/সোল লোকোমোশন (TRON 1), পূর্ণ-আকারের Oli/CL-2 | $428M | [লিংক](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Beijing | startup | STAR1, L7, Q5 | উচ্চ-গতির বৈদ্যুতিক বাইপেড (STAR1), Humanoid-Gym RL, ডেক্সটারাস হ্যান্ড XHand | $340M | [লিংক](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Shanghai | startup | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | PowerFlow অ্যাকচুয়েটর, AimRT মিডলওয়্যার, AgiBot World ও GO-1 VLA | $283M | [লিংক](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Hangzhou | startup | R1, G1, H1 / H1-2 | সাশ্রয়ী QDD অ্যাকচুয়েটর, RL sim-to-real লোকোমোশন, CycloneDDS SDK2 | $236M | [লিংক](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Shenzhen | startup | SE01, PM01, SA01 | সোজা-হাঁটুর স্বাভাবিক চলন RL, সাশ্রয়ী PM01, পূর্ণ-আকারের SE01/T800 | $228M | [লিংক](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Shenzhen | startup | Kuavo (夸父) | HarmonyOS-সামঞ্জস্যপূর্ণ পূর্ণ-আকারের Kuavo হিউম্যানয়েড, কারখানা ও লজিস্টিকস পাইলট | $200M | [লিংক](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Shanghai | startup | GR-1, GR-2, GR-3 | FSA সমন্বিত অ্যাকচুয়েটর, পুনর্বাসন-উদ্ভূত ফোর্স কন্ট্রোল, GR-1/GR-2/GR-3 | $172M | [লিংক](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Beijing | startup | Booster T1, Booster K1 | RoboCup-প্রমাণিত টেকসই বাইপেড (T1/K1), ওপেন ডেভেলপার SDK | $150M | [লিংক](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Shenzhen | HKEX:9880 | Walker S1, Walker S2, Walker X | ইন্ডাস্ট্রিয়াল পূর্ণ-আকারের Walker S সিরিজ, স্বয়ংক্রিয় ব্যাটারি বদল, ফ্লিট সফটওয়্যার | $130M | [লিংক](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Shenzhen | startup | Astribot S1 | অতি-দ্রুত চটপটে আপার-বডি ক্যাবল/টেন্ডন অ্যাকচুয়েশন (Astribot S1) | $100M | [লিংক](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Shenzhen | HKEX:2432 | Dobot Atom | Atom পূর্ণ-আকারের হিউম্যানয়েডে বিস্তৃত কোবট সাপ্লাই চেইন ও নির্ভুল আর্ম | $97M | [লিংক](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Hangzhou | physical_ai | Moz1 | বিকৃতিযোগ্য ও কন্ট্যাক্ট-সমৃদ্ধ ম্যানিপুলেশনের জন্য এমবডিড ফাউন্ডেশন মডেল | $73M | [লিংক](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Beijing | startup | N2, Hobbs | উচ্চ-গতির ম্যারাথন দৌড়ের বাইপেড (N2), অভিব্যক্তিপূর্ণ বায়োনিক মুখমণ্ডল | $42M | [লিংক](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Beijing | physical_ai | R1, R1 Pro | এন্ড-টু-এন্ড এমবডিড AI মডেলের সাথে যুক্ত মোবাইল ডুয়াল-আর্ম R1 হার্ডওয়্যার | $40M | [লিংক](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Hangzhou | industrial_oem | Jueying X30, Lynx M20 | সব-আবহাওয়ার উপযোগী ইন্ডাস্ট্রিয়াল কোয়াড্রুপেড (X30/M20) ও হিউম্যানয়েডে বিস্তৃত লেগড কন্ট্রোল | $30M | [লিংক](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Suzhou | startup | MagicBot | Dreame-ইনকিউবেটেড বৈদ্যুতিক অ্যাকচুয়েটর ও MagicBot ইন্ডাস্ট্রিয়াল হিউম্যানয়েড | $21M | [লিংক](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Shenzhen | startup | TORA-ONE, DexH13 | Hall-effect 6D ট্যাকটাইল অ্যারে সেন্সর + DexH13 ডেক্সটারাস হ্যান্ড ও TORA হিউম্যানয়েড | $15M | [লিংক](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Beijing | national_center | Tiangong (天工), Tiangong Ultra | ওপেন-সোর্স Tiangong/TienKung বৈদ্যুতিক হিউম্যানয়েড, XR-1 VLA, RoboMIND বেঞ্চমার্ক | অপ্রকাশিত | [লিংক](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Hangzhou | startup | Apollo, Black Panther II | Zhejiang University থেকে উদ্ভূত অতি-উচ্চ-গতির লেগড ডায়নামিক্স | অপ্রকাশিত | [লিংক](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Shenzhen | industrial_oem | Pudu D7, Pudu D9 | D7/D9 হিউম্যানয়েডে বিস্তৃত বৈশ্বিক বাণিজ্যিক সার্ভিস ফ্লিট অভিজ্ঞতা | অপ্রকাশিত | [লিংক](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Beijing | HKEX:1810 | CyberOne, CyberDog 2 | স্মার্ট-হোম ও EV AI ইকোসিস্টেম, CyberOne হিউম্যানয়েড ও CyberDog কোয়াড্রুপেড | অপ্রকাশিত | [লিংক](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Shanghai | national_center | Qinglong (OpenLoong) | OpenAtom OpenLoong/Qinglong ওপেন-সোর্স CAD, ROS-মুক্ত C++ ফ্রেমওয়ার্ক, 5,000 m² প্রশিক্ষণ কেন্দ্র | অপ্রকাশিত | [লিংক](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Wuhu | automotive_oem | Mornine | অটোমোটিভ শোরুম ও কারখানার ডুয়াল-আর্ম হিউম্যানয়েড (Mornine) | অপ্রকাশিত | [লিংক](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Shanghai | startup | Xingzhe 2 | বায়োনিক টেন্ডন-চালিত হালকা বাইপেড (Xingzhe 2) | অপ্রকাশিত | [লিংক](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Guangzhou | automotive_oem | GoMate | পরিবর্তনশীল-চাকা/পা হাইব্রিড লোকোমোশন (GoMate) | অপ্রকাশিত | [লিংক](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Shanghai | startup | Forerunner K2 | প্ল্যানেটারি রোলার-স্ক্রু লিনিয়ার অ্যাকচুয়েটর, ভারী-পেলোড Forerunner K2 | অপ্রকাশিত | [লিংক](https://www.gotokepler.com/) |

---

## 3. যুক্তরাষ্ট্র (`US`, 19) ও কানাডা (`CA`, 1)

| কোম্পানি | দেশ / শহর | ধরন / তালিকাভুক্তি | ফ্ল্যাগশিপ প্ল্যাটফর্ম | মূল প্রযুক্তি | ট্র্যাককৃত ফান্ডিং | ওয়েবসাইট |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / San Francisco | physical_ai | π0 / π0.5 Fleet | π0 / π0.5 ভিশন-ল্যাঙ্গুয়েজ-অ্যাকশন ফ্লো-ম্যাচিং জেনারেলাইজড রোবট ফাউন্ডেশন মডেল | $2.50B | [লিংক](https://www.pi.website/) |
| **Skild AI** | US / Pittsburgh | physical_ai | Skild Brain S1 | বাইপেড, কোয়াড্রুপেড ও আর্ম জুড়ে সাধারণীকৃত সর্ব-দেহী রোবট মস্তিষ্ক (S1) | $2.20B | [লিংক](https://www.skild.ai/) |
| **Figure AI** | US / San Jose | startup | Figure 02, Figure 03 | Helix এন্ড-টু-এন্ড VLA + BotQ উচ্চ-ভলিউম হিউম্যানয়েড উৎপাদন লাইন | $1.75B | [লিংক](https://www.figure.ai/) |
| **Apptronik** | US / Austin | startup | Apollo | মডুলার বৈদ্যুতিক Apollo হিউম্যানয়েড + Google DeepMind Gemini Robotics | $935M | [লিংক](https://apptronik.com/) |
| **Boston Dynamics** | US / Waltham | industrial_oem | Electric Atlas, Spot, Stretch | 360° উচ্চ-টর্ক বৈদ্যুতিক জয়েন্ট (Electric Atlas), কয়েক দশকের ডায়নামিক WBC নেতৃত্ব | $880M | [লিংক](https://bostondynamics.com/) |
| **Agility Robotics** | US / Tangent | startup | Digit | বাণিজ্যিক RaaS ফ্লিট (Digit), RoboFab ব্যাপক উৎপাদন, Arc ক্লাউড ফ্লিট ম্যানেজার | $550M | [লিংক](https://agilityrobotics.com/) |
| **Dexterity** | US / Redwood City | industrial_oem | Mech | ট্রাক-আনলোডিংয়ের জন্য মাল্টি-আর্ম Physical AI সুপারহিউম্যানয়েড (Mech) | $145M | [লিংক](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Redwood City | startup | DYNA 2.1 | লন্ড্রি ও কারখানার জন্য উচ্চ-ROI বাণিজ্যিক ফিজিক্যাল এজেন্ট (DYNA 2.1) | $120M | [লিংক](https://www.dynarobotics.com/) |
| **GITAI** | US / Torrance | startup | S2, R1 | বিকিরণ-সহনশীল স্বায়ত্তশাসিত মহাকাশ হিউম্যানয়েড/ইঞ্চওয়ার্ম ম্যানিপুলেটর | $45M | [লিংক](https://gitai.tech/) |
| **Sunday Robotics** | US / Mountain View | startup | Memo | Skill Capture Gloves দিয়ে প্রশিক্ষিত ALOHA-ধারার গৃহস্থালি চাকাযুক্ত রোবট (Memo) | $35M | [লিংক](https://www.sunday.ai/) |
| **Persona AI** | US / Houston | startup | Persona Heavy Humanoid | শিপইয়ার্ড, ওয়েল্ডিং ও ইস্পাত কাজের জন্য নির্মিত টেকসই ভারী-শিল্প হিউম্যানয়েড | $27M | [লিংক](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / San Francisco | startup | Phantom MK1 | টেকসই টাইটানিয়াম-ফ্রেম ইন্ডাস্ট্রিয়াল ও দ্বৈত-ব্যবহারের হিউম্যানয়েড (Phantom MK1) | $11M | [লিংক](https://foundation.bot/) |
| **Reflex Robotics** | US / Brooklyn | startup | Reflex One | সাশ্রয়ী চাকাযুক্ত টর্সো ম্যানিপুলেটর + হিউম্যান-ইন-দ্য-লুপ টেলিপারেশন | $7M | [লিংক](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Palo Alto | startup | K-Bot | ওপেন-সোর্স $15k-এর নিচে ডেভেলপার হিউম্যানয়েড (K-Bot) ও sim-to-real টুলচেইন | $4M | [লিংক](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Santa Clara | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor, Isaac Sim/Lab, Cosmos ওয়ার্ল্ড মডেল, GR00T N1 ওপেন হিউম্যানয়েড VLA | অপ্রকাশিত | [লিংক](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Mountain View | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics, RT-2, Open X-Embodiment, MuJoCo ফিজিক্স ইঞ্জিন | অপ্রকাশিত | [লিংক](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Austin | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | কাস্টম FSD ভিশন-অনলি নিউরাল নেট, কাস্টম লিনিয়ার/রোটারি অ্যাকচুয়েটর, Optimus Gen 2/3 | অপ্রকাশিত | [লিংক](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Pensacola | startup | Alex | IHMC থেকে উদ্ভূত সাশ্রয়ী টেকসই দ্বিপদ গতিশীলতা | অপ্রকাশিত | [লিংক](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Austin | startup | Yogi | কম্প্যাক্ট ও সহজগম্য সামাজিক ও গৃহস্থালি হিউম্যানয়েড ডিজাইন | অপ্রকাশিত | [লিংক](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Vancouver | startup | Phoenix | Carbon কগনিটিভ AI + হাইড্রোলিক উচ্চ-দক্ষতার ট্যাকটাইল হাত (Phoenix) | $58M | [লিংক](https://www.sanctuary.ai/) |

---

## 4. দক্ষিণ কোরিয়া (`KR`, 10) ও জাপান (`JP`, 9)

| কোম্পানি | দেশ / শহর | ধরন / তালিকাভুক্তি | ফ্ল্যাগশিপ প্ল্যাটফর্ম | মূল প্রযুক্তি | ট্র্যাককৃত ফান্ডিং | ওয়েবসাইট |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Seoul | KRX:005380 | Electric Atlas (মোতায়েন) | Boston Dynamics-এর মূল প্রতিষ্ঠান, Robotics LAB, বৈশ্বিক Atlas কারখানা মোতায়েন CapEx | $2.10B | [লিংক](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Daejeon | KRX:277810 | RB-Y1, HUBO 2 | KAIST HUBO ধারা, নিজস্ব অ্যাকচুয়েটর, RB-Y1 মোবাইল ডুয়াল-আর্ম হিউম্যানয়েড | $182M | [লিংক](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Seoul | startup | Friday | উচ্চ-দক্ষতার হাতসহ স্বায়ত্তশাসিত উৎপাদন হিউম্যানয়েড (Friday) | $103M | [লিংক](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Yongin | startup | ALLEX | কম্প্লায়েন্ট হালকা অ্যাকচুয়েটর, পরিধানযোগ্য প্রযুক্তি ঐতিহ্য, ALLEX সর্বজনীন হিউম্যানয়েড | $10M | [লিংক](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ansan | startup | Alice 4, Alice M1 | Hanyang Univ. ERICA ধারা, জাহাজ নির্মাণ ও নির্মাণের জন্য ALICE সিরিজ | $4M | [লিংক](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Seoul | KRX:108490 | AI Worker, AI Sapiens | DYNAMIXEL স্মার্ট অ্যাকচুয়েটর, Physical AI ডুয়াল-আর্ম AI Worker | অপ্রকাশিত | [লিংক](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Seoul | KRX:066570 | CLOiD | গৃহস্থালি যন্ত্রপাতি ইকোসিস্টেম + CLOiD বায়োনিক হোম/সার্ভিস হিউম্যানয়েড | অপ্রকাশিত | [লিংক](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Seongnam | KRX:035420 | Ambidex | ARC ক্লাউড-ব্রেইন রোবটিক্স, ডিজিটাল টুইন, Ambidex কম্প্লায়েন্ট ম্যানিপুলেটর | অপ্রকাশিত | [লিংক](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Seoul | physical_ai | RLDX Dexterity Model | হার্ডওয়্যার-নিরপেক্ষ দক্ষতা ফাউন্ডেশন মডেল (RLDX) ও 4D+ কারখানা ডেটাসেট | অপ্রকাশিত | [লিংক](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Seoul | KRX:005930 | Samsung / Rainbow Future Fleet | Future Robotics Office, Rainbow Robotics-এর মূল প্রতিষ্ঠান, AI হোম ও ফ্যাব অটোমেশন | অপ্রকাশিত | [লিংক](https://research.samsung.com/) |
| **Telexistence** | JP / Tokyo | startup | TX SCARA, GHOST | সুপারশপ/কনভেনিয়েন্স স্টোরে ব্যাপক হারে মোতায়েনকৃত খুচরা AI স্টকিং রোবট (TX SCARA / GHOST) | $170M | [লিংক](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Tokyo | TYO:7267 | ASIMO, Honda Avatar Robot | অগ্রণী ZMP দ্বিপদ হাঁটার ঐতিহ্য (ASIMO) ও রিমোট অ্যাভাটার রোবট | অপ্রকাশিত | [লিংক](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Tokyo | industrial_oem | NEXTAGE, HRP-5P | ইলেকট্রনিক্স/ফার্মা কারখানায় মোতায়েনকৃত NEXTAGE ডুয়াল-আর্ম ইন্ডাস্ট্রিয়াল হিউম্যানয়েড | অপ্রকাশিত | [লিংক](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Tokyo | startup | Sciurus17, Foodly | কম্প্যাক্ট ROS-নেটিভ হিউম্যানয়েড (Sciurus17, Foodly) ও AI শিক্ষামূলক প্ল্যাটফর্ম | অপ্রকাশিত | [লিংক](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Tokyo | TYO:6758 | QRIO (ঐতিহাসিক), aibo | অ্যাকচুয়েটর, CMOS ইমেজ সেন্সর এবং ঐতিহাসিক QRIO/SDR-4X দ্বিপদ বিনোদন R&D | অপ্রকাশিত | [লিংক](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Tokyo | startup | Torobo, Torobo Arm | টর্ক-নিয়ন্ত্রিত গবেষণা ডুয়াল-আর্ম ও হিউম্যানয়েড প্ল্যাটফর্ম (Torobo) | অপ্রকাশিত | [লিংক](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Toyota | TYO:7203 | Punyo, T-HR3 | সফট-বাবল হোল-বডি ম্যানিপুলেশন (Punyo), Diffusion Policy, টেলিকপ T-HR3 | অপ্রকাশিত | [লিংক](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Kobe | TYO:7012 | Kaleido 8 / 9 | ভারী-শিল্প ও দুর্যোগ মোকাবিলার বাইপেড (Kaleido 8/9), শক্তিশালী পতন পুনরুদ্ধার | অপ্রকাশিত | [লিংক](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Kawasaki | startup | ugo | ক্লাউড-টেলিপারেটেড ভবন নিরাপত্তা ও সার্ভিস রোবট (ugo) | অপ্রকাশিত | [লিংক](https://mirarobotics.io/) |

---

## 5. ইউরোপ (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| কোম্পানি | দেশ / শহর | ধরন / তালিকাভুক্তি | ফ্ল্যাগশিপ প্ল্যাটফর্ম | মূল প্রযুক্তি | ট্র্যাককৃত ফান্ডিং | ওয়েবসাইট |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Metzingen | startup | 4NE-1, MiPA, MAiRA | কগনিটিভ ফোর্স-ফিডব্যাক রোবটিক্স, Neuraverse ক্লাউড, Porsche-স্টাইলের 4NE-1 | $1.52B | [লিংক](https://neura-robotics.com/) |
| **Agile Robots** | DE / Munich | industrial_oem | Diana 7, Agile ONE | DLR টর্ক-কন্ট্রোল ঐতিহ্য, Diana/Agile ONE ইন্ডাস্ট্রিয়াল AI সিস্টেম | $220M | [লিংক](https://www.agile-robots.com/) |
| **Devanthro** | DE / Munich | startup | Robody | টেন্ডন-চালিত কম্প্লায়েন্ট পেশী-কঙ্কালভিত্তিক টেলিপ্রেজেন্স হিউম্যানয়েড (Robody) | অপ্রকাশিত | [লিংক](https://www.devanthro.com/) |
| **1X Technologies** | NO / Moss | startup | NEO, EVE | নরম টেন্ডন-চালিত কম্প্লায়েন্ট অ্যাকচুয়েটর, ঘরোয়া-নিরাপদ NEO হিউম্যানয়েড, OpenAI-সমর্থিত | $100M | [লিংক](https://www.1x.tech/) |
| **Wandercraft** | FR / Paris | startup | Atalante X, Calvin 40 | ইন্ডাস্ট্রিয়াল হিউম্যানয়েডে সম্প্রসারিত স্ব-ভারসাম্যপূর্ণ ক্লিনিক্যাল এক্সোস্কেলেটন (Atalante) | $75M | [লিংক](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Paris | startup | Mirokaï, Miroki | হাসপাতালের জন্য স্টাইলাইজড রোলিং-গ্লোব সার্ভিস হিউম্যানয়েড (Mirokaï/Miroki) | $16M | [লিংক](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Paris | industrial_oem | NAO, Pepper | বৈশ্বিক শিক্ষা ও গবেষণায় বহুল ব্যবহৃত আইকনিক HRI প্ল্যাটফর্ম (NAO, Pepper) | অপ্রকাশিত | [লিংক](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Bordeaux | startup | Reachy 2 | Hugging Face LeRobot-এর সাথে সমন্বিত ওপেন-সোর্স অভিব্যক্তিপূর্ণ ডুয়াল-আর্ম Reachy 2 | অপ্রকাশিত | [লিংক](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / London | startup | HMND 01 | কারখানা ও লজিস্টিকসের জন্য মডুলার চাকাযুক্ত/দ্বিপদ ইন্ডাস্ট্রিয়াল HMND 01 প্ল্যাটফর্ম | $50M | [লিংক](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Falmouth | industrial_oem | Ameca, Mesmer | অতি-অভিব্যক্তিপূর্ণ মুখাবয়ব অ্যানিমেট্রনিক্স ও সামাজিক HRI অ্যান্ড্রয়েড (Ameca) | অপ্রকাশিত | [লিংক](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Besana in Brianza | startup | RoBee | EU কারখানা নিরাপত্তার জন্য নির্মিত CE-সার্টিফাইড কগনিটিভ ইন্ডাস্ট্রিয়াল হিউম্যানয়েড (RoBee) | $30M | [লিংক](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Genoa | startup | GENE.01 | ব্যাচ উৎপাদনে স্থানান্তরিত হওয়া IIT iCub/ergoCub ইন্ডাস্ট্রিয়াল স্পিনআউট GENE.01 | অপ্রকাশিত | [লিংক](https://www.iit.it/) |
| **PAL Robotics** | ES / Barcelona | industrial_oem | TALOS, Kangaroo, TIAGo | EU ফ্ল্যাগশিপ গবেষণা হিউম্যানয়েড (TALOS, Kangaroo, REEM-C, TIAGo) | অপ্রকাশিত | [লিংক](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Wroclaw | startup | Clone Alpha, Protoclone | হাইড্রোলিক/নিউম্যাটিক কৃত্রিম-পেশীভিত্তিক মাসকুলোস্কেলেটাল অ্যান্ড্রয়েড (Clone Alpha) | অপ্রকাশিত | [লিংক](https://clonerobotics.com/) |
| **ANYbotics** | CH / Zurich | industrial_oem | ANYmal, ANYmal X | ETH Zurich RSL স্পিনআউট, ATEX-সার্টিফাইড ইন্ডাস্ট্রিয়াল কোয়াড্রুপেড (ANYmal) | $110M | [লিংক](https://www.anybotics.com/) |

---

## 6. তাইওয়ান (`TW`), ভারত (`IN`), ইসরায়েল (`IL`), মধ্যপ্রাচ্য (`AE`, `SA`) ও রাশিয়া (`RU`)

| কোম্পানি | দেশ / শহর | ধরন / তালিকাভুক্তি | ফ্ল্যাগশিপ প্ল্যাটফর্ম | মূল প্রযুক্তি | ট্র্যাককৃত ফান্ডিং | ওয়েবসাইট |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / New Taipei | TWSE:2317 | Nurabot | বৈশ্বিক EMS উৎপাদন স্কেল, NVIDIA Isaac ডিজিটাল টুইন, Nurabot সহকারী | অপ্রকাশিত | [লিংক](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Taoyuan | TWSE:4585 | TM Humanoid | ডুয়াল-আর্ম TM Humanoid-এ সম্প্রসারিত Quanta-সমর্থিত ভিশন-সমন্বিত কোবট | অপ্রকাশিত | [লিংক](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Noida | industrial_oem | Elixis / হিউম্যানয়েড R&D | ইন্ডাস্ট্রিয়াল হিউম্যানয়েডে সম্প্রসারিত Reliance-সমর্থিত AMR/ASRS শীর্ষস্থানীয় প্রতিষ্ঠান | $132M | [লিংক](https://addverb.com/) |
| **Muks Robotics** | IN / Pune | startup | Spaceo M1 | ভারতীয় সর্বজনীন AI হিউম্যানয়েড প্রোটোটাইপ (Spaceo M1) | অপ্রকাশিত | [লিংক](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Hyderabad | startup | Svaya Bimanual / Quadruped | ফোর্স-নিয়ন্ত্রিত কোবট ও বাইম্যানুয়াল হিউম্যানয়েড/এক্সোস্কেলেটন সিস্টেম (DRDO অংশীদার) | অপ্রকাশিত | [লিংক](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Tel Aviv | startup | MenteeBot | Mobileye কর্তৃক অধিগৃহীত sim-to-real ভিশন-অনলি নিউরাল লার্নিং হিউম্যানয়েড | $917M | [লিংক](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Dubai | public_oem | M1.5 Patrol | স্বায়ত্তশাসিত স্থলযান ও Physical AI নিরাপত্তা টহল প্ল্যাটফর্ম (M1.5) | অপ্রকাশিত | [লিংক](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Abu Dhabi | national_center | TII Humanoid (ARRC) | ATRC স্বায়ত্তশাসিত রোবটিক্স কেন্দ্র + NVIDIA NVAITC Jetson Thor হিউম্যানয়েড ল্যাব | অপ্রকাশিত | [লিংক](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Riyadh | startup | Sara, Muhammad | দ্বিভাষিক আরবি/ইংরেজি অভিব্যক্তিপূর্ণ হিউম্যানয়েড (Sara ও Muhammad) | অপ্রকাশিত | [লিংক](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Moscow | public_oem | Green | কর্পোরেট AI ও এমবডিড রোবটিক্স ল্যাব (Green হিউম্যানয়েড প্রোটোটাইপ) | অপ্রকাশিত | [লিংক](https://www.sberbank.com/) |
