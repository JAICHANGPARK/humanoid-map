# 11. Danh bạ các công ty robot hình người toàn cầu theo quốc gia

> `as_of_date`: `2026-12-30`
> Bộ dữ liệu có cấu trúc: [`data/companies.json`](../../data/companies.json) (**92 công ty · 19 quốc gia**), [`data/robots.json`](../../data/robots.json) (152 nền tảng), [`data/investments.json`](../../data/investments.json) (101 vòng gọi vốn được theo dõi)

Danh bạ này tổng hợp hồ sơ của **92 công ty robot hình người và Physical AI tại 19 quốc gia**, được liên kết chéo trực tiếp với các nền tảng phần cứng đang theo dõi, kho mã nguồn mở đang hoạt động và các vòng gọi vốn đã công bố từ `data/investments.json`. Các số liệu chưa công bố được giữ nguyên là `Undisclosed` thay vì ước tính.

---

## 1. Phân bố công ty toàn cầu theo quốc gia

| Quốc gia | Mã | Số công ty | Nguồn vốn theo dõi | Các công ty tiêu biểu |
| :--- | :---: | ---: | ---: | :--- |
| Trung Quốc | `CN` | 28 | $4.23B | XPeng Robotics, Galbot, LimX Dynamics, RobotEra |
| Hoa Kỳ | `US` | 19 | $9.20B | Physical Intelligence, Skild AI, Figure AI, Apptronik |
| Hàn Quốc | `KR` | 10 | $2.40B | Hyundai Motor Group, Rainbow Robotics, Holiday Robotics, WIRobotics |
| Nhật Bản | `JP` | 9 | $170M | Telexistence, Honda Motor Co., Kawada Robotics, RT Corporation |
| Pháp | `FR` | 4 | $91M | Wandercraft, Enchanted Tools, Aldebaran / SoftBank Robotics, Pollen Robotics |
| Đức | `DE` | 3 | $1.74B | NEURA Robotics, Agile Robots, Devanthro |
| Ấn Độ | `IN` | 3 | $132M | Addverb Technologies, Muks Robotics, Svaya Robotics |
| Vương quốc Anh | `GB` | 2 | $50M | Humanoid, Engineered Arts |
| Ý | `IT` | 2 | $30M | Oversonic Robotics, Generative Bionics |
| Các Tiểu vương quốc Ả Rập Thống nhất | `AE` | 2 | - | Micropolis AI Robotics, Technology Innovation Institute |
| Đài Loan | `TW` | 2 | - | Foxconn, Techman Robot |
| Israel | `IL` | 1 | $917M | Mentee Robotics |
| Thụy Sĩ | `CH` | 1 | $110M | ANYbotics |
| Na Uy | `NO` | 1 | $100M | 1X Technologies |
| Canada | `CA` | 1 | $58M | Sanctuary AI |
| Tây Ban Nha | `ES` | 1 | - | PAL Robotics |
| Ba Lan | `PL` | 1 | - | Clone Robotics |
| Nga | `RU` | 1 | - | Sber Robotics Center |
| Ả Rập Xê Út | `SA` | 1 | - | QSS AI & Robots |

---

## 2. Trung Quốc (`CN`, 28 công ty)

| Công ty | Quốc gia / Thành phố | Loại hình / Niêm yết | Nền tảng chủ lực | Công nghệ cốt lõi | Nguồn vốn theo dõi | Trang web |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **XPeng Robotics** (小鹏机器人) | CN / Guangzhou | NYSE:XPEV | XPeng IRON | Chip AI Turing và ngăn xếp thị giác tự lái xe điện chuyển giao sang robot hình người IRON | $900M | [Liên kết](https://www.xpeng.com/) |
| **Galbot (Galaxy General Robot)** (银河通用机器人) | CN / Beijing | startup | Galbot G1 | Robot hình người hai tay gập gọn có bánh xe, VLA nắm bắt hiện thân (Peking Univ./BIGAI) | $746M | [Liên kết](https://www.galbot.com/) |
| **LimX Dynamics** (逐际动力) | CN / Shenzhen | startup | TRON 1, CL-2, Oli | Vận động đa phương thức chân điểm/bánh xe/bàn chân (TRON 1), Oli/CL-2 kích thước đầy đủ | $428M | [Liên kết](https://www.limxdynamics.com/) |
| **RobotEra (Xingdong Era)** (星动纪元) | CN / Beijing | startup | STAR1, L7, Q5 | Robot hai chân chạy điện tốc độ cao (STAR1), Humanoid-Gym RL, bàn tay khéo léo XHand | $340M | [Liên kết](https://www.robotera.com/) |
| **AgiBot (Zhiyuan Robotics)** (智元机器人) | CN / Shanghai | startup | AgiBot A2 / G1, Lingxi X1, Lingxi X2 | Bộ truyền động PowerFlow, middleware AimRT, AgiBot World & GO-1 VLA | $283M | [Liên kết](https://www.agibot.com/) |
| **Unitree Robotics** (宇树科技) | CN / Hangzhou | startup | R1, G1, H1 / H1-2 | Bộ truyền động QDD chi phí thấp, vận động RL sim-to-real, CycloneDDS SDK2 | $236M | [Liên kết](https://www.unitree.com/) |
| **EngineAI** (众擎机器人) | CN / Shenzhen | startup | SE01, PM01, SA01 | Dáng đi tự nhiên thẳng gối bằng RL, PM01 chi phí thấp, SE01/T800 kích thước đầy đủ | $228M | [Liên kết](https://www.engineai.com.cn/) |
| **Leju Robotics** (乐聚机器人) | CN / Shenzhen | startup | Kuavo (夸父) | Robot hình người kích thước đầy đủ Kuavo tương thích HarmonyOS, thử nghiệm tại nhà máy & logistics | $200M | [Liên kết](https://www.lejurobot.com/) |
| **Fourier Intelligence** (傅利叶智能) | CN / Shanghai | startup | GR-1, GR-2, GR-3 | Bộ truyền động tích hợp FSA, điều khiển lực kế thừa từ phục hồi chức năng, GR-1/GR-2/GR-3 | $172M | [Liên kết](https://www.fftai.com/) |
| **Booster Robotics** (加速进化) | CN / Beijing | startup | Booster T1, Booster K1 | Robot hai chân bền bỉ đã chứng thực tại RoboCup (T1/K1), SDK mở cho nhà phát triển | $150M | [Liên kết](https://www.boosterobotics.com/) |
| **UBTECH Robotics** (优必选) | CN / Shenzhen | HKEX:9880 | Walker S1, Walker S2, Walker X | Dòng Walker S công nghiệp kích thước đầy đủ, tự động thay pin, phần mềm quản lý đội robot | $130M | [Liên kết](https://www.ubtrobot.com/) |
| **Stardust Intelligence (Astribot)** (星尘智能) | CN / Shenzhen | startup | Astribot S1 | Truyền động cáp/gân phần thân trên siêu nhanh và linh hoạt (Astribot S1) | $100M | [Liên kết](https://www.astribot.com/) |
| **Dobot Robotics** (越疆科技) | CN / Shenzhen | HKEX:2432 | Dobot Atom | Chuỗi cung ứng cobot & cánh tay chính xác mở rộng sang robot hình người kích thước đầy đủ Atom | $97M | [Liên kết](https://www.dobot-robots.com/) |
| **Spirit AI** (千寻智能) | CN / Hangzhou | physical_ai | Moz1 | Mô hình nền tảng hiện thân cho thao tác vật thể biến dạng & giàu tiếp xúc | $73M | [Liên kết](https://www.spirit-ai.com/) |
| **Noetix Robotics** (松延动力) | CN / Beijing | startup | N2, Hobbs | Robot hai chân chạy marathon tốc độ cao (N2), khuôn mặt sinh học giàu biểu cảm | $42M | [Liên kết](https://www.noetixrobotics.com/) |
| **Galaxea AI** (星海图) | CN / Beijing | physical_ai | R1, R1 Pro | Phần cứng hai tay di động R1 kết hợp với các mô hình AI hiện thân đầu cuối | $40M | [Liên kết](https://galaxea-ai.com/) |
| **DEEP Robotics** (云深处科技) | CN / Hangzhou | industrial_oem | Jueying X30, Lynx M20 | Robot bốn chân công nghiệp mọi thời tiết (X30/M20) & điều khiển chân mở rộng sang robot hình người | $30M | [Liên kết](https://www.deeprobotics.cn/) |
| **MagicLab** (魔法原子) | CN / Suzhou | startup | MagicBot | Bộ truyền động điện ươm tạo từ Dreame & robot hình người công nghiệp MagicBot | $21M | [Liên kết](https://www.magiclab.top/) |
| **PaXini Tech** (帕西尼感知科技) | CN / Shenzhen | startup | TORA-ONE, DexH13 | Cảm biến mảng xúc giác 6D hiệu ứng Hall + bàn tay khéo léo DexH13 & robot hình người TORA | $15M | [Liên kết](https://www.paxini.com/) |
| **X-Humanoid (Beijing Center)** (北京人形机器人创新中心) | CN / Beijing | national_center | Tiangong (天工), Tiangong Ultra | Robot hình người chạy điện mã nguồn mở Tiangong/TienKung, XR-1 VLA, bộ chuẩn RoboMIND | Undisclosed | [Liên kết](https://github.com/Open-X-Humanoid/TienKung-Lab) |
| **MirrorMe** (镜识科技) | CN / Hangzhou | startup | Apollo, Black Panther II | Động lực học chuyển động chân tốc độ siêu cao tách ra từ Đại học Zhejiang | Undisclosed | [Liên kết](https://www.zju.edu.cn/) |
| **Pudu Robotics** (普渡机器人) | CN / Shenzhen | industrial_oem | Pudu D7, Pudu D9 | Kinh nghiệm vận hành đội robot dịch vụ thương mại toàn cầu mở rộng sang robot hình người D7/D9 | Undisclosed | [Liên kết](https://www.pudurobotics.com/) |
| **Xiaomi Robotics** (小米机器人) | CN / Beijing | HKEX:1810 | CyberOne, CyberDog 2 | Hệ sinh thái AI nhà thông minh & xe điện, robot hình người CyberOne & robot bốn chân CyberDog | Undisclosed | [Liên kết](https://www.mi.com/) |
| **Shanghai Humanoid Innovation Center (OpenLoong)** (国家地方共建人形机器人创新中心) | CN / Shanghai | national_center | Qinglong (OpenLoong) | CAD mã nguồn mở OpenAtom OpenLoong/Qinglong, khung C++ không cần ROS, cơ sở huấn luyện 5,000 m² | Undisclosed | [Liên kết](https://github.com/loongOpen/OpenLoong-Hardware) |
| **Chery Automobile (Aimoga)** (奇瑞墨甲机器人) | CN / Wuhu | automotive_oem | Mornine | Robot hình người hai tay cho showroom ô tô & nhà máy (Mornine) | Undisclosed | [Liên kết](https://www.cheryinternational.com/) |
| **DroidUp** (卓益得机器人) | CN / Shanghai | startup | Xingzhe 2 | Robot hai chân nhẹ dẫn động bằng gân sinh học (Xingzhe 2) | Undisclosed | [Liên kết](https://www.droidup.com/) |
| **GAC Group** (广汽集团) | CN / Guangzhou | automotive_oem | GoMate | Vận động lai bánh xe/chân biến hình (GoMate) | Undisclosed | [Liên kết](https://www.gac-motor.com/) |
| **Kepler Exploration Robotics** (开普勒机器人) | CN / Shanghai | startup | Forerunner K2 | Bộ truyền động tuyến tính vít con lăn hành tinh, Forerunner K2 tải trọng nặng | Undisclosed | [Liên kết](https://www.gotokepler.com/) |

---

## 3. Hoa Kỳ (`US`, 19) & Canada (`CA`, 1)

| Công ty | Quốc gia / Thành phố | Loại hình / Niêm yết | Nền tảng chủ lực | Công nghệ cốt lõi | Nguồn vốn theo dõi | Trang web |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Physical Intelligence (π)** | US / San Francisco | physical_ai | π0 / π0.5 Fleet | Mô hình nền tảng robot đa năng khớp dòng Thị giác-Ngôn ngữ-Hành động π0 / π0.5 | $2.50B | [Liên kết](https://www.pi.website/) |
| **Skild AI** | US / Pittsburgh | physical_ai | Skild Brain S1 | Bộ não robot đa hình thái (S1) tổng quát hóa trên robot hai chân, bốn chân & cánh tay | $2.20B | [Liên kết](https://www.skild.ai/) |
| **Figure AI** | US / San Jose | startup | Figure 02, Figure 03 | Helix VLA đầu cuối + dây chuyền sản xuất robot hình người sản lượng lớn BotQ | $1.75B | [Liên kết](https://www.figure.ai/) |
| **Apptronik** | US / Austin | startup | Apollo | Robot hình người chạy điện mô-đun Apollo + Google DeepMind Gemini Robotics | $935M | [Liên kết](https://apptronik.com/) |
| **Boston Dynamics** | US / Waltham | industrial_oem | Electric Atlas, Spot, Stretch | Khớp điện mô-men xoắn cao 360° (Electric Atlas), nhiều thập kỷ dẫn đầu về WBC động | $880M | [Liên kết](https://bostondynamics.com/) |
| **Agility Robotics** | US / Tangent | startup | Digit | Đội robot RaaS thương mại (Digit), nhà máy sản xuất hàng loạt RoboFab, trình quản lý đám mây Arc | $550M | [Liên kết](https://agilityrobotics.com/) |
| **Dexterity** | US / Redwood City | industrial_oem | Mech | Siêu robot hình người đa cánh tay Physical AI bốc dỡ xe tải (Mech) | $145M | [Liên kết](https://www.dexterity.ai/) |
| **Dyna Robotics** | US / Redwood City | startup | DYNA 2.1 | Tác nhân vật lý thương mại có ROI cao (DYNA 2.1) cho tiệm giặt là & nhà máy | $120M | [Liên kết](https://www.dynarobotics.com/) |
| **GITAI** | US / Torrance | startup | S2, R1 | Tay máy/robot hình người không gian tự chủ kháng bức xạ | $45M | [Liên kết](https://gitai.tech/) |
| **Sunday Robotics** | US / Mountain View | startup | Memo | Robot gia đình có bánh xe dòng ALOHA (Memo) huấn luyện bằng găng tay Skill Capture Gloves | $35M | [Liên kết](https://www.sunday.ai/) |
| **Persona AI** | US / Houston | startup | Persona Heavy Humanoid | Robot hình người công nghiệp nặng bền bỉ cho xưởng đóng tàu, hàn & kết cấu thép | $27M | [Liên kết](https://www.personarobotics.ai/) |
| **Foundation Robotics** | US / San Francisco | startup | Phantom MK1 | Robot hình người khung titan bền bỉ cho công nghiệp & lưỡng dụng (Phantom MK1) | $11M | [Liên kết](https://foundation.bot/) |
| **Reflex Robotics** | US / Brooklyn | startup | Reflex One | Thân tay máy có bánh xe chi phí thấp + điều khiển từ xa có con người trong vòng lặp | $7M | [Liên kết](https://www.reflexrobotics.com/) |
| **K-Scale Labs** | US / Palo Alto | startup | K-Bot | Robot hình người cho nhà phát triển mã nguồn mở giá dưới $15k (K-Bot) & chuỗi công cụ sim-to-real | $4M | [Liên kết](https://github.com/kscalelabs) |
| **NVIDIA Robotics (GEAR / GR00T)** | US / Santa Clara | NASDAQ:NVDA | Project GR00T N1, Isaac Lab | Jetson Thor, Isaac Sim/Lab, mô hình thế giới Cosmos, VLA robot hình người mở GR00T N1 | Undisclosed | [Liên kết](https://developer.nvidia.com/isaac) |
| **Google DeepMind Robotics** | US / Mountain View | NASDAQ:GOOGL | Gemini Robotics, ALOHA 2 | Gemini Robotics, RT-2, Open X-Embodiment, công cụ vật lý MuJoCo | Undisclosed | [Liên kết](https://deepmind.google/discover/blog/) |
| **Tesla** | US / Austin | NASDAQ:TSLA | Optimus Gen 2, Optimus Gen 3 | Mạng nơ-ron FSD thuần thị giác tùy biến, bộ truyền động tuyến tính/quay tùy biến, Optimus Gen 2/3 | Undisclosed | [Liên kết](https://www.tesla.com/AI) |
| **Boardwalk Robotics** | US / Pensacola | startup | Alex | Nền tảng di chuyển hai chân bền bỉ chi phí thấp tách ra từ IHMC | Undisclosed | [Liên kết](https://www.ihmc.us/) |
| **Cartwheel Robotics** | US / Austin | startup | Yogi | Thiết kế robot hình người xã hội & gia đình nhỏ gọn, dễ tiếp cận | Undisclosed | [Liên kết](https://www.cartwheelrobotics.com/) |
| **Sanctuary AI** | CA / Vancouver | startup | Phoenix | AI nhận thức Carbon + bàn tay xúc giác thủy lực độ khéo léo cao (Phoenix) | $58M | [Liên kết](https://www.sanctuary.ai/) |

---

## 4. Hàn Quốc (`KR`, 10) & Nhật Bản (`JP`, 9)

| Công ty | Quốc gia / Thành phố | Loại hình / Niêm yết | Nền tảng chủ lực | Công nghệ cốt lõi | Nguồn vốn theo dõi | Trang web |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Hyundai Motor Group** (현대자동차그룹) | KR / Seoul | KRX:005380 | Electric Atlas (Deployment) | Công ty mẹ của Boston Dynamics, Robotics LAB, vốn CapEx triển khai Atlas tại nhà máy toàn cầu | $2.10B | [Liên kết](https://www.hyundai.com/) |
| **Rainbow Robotics** (레인보우로보틱스) | KR / Daejeon | KRX:277810 | RB-Y1, HUBO 2 | Kế thừa dòng KAIST HUBO, bộ truyền động độc quyền, robot hình người hai tay di động RB-Y1 | $182M | [Liên kết](https://www.rainbow-robotics.com/) |
| **Holiday Robotics** (홀리데이로보틱스) | KR / Seoul | startup | Friday | Robot hình người sản xuất tự chủ (Friday) với bàn tay độ khéo léo cao | $103M | [Liên kết](https://www.holidayrobotics.com/) |
| **WIRobotics** (위로보틱스) | KR / Yongin | startup | ALLEX | Bộ truyền động nhẹ đàn hồi, kế thừa thiết bị đeo, robot hình người đa năng ALLEX | $10M | [Liên kết](https://www.wirobotics.com/) |
| **AeiRobot** (에이로봇) | KR / Ansan | startup | Alice 4, Alice M1 | Kế thừa từ Hanyang Univ. ERICA, dòng ALICE cho đóng tàu & xây dựng | $4M | [Liên kết](https://www.aeirobot.co.kr/) |
| **ROBOTIS** (로보티즈) | KR / Seoul | KRX:108490 | AI Worker, AI Sapiens | Bộ truyền động thông minh DYNAMIXEL, AI Worker hai tay Physical AI | Undisclosed | [Liên kết](https://www.robotis.com/) |
| **LG Electronics** (LG전자) | KR / Seoul | KRX:066570 | CLOiD | Hệ sinh thái thiết bị gia dụng + robot hình người gia đình/dịch vụ sinh học CLOiD | Undisclosed | [Liên kết](https://www.lg.com/) |
| **Naver Labs** (네이버랩스) | KR / Seongnam | KRX:035420 | Ambidex | Robot não đám mây ARC, bản sao số, tay máy đàn hồi Ambidex | Undisclosed | [Liên kết](https://www.naverlabs.com/) |
| **RLWRLD** (리얼월드) | KR / Seoul | physical_ai | RLDX Dexterity Model | Mô hình nền tảng độ khéo léo không phụ thuộc phần cứng (RLDX) & tập dữ liệu nhà máy 4D+ | Undisclosed | [Liên kết](https://rlwrld.ai/) |
| **Samsung Research** (삼성전자 (Samsung Research)) | KR / Seoul | KRX:005930 | Samsung / Rainbow Future Fleet | Văn phòng Robot Tương lai, công ty mẹ của Rainbow Robotics, tự động hóa nhà thông minh AI & nhà máy bán dẫn | Undisclosed | [Liên kết](https://research.samsung.com/) |
| **Telexistence** | JP / Tokyo | startup | TX SCARA, GHOST | Robot AI sắp xếp hàng bán lẻ (TX SCARA / GHOST) triển khai quy mô lớn tại cửa hàng tiện lợi | $170M | [Liên kết](https://tx-inc.com/) |
| **Honda Motor Co.** (本田技研工業) | JP / Tokyo | TYO:7267 | ASIMO, Honda Avatar Robot | Di sản tiên phong đi bộ hai chân ZMP (ASIMO) & robot avatar điều khiển từ xa | Undisclosed | [Liên kết](https://global.honda/) |
| **Kawada Robotics** (カワダロボティクス) | JP / Tokyo | industrial_oem | NEXTAGE, HRP-5P | Robot hình người công nghiệp hai tay NEXTAGE triển khai rộng rãi tại các nhà máy điện tử/dược phẩm | Undisclosed | [Liên kết](https://www.kawadarobot.co.jp/) |
| **RT Corporation** (アールティ) | JP / Tokyo | startup | Sciurus17, Foodly | Robot hình người nhỏ gọn hỗ trợ ROS gốc (Sciurus17, Foodly) & nền tảng giáo dục AI | Undisclosed | [Liên kết](https://rt-net.jp/) |
| **Sony Group** (ソニーグループ) | JP / Tokyo | TYO:6758 | QRIO (Historical), aibo | R&D bộ truyền động, cảm biến ảnh CMOS & robot giải trí hai chân lịch sử QRIO/SDR-4X | Undisclosed | [Liên kết](https://www.sony.com/) |
| **Tokyo Robotics** (東京ロボティクス) | JP / Tokyo | startup | Torobo, Torobo Arm | Nền tảng robot hai tay & robot hình người nghiên cứu điều khiển mô-men xoắn (Torobo) | Undisclosed | [Liên kết](https://robotics.tokyo/) |
| **Toyota / TRI** (トヨタ自動車 / TRI) | JP / Toyota | TYO:7203 | Punyo, T-HR3 | Thao tác toàn thân dạng bóng mềm (Punyo), Diffusion Policy, điều khiển từ xa T-HR3 | Undisclosed | [Liên kết](https://www.tri.global/) |
| **Kawasaki Heavy Industries** (川崎重工業) | JP / Kobe | TYO:7012 | Kaleido 8 / 9 | Robot hai chân hạng nặng cho ứng cứu thảm họa & công nghiệp (Kaleido 8/9), phục hồi sau ngã bền bỉ | Undisclosed | [Liên kết](https://global.kawasaki.com/) |
| **Mira Robotics** | JP / Kawasaki | startup | ugo | Robot dịch vụ & an ninh tòa nhà điều khiển từ xa qua đám mây (ugo) | Undisclosed | [Liên kết](https://mirarobotics.io/) |

---

## 5. Châu Âu (`DE`, `NO`, `FR`, `GB`, `IT`, `ES`, `PL`, `CH`)

| Công ty | Quốc gia / Thành phố | Loại hình / Niêm yết | Nền tảng chủ lực | Công nghệ cốt lõi | Nguồn vốn theo dõi | Trang web |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **NEURA Robotics** | DE / Metzingen | startup | 4NE-1, MiPA, MAiRA | Robot phản hồi lực nhận thức, đám mây Neuraverse, 4NE-1 kiểu dáng Porsche | $1.52B | [Liên kết](https://neura-robotics.com/) |
| **Agile Robots** | DE / Munich | industrial_oem | Diana 7, Agile ONE | Kế thừa công nghệ điều khiển mô-men xoắn DLR, hệ thống AI công nghiệp Diana/Agile ONE | $220M | [Liên kết](https://www.agile-robots.com/) |
| **Devanthro** | DE / Munich | startup | Robody | Robot hình người hiện diện từ xa hệ cơ xương đàn hồi dẫn động bằng gân (Robody) | Undisclosed | [Liên kết](https://www.devanthro.com/) |
| **1X Technologies** | NO / Moss | startup | NEO, EVE | Bộ truyền động đàn hồi dẫn động bằng gân mềm, robot hình người an toàn cho gia đình NEO, được OpenAI hậu thuẫn | $100M | [Liên kết](https://www.1x.tech/) |
| **Wandercraft** | FR / Paris | startup | Atalante X, Calvin 40 | Khung xương ngoài lâm sàng tự cân bằng (Atalante) mở rộng sang robot hình người công nghiệp | $75M | [Liên kết](https://www.wandercraft.eu/) |
| **Enchanted Tools** | FR / Paris | startup | Mirokaï, Miroki | Robot hình người dịch vụ di chuyển bằng cầu lăn cách điệu (Mirokaï/Miroki) cho bệnh viện | $16M | [Liên kết](https://enchanted.tools/) |
| **Aldebaran / SoftBank Robotics** | FR / Paris | industrial_oem | NAO, Pepper | Các nền tảng HRI biểu tượng (NAO, Pepper) được sử dụng rộng rãi trong giáo dục & nghiên cứu toàn cầu | Undisclosed | [Liên kết](https://www.softbankrobotics.com/) |
| **Pollen Robotics (Hugging Face)** | FR / Bordeaux | startup | Reachy 2 | Robot hai tay giàu biểu cảm mã nguồn mở Reachy 2 tích hợp với Hugging Face LeRobot | Undisclosed | [Liên kết](https://www.pollen-robotics.com/) |
| **Humanoid (HMND)** | GB / London | startup | HMND 01 | Nền tảng công nghiệp mô-đun có bánh xe/hai chân HMND 01 cho nhà máy & logistics | $50M | [Liên kết](https://thehumanoid.ai/) |
| **Engineered Arts** | GB / Falmouth | industrial_oem | Ameca, Mesmer | Kỹ thuật mô phỏng biểu cảm khuôn mặt siêu thực & người máy HRI xã hội (Ameca) | Undisclosed | [Liên kết](https://engineeredarts.com/) |
| **Oversonic Robotics** | IT / Besana in Brianza | startup | RoBee | Robot hình người công nghiệp nhận thức đạt chứng nhận CE (RoBee) thiết kế cho an toàn nhà máy EU | $30M | [Liên kết](https://www.oversonicrobotics.com/) |
| **Generative Bionics** | IT / Genoa | startup | GENE.01 | Công ty tách ra từ IIT iCub/ergoCub đưa GENE.01 vào sản xuất hàng loạt | Undisclosed | [Liên kết](https://www.iit.it/) |
| **PAL Robotics** | ES / Barcelona | industrial_oem | TALOS, Kangaroo, TIAGo | Các robot hình người nghiên cứu hàng đầu của EU (TALOS, Kangaroo, REEM-C, TIAGo) | Undisclosed | [Liên kết](https://pal-robotics.com/) |
| **Clone Robotics** | PL / Wroclaw | startup | Clone Alpha, Protoclone | Người máy hệ cơ xương cơ nhân tạo thủy lực/khí nén (Clone Alpha) | Undisclosed | [Liên kết](https://clonerobotics.com/) |
| **ANYbotics** | CH / Zurich | industrial_oem | ANYmal, ANYmal X | Công ty tách ra từ ETH Zurich RSL, robot bốn chân công nghiệp đạt chuẩn ATEX (ANYmal) | $110M | [Liên kết](https://www.anybotics.com/) |

---

## 6. Đài Loan (`TW`), Ấn Độ (`IN`), Israel (`IL`), Trung Đông (`AE`, `SA`) & Nga (`RU`)

| Công ty | Quốc gia / Thành phố | Loại hình / Niêm yết | Nền tảng chủ lực | Công nghệ cốt lõi | Nguồn vốn theo dõi | Trang web |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Foxconn (Hon Hai)** (鴻海科技集團) | TW / New Taipei | TWSE:2317 | Nurabot | Quy mô sản xuất EMS toàn cầu, bản sao số NVIDIA Isaac, trợ lý Nurabot | Undisclosed | [Liên kết](https://www.honhai.com/) |
| **Techman Robot** (達明機器人) | TW / Taoyuan | TWSE:4585 | TM Humanoid | Cobot tích hợp thị giác được Quanta hậu thuẫn mở rộng sang robot hình người hai tay TM Humanoid | Undisclosed | [Liên kết](https://www.tm-robot.com/) |
| **Addverb Technologies** | IN / Noida | industrial_oem | Elixis / Humanoid R&D | Doanh nghiệp dẫn đầu về AMR/ASRS được Reliance hậu thuẫn mở rộng sang robot hình người công nghiệp | $132M | [Liên kết](https://addverb.com/) |
| **Muks Robotics** | IN / Pune | startup | Spaceo M1 | Nguyên mẫu robot hình người AI đa năng của Ấn Độ (Spaceo M1) | Undisclosed | [Liên kết](https://muksrobotics.com/) |
| **Svaya Robotics** | IN / Hyderabad | startup | Svaya Bimanual / Quadruped | Cobot điều khiển lực & hệ thống robot hình người hai tay/khung xương ngoài (đối tác DRDO) | Undisclosed | [Liên kết](https://www.svayarobotics.com/) |
| **Mentee Robotics** | IL / Tel Aviv | startup | MenteeBot | Robot hình người học nơ-ron thuần thị giác sim-to-real được Mobileye mua lại | $917M | [Liên kết](https://www.mobileye.com/) |
| **Micropolis AI Robotics** | AE / Dubai | public_oem | M1.5 Patrol | Phương tiện mặt đất tự hành & nền tảng tuần tra an ninh Physical AI (M1.5) | Undisclosed | [Liên kết](https://micropolis.ai/) |
| **Technology Innovation Institute (TII)** | AE / Abu Dhabi | national_center | TII Humanoid (ARRC) | Trung tâm robot tự chủ ATRC + phòng thí nghiệm robot hình người NVIDIA NVAITC Jetson Thor | Undisclosed | [Liên kết](https://www.tii.ae/) |
| **QSS AI & Robots** | SA / Riyadh | startup | Sara, Muhammad | Robot hình người giàu biểu cảm song ngữ Ả Rập/Anh (Sara & Muhammad) | Undisclosed | [Liên kết](https://www.qss.sa/) |
| **Sber Robotics Center** | RU / Moscow | public_oem | Green | Phòng thí nghiệm AI doanh nghiệp & robot hiện thân (nguyên mẫu robot hình người Green) | Undisclosed | [Liên kết](https://www.sberbank.com/) |
