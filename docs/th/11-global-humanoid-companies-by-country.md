# 11. ทำเนียบบริษัทหุ่นยนต์ฮิวแมนนอยด์ทั่วโลกจำแนกตามประเทศ

> `as_of_date`: `2026-12-30`
> ชุดข้อมูลเชิงโครงสร้าง: [`data/companies.json`](../../data/companies.json) (**92 บริษัท · 19 ประเทศ**), [`data/robots.json`](../../data/robots.json) (152 แพลตฟอร์ม), [`data/investments.json`](../../data/investments.json) (101 รอบการลงทุนที่ติดตาม)

ทำเนียบนี้รวบรวมข้อมูล**บริษัทด้านหุ่นยนต์ฮิวแมนนอยด์และ Physical AI จำนวน 92 แห่งใน 19 ประเทศ** โดยเชื่อมโยงโดยตรงกับแพลตฟอร์มฮาร์ดแวร์ที่ติดตาม คลังซอร์สโค้ดโอเพนซอร์สที่ใช้งานจริง และรอบการระดมทุนที่เปิดเผยจาก `data/investments.json` สำหรับตัวเลขที่ไม่ได้เปิดเผยจะคงระบุเป็น `Undisclosed` แทนการประมาณการ

---

## 1. การกระจายตัวของบริษัททั่วโลกจำแนกตามประเทศ

| ประเทศ | รหัส | จำนวนบริษัท | เงินทุนที่ติดตาม | บริษัทชั้นนำ |
| :--- | :---: | ---: | ---: | :--- |
| จีน | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| สหรัฐอเมริกา | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| เกาหลีใต้ | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| ญี่ปุ่น | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| ฝรั่งเศส | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| เยอรมนี | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| อินเดีย | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| สหราชอาณาจักร | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| อิตาลี | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| สหรัฐอาหรับเอมิเรตส์ | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| ไต้หวัน | `TW` | 2 | - | Foxconn, Techman Robot |
| อิสราเอล | `IL` | 1 | $917M | Mentee Robotics |
| สวิตเซอร์แลนด์ | `CH` | 1 | $110M | ANYbotics |
| นอร์เวย์ | `NO` | 1 | $100M | 1X Technologies |
| แคนาดา | `CA` | 1 | $58M | Sanctuary AI |
| สเปน | `ES` | 1 | - | PAL Robotics |
| โปแลนด์ | `PL` | 1 | - | Clone Robotics |
| รัสเซีย | `RU` | 1 | - | Sber Robotics Center |
| ซาอุดีอาระเบีย | `SA` | 1 | - | QSS AI & Robots |

---

## 2. จีน (`CN`, 28 บริษัท)

| บริษัท | ประเทศ / เมือง | ประเภท / ตลาดหลักทรัพย์ | แพลตฟอร์มเรือธง | เทคโนโลยีหลัก | เงินทุนที่ติดตาม | เว็บไซต์ |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Guangzhou | NYSE:XPEV | XPeng IRON | ชิป AI Turing และสแตกวิชันสำหรับการขับขี่อัตโนมัติของ EV ที่ถ่ายทอดสู่หุ่นยนต์ฮิวแมนนอยด์ IRON | $900M | [ลิงก์](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Beijing | startup | Galbot G1 | หุ่นยนต์ฮิวแมนนอยด์แขนคู่พับได้แบบมีล้อ, โมเดล VLA สำหรับการหยิบจับเชิงกายภาพ (Peking Univ./BIGAI) | $746M | [ลิงก์](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Shenzhen | startup | TRON 1, CL-2, Oli | การเคลื่อนที่หลายรูปแบบทั้งขาจุด/ล้อ/ฝ่าเท้า (TRON 1), รุ่นขนาดเต็ม Oli/CL-2 | $428M | [ลิงก์](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Beijing | startup | STAR1, L7, Q5 | หุ่นยนต์สองขาไฟฟ้าความเร็วสูง (STAR1), Humanoid-Gym RL, มือกลคล่องแคล่ว XHand | $340M | [ลิงก์](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Shanghai | startup | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | แอคชูเอเตอร์ PowerFlow, มิดเดิลแวร์ AimRT, AgiBot World และ GO-1 VLA | $283M | [ลิงก์](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Hangzhou | startup | R1, G1, H1 / H1-2 | แอคชูเอเตอร์ QDD ต้นทุนต่ำ, การเคลื่อนที่แบบ RL sim-to-real, CycloneDDS SDK2 | $236M | [ลิงก์](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Shenzhen | startup | SE01, PM01, SA01 | RL ท่าเดินเข่าตรงอย่างเป็นธรรมชาติ, รุ่นประหยัด PM01, รุ่นขนาดเต็ม SE01/T800 | $228M | [ลิงก์](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Shenzhen | startup | Kuavo (夸父) | หุ่นยนต์ฮิวแมนนอยด์ขนาดเต็ม Kuavo ที่รองรับ HarmonyOS, โครงการนำร่องในโรงงานและโลจิสติกส์ | $200M | [ลิงก์](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Shanghai | startup | GR-1, GR-2, GR-3 | แอคชูเอเตอร์แบบรวม FSA, ระบบควบคุมแรงที่ต่อยอดจากงานกายภาพบำบัด, GR-1/GR-2/GR-3 | $172M | [ลิงก์](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Beijing | startup | Booster T1, Booster K1 | หุ่นยนต์สองขาทนทานสูงที่ผ่านการพิสูจน์จาก RoboCup (T1/K1), SDK แบบเปิดสำหรับนักพัฒนา | $150M | [ลิงก์](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Shenzhen | HKEX:9880 | Walker S1, Walker S2, Walker X | หุ่นยนต์อุตสาหกรรมขนาดเต็มตระกูล Walker S, การเปลี่ยนแบตเตอรี่อัตโนมัติ, ซอฟต์แวร์จัดการฝูงหุ่นยนต์ | $130M | [ลิงก์](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Shenzhen | startup | Astribot S1 | ระบบขับเคลื่อนช่วงบนแบบสายเคเบิล/เส้นเอ็นที่คล่องตัวและความเร็วสูงเป็นพิเศษ (Astribot S1) | $100M | [ลิงก์](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Shenzhen | HKEX:2432 | Dobot Atom | ห่วงโซ่อุปทานโคบอทและแขนกลความแม่นยำสูงที่ต่อยอดสู่หุ่นยนต์ฮิวแมนนอยด์ขนาดเต็ม Atom | $97M | [ลิงก์](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Hangzhou | physical_ai | Moz1 | โมเดลพื้นฐานเชิงกายภาพสำหรับการจัดการวัตถุที่เสียรูปได้และงานที่ต้องสัมผัสซับซ้อน | $73M | [ลิงก์](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Beijing | startup | N2, Hobbs | หุ่นยนต์สองขาวิ่งมาราธอนความเร็วสูง (N2), ใบหน้าไบโอนิกที่แสดงอารมณ์ได้ | $42M | [ลิงก์](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Beijing | physical_ai | R1, R1 Pro | ฮาร์ดแวร์แขนคู่เคลื่อนที่ R1 ที่ทำงานร่วมกับโมเดล Embodied AI แบบ end-to-end | $40M | [ลิงก์](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Hangzhou | industrial_oem | Jueying X30, Lynx M20 | หุ่นยนต์สี่ขาอุตสาหกรรมทนทานทุกสภาพอากาศ (X30/M20) และการควบคุมหุ่นยนต์มีขาที่ขยายสู่ฮิวแมนนอยด์ | $30M | [ลิงก์](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Suzhou | startup | MagicBot | แอคชูเอเตอร์ไฟฟ้าที่บ่มเพาะจาก Dreame และหุ่นยนต์ฮิวแมนนอยด์อุตสาหกรรม MagicBot | $21M | [ลิงก์](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Shenzhen | startup | TORA-ONE, DexH13 | เซนเซอร์สัมผัสอาร์เรย์ 6D แบบ Hall-effect พร้อมมือกล DexH13 และหุ่นยนต์ฮิวแมนนอยด์ TORA | $15M | [ลิงก์](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Beijing | national_center | Tiangong (天工), Tiangong Ultra | หุ่นยนต์ฮิวแมนนอยด์ไฟฟ้าโอเพนซอร์ส Tiangong/TienKung, โมเดล XR-1 VLA, เกณฑ์มาตรฐาน RoboMIND | Undisclosed | [ลิงก์](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Hangzhou | startup | Apollo, Black Panther II | พลวัตหุ่นยนต์มีขาความเร็วสูงพิเศษที่แยกตัวออกจาก Zhejiang University | Undisclosed | [ลิงก์](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Shenzhen | industrial_oem | Pudu D7, Pudu D9 | ประสบการณ์ฝูงหุ่นยนต์บริการเชิงพาณิชย์ระดับโลกที่ต่อยอดสู่ฮิวแมนนอยด์ D7/D9 | Undisclosed | [ลิงก์](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Beijing | HKEX:1810 | CyberOne, CyberDog 2 | ระบบนิเวศ AI สมาร์ตโฮมและ EV, หุ่นยนต์ฮิวแมนนอยด์ CyberOne และหุ่นยนต์สี่ขา CyberDog | Undisclosed | [ลิงก์](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Shanghai | national_center | Qinglong (OpenLoong) | CAD โอเพนซอร์ส OpenAtom OpenLoong/Qinglong, เฟรมเวิร์ก C++ แบบไม่พึ่งพา ROS, ศูนย์ฝึกขนาด 5,000 m² | Undisclosed | [ลิงก์](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Wuhu | automotive_oem | Mornine | หุ่นยนต์ฮิวแมนนอยด์แขนคู่สำหรับโชว์รูมรถยนต์และโรงงาน (Mornine) | Undisclosed | [ลิงก์](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Shanghai | startup | Xingzhe 2 | หุ่นยนต์สองขาน้ำหนักเบาขับเคลื่อนด้วยเส้นเอ็นไบโอนิก (Xingzhe 2) | Undisclosed | [ลิงก์](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Guangzhou | automotive_oem | GoMate | การเคลื่อนที่แบบไฮบริดปรับเปลี่ยนล้อและขาได้ (GoMate) | Undisclosed | [ลิงก์](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Shanghai | startup | Forerunner K2 | แอคชูเอเตอร์เชิงเส้นแบบ Planetary roller-screw, หุ่นยนต์รับน้ำหนักสูง Forerunner K2 | Undisclosed | [ลิงก์](https://www.gotokepler.com/) |

---

## 3. สหรัฐอเมริกา (`US`, 19) และแคนาดา (`CA`, 1)

| บริษัท | ประเทศ / เมือง | ประเภท / ตลาดหลักทรัพย์ | แพลตฟอร์มเรือธง | เทคโนโลยีหลัก | เงินทุนที่ติดตาม | เว็บไซต์ |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / San Francisco | physical_ai | π0 / π0.5 Fleet | โมเดลพื้นฐานหุ่นยนต์เอนกประสงค์แบบ Vision-Language-Action flow-matching รุ่น π0 / π0.5 | $2.50B | [ลิงก์](https://www.pi.website/) |
| **Skild AI** | US / Pittsburgh | physical_ai | Skild Brain S1 | สมองหุ่นยนต์ครอบคลุมทุกรูปร่าง (S1) ที่ใช้งานได้ทั่วไปทั้งหุ่นยนต์สองขา สี่ขา และแขนกล | $2.20B | [ลิงก์](https://www.skild.ai/) |
| **Figure AI** | US / San Jose | startup | Figure 02, Figure 03 | โมเดล VLA แบบ end-to-end รุ่น Helix พร้อมสายการผลิตหุ่นยนต์ฮิวแมนนอยด์ปริมาณมาก BotQ | $1.75B | [ลิงก์](https://www.figure.ai/) |
| **Apptronik** | US / Austin | startup | Apollo | หุ่นยนต์ฮิวแมนนอยด์ไฟฟ้าแบบโมดูลาร์ Apollo พร้อมระบบ Google DeepMind Gemini Robotics | $935M | [ลิงก์](https://apptronik.com/) |
| **Boston Dynamics** | US / Waltham | industrial_oem | Electric Atlas, Spot, Stretch | ข้อต่อไฟฟ้าแรงบิดสูง 360° (Electric Atlas), ผู้นำด้านการควบคุม WBC เชิงพลวัตมานานหลายทศวรรษ | $880M | [ลิงก์](https://bostondynamics.com/) |
| **Agility Robotics** | US / Tangent | startup | Digit | ฝูงหุ่นยนต์ RaaS เชิงพาณิชย์ (Digit), โรงงานผลิตจำนวนมาก RoboFab, ระบบจัดการฝูงบนคลาวด์ Arc | $550M | [ลิงก์](https://agilityrobotics.com/) |
| **Dexterity** | US / Redwood City | industrial_oem | Mech | ซูเปอร์ฮิวแมนนอยด์ Physical AI หลายแขนสำหรับขนถ่ายสินค้าจากรถบรรทุก (Mech) | $145M | [ลิงก์](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Redwood City | startup | DYNA 2.1 | เอเจนต์กายภาพเชิงพาณิชย์ผลตอบแทนสูง (DYNA 2.1) สำหรับงานซักรีดและโรงงาน | $120M | [ลิงก์](https://www.dynarobotics.com/) |
| **GITAI** | US / Torrance | startup | S2, R1 | หุ่นยนต์ฮิวแมนนอยด์อวกาศและแขนกลแบบหนอนคืบอัตโนมัติที่ทนทานต่อรังสี | $45M | [ลิงก์](https://gitai.tech/) |
| **Sunday Robotics** | US / Mountain View | startup | Memo | หุ่นยนต์มีล้อสำหรับใช้งานในบ้านตระกูล ALOHA (Memo) ที่เทรนด้วย Skill Capture Gloves | $35M | [ลิงก์](https://www.sunday.ai/) |
| **Persona AI** | US / Houston | startup | Persona Heavy Humanoid | หุ่นยนต์ฮิวแมนนอยด์อุตสาหกรรมหนักที่ทนทาน สร้างมาเพื่ออู่ต่อเรือ งานเชื่อม และงานเหล็ก | $27M | [ลิงก์](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / San Francisco | startup | Phantom MK1 | หุ่นยนต์ฮิวแมนนอยด์โครงไทเทเนียมทนทานสูงสำหรับงานอุตสาหกรรมและการใช้งานสองวัตถุประสงค์ (Phantom MK1) | $11M | [ลิงก์](https://foundation.bot/) |
| **Reflex Robotics** | US / Brooklyn | startup | Reflex One | หุ่นยนต์ลำตัวมีล้อพร้อมแขนกลต้นทุนต่ำ ร่วมกับการควบคุมทางไกลแบบมีมนุษย์ร่วมกำกับ | $7M | [ลิงก์](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Palo Alto | startup | K-Bot | หุ่นยนต์ฮิวแมนนอยด์โอเพนซอร์สสำหรับนักพัฒนาในราคาต่ำกว่า $15k (K-Bot) และชุดเครื่องมือ sim-to-real | $4M | [ลิงก์](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Santa Clara | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor, Isaac Sim/Lab, โมเดลโลก Cosmos, โมเดล VLA แบบเปิดสำหรับฮิวแมนนอยด์ GR00T N1 | Undisclosed | [ลิงก์](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Mountain View | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics, RT-2, Open X-Embodiment, เอ็นจินฟิสิกส์ MuJoCo | Undisclosed | [ลิงก์](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Austin | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | โครงข่ายประสาทเทียมวิชันล้วน FSD ที่ออกแบบเอง, แอคชูเอเตอร์เชิงเส้น/หมุนที่พัฒนาเอง, Optimus Gen 2/3 | Undisclosed | [ลิงก์](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Pensacola | startup | Alex | ระบบเคลื่อนที่สองขาที่ทนทานและต้นทุนต่ำซึ่งแยกตัวออกจาก IHMC | Undisclosed | [ลิงก์](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Austin | startup | Yogi | การออกแบบหุ่นยนต์ฮิวแมนนอยด์ขนาดกะทัดรัดที่เป็นมิตรสำหรับงานสังคมและในบ้าน | Undisclosed | [ลิงก์](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Vancouver | startup | Phoenix | AI เชิงปริชาน Carbon พร้อมมือกลไฮดรอลิกความคล่องแคล่วสูงที่มีเซนเซอร์สัมผัส (Phoenix) | $58M | [ลิงก์](https://www.sanctuary.ai/) |

---

## 4. เกาหลีใต้ (`KR`, 10) และญี่ปุ่น (`JP`, 9)

| บริษัท | ประเทศ / เมือง | ประเภท / ตลาดหลักทรัพย์ | แพลตฟอร์มเรือธง | เทคโนโลยีหลัก | เงินทุนที่ติดตาม | เว็บไซต์ |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Seoul | KRX:005380 | Electric Atlas (Deployment) | บริษัทแม่ของ Boston Dynamics, Robotics LAB, การลงทุน CapEx เพื่อนำ Atlas ไปใช้งานในโรงงานทั่วโลก | $2.10B | [ลิงก์](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Daejeon | KRX:277810 | RB-Y1, HUBO 2 | สายตระกูล KAIST HUBO, แอคชูเอเตอร์ที่พัฒนาขึ้นเอง, หุ่นยนต์ฮิวแมนนอยด์แขนคู่เคลื่อนที่ RB-Y1 | $182M | [ลิงก์](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Seoul | startup | Friday | หุ่นยนต์ฮิวแมนนอยด์สำหรับงานผลิตอัตโนมัติ (Friday) พร้อมมือกลความคล่องแคล่วสูง | $103M | [ลิงก์](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Yongin | startup | ALLEX | แอคชูเอเตอร์น้ำหนักเบาแบบยืดหยุ่นรับแรงได้, รากฐานจากหุ่นยนต์สวมใส่, ฮิวแมนนอยด์เอนกประสงค์ ALLEX | $10M | [ลิงก์](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ansan | startup | Alice 4, Alice M1 | สายพัฒนาจาก Hanyang Univ. ERICA, ตระกูล ALICE สำหรับงานต่อเรือและก่อสร้าง | $4M | [ลิงก์](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Seoul | KRX:108490 | AI Worker, AI Sapiens | สมาร์ทแอคชูเอเตอร์ DYNAMIXEL, หุ่นยนต์แขนคู่ Physical AI รุ่น AI Worker | Undisclosed | [ลิงก์](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Seoul | KRX:066570 | CLOiD | ระบบนิเวศเครื่องใช้ไฟฟ้าภายในบ้าน พร้อมหุ่นยนต์ฮิวแมนนอยด์ไบโอนิกสำหรับบ้านและบริการ CLOiD | Undisclosed | [ลิงก์](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Seongnam | KRX:035420 | Ambidex | หุ่นยนต์สมองคลาวด์ ARC, ดิจิทัลทวิน, แขนกลแบบยืดหยุ่นรับแรง Ambidex | Undisclosed | [ลิงก์](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Seoul | physical_ai | RLDX Dexterity Model | โมเดลพื้นฐานความคล่องแคล่วที่ไม่ขึ้นกับฮาร์ดแวร์ (RLDX) และชุดข้อมูลโรงงาน 4D+ | Undisclosed | [ลิงก์](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Seoul | KRX:005930 | Samsung / Rainbow Future Fleet | สำนักงาน Future Robotics Office, บริษัทแม่ของ Rainbow Robotics, ระบบอัตโนมัติ AI ในบ้านและโรงงานเซมิคอนดักเตอร์ | Undisclosed | [ลิงก์](https://research.samsung.com/) |
| **Telexistence** | JP / Tokyo | startup | TX SCARA, GHOST | หุ่นยนต์ AI เติมสินค้าค้าปลีก (TX SCARA / GHOST) ที่ใช้งานจริงในระดับวงกว้างตามร้านสะดวกซื้อ | $170M | [ลิงก์](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Tokyo | TYO:7267 | ASIMO, Honda Avatar Robot | ผู้บุกเบิกเทคโนโลยีการเดินสองขา ZMP (ASIMO) และหุ่นยนต์อวตารควบคุมระยะไกล | Undisclosed | [ลิงก์](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Tokyo | industrial_oem | NEXTAGE, HRP-5P | หุ่นยนต์ฮิวแมนนอยด์อุตสาหกรรมแขนคู่ NEXTAGE ที่ใช้งานจริงในโรงงานอิเล็กทรอนิกส์และเวชภัณฑ์ | Undisclosed | [ลิงก์](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Tokyo | startup | Sciurus17, Foodly | หุ่นยนต์ฮิวแมนนอยด์ขนาดกะทัดรัดรองรับ ROS โดยกำเนิด (Sciurus17, Foodly) และแพลตฟอร์ม AI เพื่อการศึกษา | Undisclosed | [ลิงก์](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Tokyo | TYO:6758 | QRIO (Historical), aibo | แอคชูเอเตอร์ เซนเซอร์รับภาพ CMOS และงานวิจัยพัฒนาหุ่นยนต์บันเทิงสองขาในประวัติศาสตร์ QRIO/SDR-4X | Undisclosed | [ลิงก์](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Tokyo | startup | Torobo, Torobo Arm | แพลตฟอร์มแขนคู่และหุ่นยนต์ฮิวแมนนอยด์ควบคุมแรงบิดเพื่อการวิจัย (Torobo) | Undisclosed | [ลิงก์](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Toyota | TYO:7203 | Punyo, T-HR3 | การหยิบจับทั้งตัวด้วยถุงลมอ่อนนุ่ม (Punyo), Diffusion Policy, หุ่นยนต์ควบคุมระยะไกล T-HR3 | Undisclosed | [ลิงก์](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Kobe | TYO:7012 | Kaleido 8 / 9 | หุ่นยนต์สองขางานหนักสำหรับภัยพิบัติและอุตสาหกรรม (Kaleido 8/9), ระบบฟื้นตัวจากการล้มที่ทนทาน | Undisclosed | [ลิงก์](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Kawasaki | startup | ugo | หุ่นยนต์รักษาความปลอดภัยและบริการในอาคารที่ควบคุมระยะไกลผ่านคลาวด์ (ugo) | Undisclosed | [ลิงก์](https://mirarobotics.io/) |

---

## 5. ยุโรป (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| บริษัท | ประเทศ / เมือง | ประเภท / ตลาดหลักทรัพย์ | แพลตฟอร์มเรือธง | เทคโนโลยีหลัก | เงินทุนที่ติดตาม | เว็บไซต์ |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Metzingen | startup | 4NE-1, MiPA, MAiRA | หุ่นยนต์เชิงปริชานพร้อมการป้อนกลับแรง, คลาวด์ Neuraverse, รุ่น 4NE-1 ที่ออกแบบสไตล์ Porsche | $1.52B | [ลิงก์](https://neura-robotics.com/) |
| **Agile Robots** | DE / Munich | industrial_oem | Diana 7, Agile ONE | รากฐานเทคโนโลยีควบคุมแรงบิดจาก DLR, ระบบ AI อุตสาหกรรม Diana/Agile ONE | $220M | [ลิงก์](https://www.agile-robots.com/) |
| **Devanthro** | DE / Munich | startup | Robody | หุ่นยนต์ฮิวแมนนอยด์สื่อสารทางไกลโครงสร้างกล้ามเนื้อและกระดูกขับเคลื่อนด้วยเส้นเอ็นแบบยืดหยุ่น (Robody) | Undisclosed | [ลิงก์](https://www.devanthro.com/) |
| **1X Technologies** | NO / Moss | startup | NEO, EVE | แอคชูเอเตอร์ขับเคลื่อนด้วยเส้นเอ็นแบบนุ่มยืดหยุ่น, หุ่นยนต์ฮิวแมนนอยด์ปลอดภัยสำหรับบ้าน NEO, ได้รับการสนับสนุนจาก OpenAI | $100M | [ลิงก์](https://www.1x.tech/) |
| **Wandercraft** | FR / Paris | startup | Atalante X, Calvin 40 | โครงกระดูกภายนอกทางการแพทย์ทรงตัวได้เอง (Atalante) ที่ขยายสู่หุ่นยนต์ฮิวแมนนอยด์อุตสาหกรรม | $75M | [ลิงก์](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Paris | startup | Mirokaï, Miroki | หุ่นยนต์ฮิวแมนนอยด์บริการฐานลูกกลิ้งทรงกลมดีไซน์เฉพาะตัว (Mirokaï/Miroki) สำหรับโรงพยาบาล | $16M | [ลิงก์](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Paris | industrial_oem | NAO, Pepper | แพลตฟอร์ม HRI อันเป็นเอกลักษณ์ (NAO, Pepper) ที่ใช้กันอย่างแพร่หลายในการศึกษาและการวิจัยทั่วโลก | Undisclosed | [ลิงก์](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Bordeaux | startup | Reachy 2 | หุ่นยนต์แขนคู่แสดงอารมณ์ได้แบบโอเพนซอร์ส Reachy 2 ที่ผสานรวมกับ Hugging Face LeRobot | Undisclosed | [ลิงก์](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / London | startup | HMND 01 | แพลตฟอร์มอุตสาหกรรมแบบโมดูลาร์มีล้อ/สองขา HMND 01 สำหรับโรงงานและโลจิสติกส์ | $50M | [ลิงก์](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Falmouth | industrial_oem | Ameca, Mesmer | แอนิเมทรอนิกส์ใบหน้าแสดงอารมณ์สมจริงสูงและแอนดรอยด์ปฏิสัมพันธ์ทางสังคม HRI (Ameca) | Undisclosed | [ลิงก์](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Besana in Brianza | startup | RoBee | หุ่นยนต์ฮิวแมนนอยด์อุตสาหกรรมเชิงปริชานที่ได้มาตรฐาน CE (RoBee) สร้างขึ้นเพื่อความปลอดภัยในโรงงานสหภาพยุโรป | $30M | [ลิงก์](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Genoa | startup | GENE.01 | บริษัทแยกตัวเชิงอุตสาหกรรมจาก IIT iCub/ergoCub ที่กำลังนำ GENE.01 เข้าสู่การผลิตเป็นชุด | Undisclosed | [ลิงก์](https://www.iit.it/) |
| **PAL Robotics** | ES / Barcelona | industrial_oem | TALOS, Kangaroo, TIAGo | หุ่นยนต์ฮิวแมนนอยด์วิจัยเรือธงของสหภาพยุโรป (TALOS, Kangaroo, REEM-C, TIAGo) | Undisclosed | [ลิงก์](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Wroclaw | startup | Clone Alpha, Protoclone | แอนดรอยด์โครงสร้างกล้ามเนื้อและกระดูกที่ใช้กล้ามเนื้อเทียมระบบไฮดรอลิก/นิวแมติก (Clone Alpha) | Undisclosed | [ลิงก์](https://clonerobotics.com/) |
| **ANYbotics** | CH / Zurich | industrial_oem | ANYmal, ANYmal X | บริษัทแยกตัวจาก ETH Zurich RSL, หุ่นยนต์สี่ขาอุตสาหกรรมที่ได้มาตรฐาน ATEX (ANYmal) | $110M | [ลิงก์](https://www.anybotics.com/) |

---

## 6. ไต้หวัน (`TW`), อินเดีย (`IN`), อิสราเอล (`IL`), ตะวันออกกลาง (`AE`, `SA`) และรัสเซีย (`RU`)

| บริษัท | ประเทศ / เมือง | ประเภท / ตลาดหลักทรัพย์ | แพลตฟอร์มเรือธง | เทคโนโลยีหลัก | เงินทุนที่ติดตาม | เว็บไซต์ |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / New Taipei | TWSE:2317 | Nurabot | กำลังการผลิต EMS ระดับโลก, ดิจิทัลทวิน NVIDIA Isaac, หุ่นยนต์ผู้ช่วย Nurabot | Undisclosed | [ลิงก์](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Taoyuan | TWSE:4585 | TM Humanoid | โคบอทผสานระบบวิชันที่ได้รับการสนับสนุนจาก Quanta ขยายสู่หุ่นยนต์แขนคู่ TM Humanoid | Undisclosed | [ลิงก์](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Noida | industrial_oem | Elixis / Humanoid R&D | ผู้นำด้าน AMR/ASRS ที่ได้รับการสนับสนุนจาก Reliance ขยายสู่หุ่นยนต์ฮิวแมนนอยด์อุตสาหกรรม | $132M | [ลิงก์](https://addverb.com/) |
| **Muks Robotics** | IN / Pune | startup | Spaceo M1 | ต้นแบบหุ่นยนต์ฮิวแมนนอยด์ AI เอนกประสงค์ของอินเดีย (Spaceo M1) | Undisclosed | [ลิงก์](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Hyderabad | startup | Svaya Bimanual / Quadruped | โคบอทควบคุมแรงและระบบฮิวแมนนอยด์สองแขน/โครงกระดูกภายนอก (พันธมิตร DRDO) | Undisclosed | [ลิงก์](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Tel Aviv | startup | MenteeBot | หุ่นยนต์ฮิวแมนนอยด์เรียนรู้ด้วยโครงข่ายประสาทเทียมผ่านวิชันล้วนแบบ sim-to-real ที่ถูก Mobileye เข้าซื้อกิจการ | $917M | [ลิงก์](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Dubai | public_oem | M1.5 Patrol | ยานยนต์ภาคพื้นดินอัตโนมัติและแพลตฟอร์มลาดตระเวนรักษาความปลอดภัย Physical AI (M1.5) | Undisclosed | [ลิงก์](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Abu Dhabi | national_center | TII Humanoid (ARRC) | ศูนย์วิจัยหุ่นยนต์อัตโนมัติ ATRC พร้อมห้องปฏิบัติการฮิวแมนนอยด์ NVIDIA NVAITC Jetson Thor | Undisclosed | [ลิงก์](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Riyadh | startup | Sara, Muhammad | หุ่นยนต์ฮิวแมนนอยด์แสดงอารมณ์ได้สองภาษาอารบิก/อังกฤษ (Sara และ Muhammad) | Undisclosed | [ลิงก์](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Moscow | public_oem | Green | ห้องปฏิบัติการ AI องค์กรและหุ่นยนต์เชิงกายภาพ (ต้นแบบฮิวแมนนอยด์ Green) | Undisclosed | [ลิงก์](https://www.sberbank.com/) |
