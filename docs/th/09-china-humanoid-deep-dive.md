# 09. เจาะลึกระบบนิเวศหุ่นยนต์ฮิวแมนนอยด์ของจีน

> **ภาพรวม ณ วันที่ (`as_of_date`)**: `2026-12-30`  
> **ข้อมูลหลัก**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. บทสรุปผู้บริหาร: สามประสานด้านงานวิจัย BOM และการผลิตจำนวนมาก

ในบรรดา 92 ประเทศที่ติดตามในแผนที่ Atlas นี้ **จีน (`CN`)** และ **สหรัฐอเมริกา (`US`)** ก่อตัวเป็นขั้วนำคู่ระดับโลกอย่างชัดเจน (`Tier 1 Leader`) จีนเป็นผู้นำระดับโลกด้าน **แพลตฟอร์มหุ่นยนต์ที่ติดตาม (49), บริษัทในห่วงโซ่อุปทานในประเทศ (29), สถาบันที่เชื่อมโยงพิกัด (107) และปริมาณบทความด้านฮิวแมนนอยด์/การเคลื่อนที่/การหยิบจับ** ส่วนสหรัฐอเมริกาเป็นผู้นำด้าน **เงินทุนที่ติดตาม ($10.10B เทียบกับ $7.30B)**, **บทความโมเดลรากฐาน VLA (30,669 เทียบกับ 26,566)** และ **คลังซอฟต์แวร์โอเพนซอร์ส (114 เทียบกับ 88)**

| ตัวชี้วัดหลัก (2020 ถึง 2026) | จีน (CN) | สหรัฐฯ (US) | เกาหลีใต้ (KR) | ญี่ปุ่น (JP) | เยอรมนี (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| บทความด้านฮิวแมนนอยด์ | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| บทความด้านการเคลื่อนที่ (Locomotion) | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| บทความด้านการหยิบจับ (Manipulation) | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| บทความ VLA และ Embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| มหาวิทยาลัยและห้องปฏิบัติการที่เชื่อมโยงพิกัด | **107** | 103 | 13 | 31 | 21 |
| แพลตฟอร์มหุ่นยนต์ที่ติดตาม | **49** | 32 | 15 | 14 | 5 |
| OEM และผู้พัฒนาที่ติดตาม | **33** | 26 | 13 | 14 | 5 |
| บริษัทห่วงโซ่อุปทาน BOM หลัก | **29** | 13 | 11 | 9 | 9 |
| คลังซอฟต์แวร์โอเพนซอร์ส | 88 | **114** | 5 | 4 | 7 |
| นโยบายและมาตรฐาน | **9** | 7 | 5 | 3 | 2 |
| รอบการระดมทุนที่ติดตาม | **34** | 29 | 8 | 4 | 4 |
| เงินทุนที่ติดตาม (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. สี่คลัสเตอร์ระดับภูมิภาคครองสัดส่วน 88% ของแพลตฟอร์มจีนทั้งหมด 49 รุ่น

![สี่คลัสเตอร์ระดับภูมิภาคครองสัดส่วน 88% ของแพลตฟอร์มหุ่นยนต์ฮิวแมนนอยด์จีนที่ติดตามอยู่ 49 รุ่น](visuals/03_china_four_cluster_architecture.png)
*แหล่งข้อมูล: คลังข้อมูล Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), ณ วันที่ 2026-12-30*

| คลัสเตอร์ | แพลตฟอร์ม | บทบาท | แกนหลักและโครงสร้างพื้นฐานภาครัฐ | OEM และซัพพลายเออร์สำคัญ |
| :--- | ---: | :--- | :--- | :--- |
| **เซินเจิ้น** (หนานซาน) | 15 | การผลิตจำนวนมากและหุบเขา BOM | กองทุน AI และหุ่นยนต์ $1.4B, แผน Shenzhen Embodied AI Plan (2025 ถึง 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **ปักกิ่ง** (E-Town & ไห่เตี้ยน) | 11 | มาตรฐานและบริษัทแยกตัวจากมหาวิทยาลัย | X-Humanoid (Tiangong), กองทุน Beijing Robotics Fund $1.4B, การแข่งขัน Half-Marathon & World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **หางโจว** (เจ้อเจียง) | 9 | การพลิกโฉมต้นทุนที่ขับเคลื่อนโดยตลาด | Zhejiang University, แผน Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **เซี่ยงไฮ้** (จางเจียง) | 8 | ข้อมูลฝึกฝนแบบหลากหลายและ VLA | OpenLoong/Qinglong, สนามฝึกฝนข้อมูลแบบหลากหลายขนาด 5,000 m² (หุ่นยนต์ ~100 ตัว), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 ถึง GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **ศูนย์กลางเกิดใหม่** | 6 | การต่อยอดจากผู้ผลิต EV และชุดเกียร์ลดรอบ | USTC (เหอเฟย์), HIT (ฮาร์บิน), แผน Anhui EV plan | XPeng IRON, GAC GoMate (กว่างโจว), MagicLab & Leaderdrive (ซูโจว), Chery Mornine (อู๋หู), HIT (ฮาร์บิน) |

## 3. มหาวิทยาลัยและห้องปฏิบัติการชั้นนำ 15 อันดับแรกของจีน (OpenAlex 2020 ถึง 2026)

| อันดับ | สถาบัน (OpenAlex ID) | เมือง | Humanoid | Locomotion | Manipulation | VLA | การอ้างอิง |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | ปักกิ่ง | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | เซี่ยงไฮ้ | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | หางโจว | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | ปักกิ่ง | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | ปักกิ่ง | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | ฮาร์บิน | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | ปักกิ่ง | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | ปักกิ่ง | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | เซี่ยงไฮ้ | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | ปักกิ่ง | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | เหอเฟย์ | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | เซี่ยงไฮ้ | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | อู่ฮั่น | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | กว่างโจว | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | ปักกิ่ง | 264 | 129 | 864 | 869 | 983,676 |

## 4. ระดับชั้นของแพลตฟอร์มและการต่อยอดจากผู้ผลิต EV (49 แพลตฟอร์มของจีน)

- **สัดส่วนตามระยะพัฒนา**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2 รูปทรง: เดินสองขา 38, แบบมีล้อ 7, สี่ขา 4
- **Tier 1 ผู้พลิกโฉมด้านปริมาณและราคา**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, ใช้งานจริงในโรงงาน NIO/BYD/Zeekr/Geely/Audi-FAW)
- **Tier 2 สตาร์ตอัปด้าน Embodied AI**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**
- **Tier 3 การต่อยอดจากผู้ผลิต EV (OEM)**: **XPeng IRON** (76 DOF, แยกตัวด้วยเงินทุน $900M ที่มูลค่ากิจการ $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**
- **Tier 4 แพลตฟอร์มอ้างอิงแบบเปิดของภาครัฐ**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (เซี่ยงไฮ้, น้ำหนักบรรทุก 40 kg, โอเพนซอร์ส)

## 5. ห่วงโซ่อุปทาน BOM แนวตั้งและการลดลงอย่างรวดเร็วของต้นทุน (ซัพพลายเออร์จีน 29 ราย)

![แอคชูเอเตอร์และมือกลความละเอียดสูง (dexterous hands) คิดเป็น 73% ของต้นทุน BOM ฮาร์ดแวร์หุ่นยนต์ฮิวแมนนอยด์](visuals/01_humanoid_bom_cutaway.png)
*แหล่งข้อมูล: การสังเคราะห์ห่วงโซ่อุปทานของ Global Humanoid Atlas (`data/supply_chain.json`, ซัพพลายเออร์จีน 29 รายจากทั้งหมด 91 รายทั่วโลก)*

จีนมีผู้นำระดับ Tier 1 และ Tier 2 ในประเทศครบทุกชั้นของ BOM: ชุดเกียร์ลดรอบแบบ harmonic และ RV (**Leaderdrive**, **Shuanghuan**, **Laifual**), สกรูลูกกลิ้งแบบดาวเคราะห์ (planetary roller screws) และแอคชูเอเตอร์เชิงเส้น (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), มอเตอร์ไร้แกน/ไร้กรอบ (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), มือกลความละเอียดสูง (**Inspire Robots**, **BrainCo**, **Linkerbot**), เซนเซอร์สัมผัสและเซนเซอร์แรง/แรงบิด F/T (**PaXini**, **Keli**), 3D LiDAR และระบบวิชัน (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), ชิปประมวลผลด้านหุ่นยนต์ (**D-Robotics**, **Black Sesame**) และแบตเตอรี่ (**CATL**, **EVE Energy**)

## 6. คลังซอฟต์แวร์โอเพนซอร์สด้าน Embodied AI ชั้นนำของจีน (ติดตามอยู่ 88 แห่ง)

คลังโค้ดสำคัญที่เชื่อมโยงโดยตรงกับฮาร์ดแวร์จริงและห้องปฏิบัติการ ได้แก่ [`taichi`](https://github.com/taichi-dev/taichi) (28.5k ดาว), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) และ [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k)

## 7. โครงสร้างเงินทุน มาตรฐานแห่งชาติปี 2028 และภูมิรัฐศาสตร์

- **กองทุนชี้นำของภาครัฐ (~$2.94B, 40% ของเงินทุนที่ติดตามได้ $7.30B)**: กองทุน Beijing Robotics Fund ($1.4B), กองทุน Shenzhen AI & Robotics Fund ($1.4B), กองทุน Shanghai Embodied AI Fund ($140M)
- **การระดมทุนขนาดใหญ่ภาคเอกชนและ IPO**: XPeng IRON ($900M / มูลค่ากิจการ $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M) พร้อมทั้งการเข้าจดทะเบียน IPO บน HKEX ของ **UBTECH** (9880), **RoboSense** (2498) และ **Dobot** (2432)
- **มาตรฐานและมาตรการควบคุม**: แนวทาง MIIT Guiding Opinions ปี 2023 นำไปสู่ **ระบบมาตรฐานปี 2026 ถึง 2028 (มาตรฐานแห่งชาติ 100+ ฉบับภายใต้ SAC/TC591)** ที่ครอบคลุมความเป็นโมดูลาร์ ความปลอดภัย การเปิดเผยตัวตนของเครื่องจักร และสวิตช์ปิดโหมดอารมณ์ ควบคู่กับการควบคุมการส่งออกเฉพาะจุดในปี 2026 สำหรับฮาร์ดแวร์การเคลื่อนที่แบบมีขา

## 8. แหล่งข้อมูลและสัญญาอนุญาต

ข้อมูลอ้างอิงจากไฟล์ JSON ในคลังโค้ด (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) และเมตาดาตาคลังโค้ดสาธารณะบน GitHub โปรดดูประกาศใน `.licenses/` สำหรับเงื่อนไขการระบุแหล่งที่มา
