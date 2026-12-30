# 10. มาตรฐานกลางหุ่นยนต์ฮิวแมนนอยด์ แพลตฟอร์มโอเพนซอร์สของจีน และชุดเทคโนโลยีหลัก

> `as_of_date`: `2026-12-30`
> ชุดข้อมูลที่เชื่อมโยง: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

รายงานฉบับนี้รวบรวม (1) มาตรฐานหุ่นยนต์ฮิวแมนนอยด์ระดับชาติและระดับอุตสาหกรรมของจีนปี 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) แพลตฟอร์มอ้างอิงหุ่นยนต์ฮิวแมนนอยด์แบบโอเพนซอร์สเรือธงของจีน (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) มาตรฐานความปลอดภัยและการทำงานร่วมกันระดับสากล (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) และ (4) **ชุดเทคโนโลยีกลางหุ่นยนต์ฮิวแมนนอยด์ 7 เลเยอร์** ตั้งแต่แอคชูเอเตอร์ฮาร์ดแวร์ไปจนถึง Physical AI

---

## 1. มาตรฐานกลางหุ่นยนต์ฮิวแมนนอยด์ของจีน (`MIIT/TC8` · `HEIS 2026`)

นำโดยกระทรวงอุตสาหกรรมและเทคโนโลยีสารสนเทศ (MIIT), SAMR/SAC และ**คณะกรรมการวิชาการด้านการกำหนดมาตรฐานหุ่นยนต์ฮิวแมนนอยด์และ Embodied Intelligence (`MIIT/TC8`)** จีนกำลังดำเนินโครงการมาตรฐานหุ่นยนต์ฮิวแมนนอยด์ระดับชาติแบบฟูลสแตกแห่งแรกของโลก กรอบการทำงาน **`HEIS 2026`** ตั้งเป้ากำหนด**มาตรฐานหลักมากกว่า 100 รายการภายในปี 2028** ครอบคลุม 6 เสาหลัก:

1. **พื้นฐานร่วม (Basic Commonality)**: คำศัพท์เฉพาะ รหัสระบุตัวตนดิจิทัลเฉพาะ และกฎเกณฑ์การเข้ารหัส
2. **การประมวลผลคล้ายสมองและอัจฉริยะ (Brain-like & Intelligent Computing)**: สถาปัตยกรรม AI ส่วนซีรีบรัมและซีรีเบลลัม ไปป์ไลน์การเทรน และวงจรชีวิตข้อมูล
3. **แขนขาและส่วนประกอบ (Limbs & Components)**: ข้อต่อขับเคลื่อนไฟฟ้าแบบรวม มือกลที่คล่องแคล่ว โมดูลโครงสร้าง และอินเทอร์เฟซ
4. **เครื่องจักรสมบูรณ์และระบบ (Complete Machines & Systems)**: โปรโตคอลการบูรณาการ ความสามารถในการปรับตัวต่อสภาพแวดล้อม และการประเมินผลทั้งในซิมูเลชันและภาคสนาม
5. **สถานการณ์การใช้งาน (Application Scenarios)**: กฎเกณฑ์การใช้งานจริงในสภาพแวดล้อมแบบมีโครงสร้างและกึ่งมีโครงสร้าง (การผลิต โลจิสติกส์ การดูแล และงานบริการ)
6. **ความปลอดภัยและจริยธรรม (Safety & Ethics)**: ความปลอดภัยจากการชน ความมั่นคงปลอดภัยไซเบอร์ การเปิดเผยตัวตนของเครื่องจักร และมาตรการป้องกันการพึ่งพิงทางอารมณ์

| มาตรฐาน | ระดับ | ขอบเขต | ผลกระทบเชิงปฏิบัติ |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | ระดับชาติ | แพลตฟอร์มการทดสอบด้วยซิมูเลชัน | กำหนดมาตรฐานการตรวจสอบความถูกต้องแบบเสมือนก่อนนำไปใช้งานจริง |
| **ชุดมาตรฐาน `GB/T 48317`** | ระดับชาติ | ข้อกำหนดทั่วไปของหุ่นยนต์ฮิวแมนนอยด์ ด้านการรับรู้ การวางแผน การควบคุมการเคลื่อนที่ และการหยิบจับ | เกณฑ์มาตรฐานทางเทคนิคระดับระบบที่ใช้ร่วมกัน |
| **`SJ/T 12353`** | อุตสาหกรรม | การก่อสร้างศูนย์ฝึกหัดกายภาพจริง | กำหนดมาตรฐานผังสถานที่เก็บข้อมูล (เช่น ในเซี่ยงไฮ้) |
| **`SJ/T 12354`** | อุตสาหกรรม | การจัดการข้อมูลเทรน Embodied AI | กำกับดูแลการเก็บรวบรวม การทำความสะอาด การติดป้ายกำกับ และความปลอดภัยตลอดวงจรชีวิตข้อมูล |
| **`SJ/T 12355`** | อุตสาหกรรม | **การจัดระดับความฉลาด (`L0–L5`)** | ประเมินตั้งแต่ระดับ L0 (ตั้งค่าล่วงหน้า) ถึง L5 (อัตโนมัติที่วิวัฒนาการตัวเองได้) ผ่านโปรไฟล์เรดาร์ 4 แกน (การรับรู้ การตัดสินใจ การปฏิบัติการ และการทำงานร่วมกัน) |
| **`SJ/T 12356`** | อุตสาหกรรม | ข้อต่อขับเคลื่อนไฟฟ้าแบบรวม | ปรับอินเทอร์เฟซเชิงกลและการสื่อสาร ค่า EMC และวิธีทดสอบความปลอดภัยให้เป็นมาตรฐานเดียวกัน |
| **`SJ/T 12357`** | อุตสาหกรรม | มือกลหลายนิ้วที่คล่องแคล่ว | กำหนดเกณฑ์วัดแรงจับ อินเทอร์เฟซการควบคุม สัญญาณป้อนกลับ และน้ำหนักบรรทุกร่วมกัน |

แหล่งอ้างอิงอย่างเป็นทางการ: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. แพลตฟอร์มอ้างอิงหุ่นยนต์ฮิวแมนนอยด์แบบโอเพนซอร์สของจีน

| แพลตฟอร์ม (องค์กร / เมือง) | ประเภท | คลังซอร์สโค้ดเปิดที่สำคัญ | จุดเด่นทางเทคนิค |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | แพลตฟอร์มเปิดระดับชาติ (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | ไฟล์ CAD และคู่มือขนาดเต็ม, **ระบบควบคุม C++ น้ำหนักเบาแบบไม่พึ่งพา ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | แพลตฟอร์มเปิดระดับชาติ | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | ไฟล์ URDF และเอกสารหุ่นยนต์ฮิวแมนนอยด์ไฟฟ้า, **IsaacLab RL + MuJoCo sim-to-sim**, โมเดล VLA ข้ามรูปร่าง `XR-1`, เกณฑ์มาตรฐาน **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | สแตกโอเพนซอร์สเชิงพาณิชย์ | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | รายการ BOM ฉบับเต็ม, STEP/CAD, คู่มือขั้นตอนการประกอบ (SOP), มิดเดิลแวร์ C++ **`AimRT`** (ROS 2/gRPC/HTTP), คลังข้อมูลวิถีการเคลื่อนที่ `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | มาตรฐานฮาร์ดแวร์วิจัยโดยพฤตินัย | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | แพลตฟอร์ม G1/H1/R1 ต้นทุนต่ำ ใช้งานร่วมกับ CycloneDDS SDK และไปป์ไลน์การเทรน MuJoCo/IsaacLab |

---

## 3. มาตรฐานความปลอดภัย จริยธรรม และการทำงานร่วมกันระดับสากล

### 3.1 เหตุใดระบบ `STO` แบบดั้งเดิมจึงไม่เพียงพอสำหรับหุ่นยนต์ฮิวแมนนอยด์
ในแขนกลอุตสาหกรรมหรือหุ่นยนต์ AMR แบบมีล้อที่มีเสถียรภาพเชิงสถิต การตัดแรงบิดมอเตอร์ผ่าน **`STO (Safe Torque Off)`** สามารถหยุดเครื่องจักรได้อย่างปลอดภัย แต่ใน**หุ่นยนต์ฮิวแมนนอยด์ที่มีเสถียรภาพเชิงพลวัต**น้ำหนัก 40–90 kg การตัดแรงบิดอย่างกะทันหันจะทำให้หุ่นยนต์ล้มพับลงอย่างควบคุมไม่ได้และเกิดอันตรายจากแรงกระแทกจลน์ มาตรฐานใหม่ เช่น **`ISO 25785-1`** จึงเน้นย้ำเรื่อง **Safe Active Damping** (การหน่วงแบบแอคทีฟอย่างปลอดภัย) การเปลี่ยนท่าไปสู่การคุกเข่าหรือจอดอย่างควบคุมได้ **ระยะห่างเขตพื้นที่ล้ม** เอนโค้ดเดอร์คู่ และเบรกเชิงกลแบบนิรภัยเมื่อระบบขัดข้อง

| มาตรฐาน / กรอบการทำงาน | หน่วยงาน / ภูมิภาค | สถานะ | จุดเน้นหลัก |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (ส่วนที่ 1 และ 2) | ISO/TC 299 (สากล) | ประกาศใช้แล้ว (2025) | หลักความปลอดภัยในการใช้งานจริง ผนวกรวมขีดจำกัดโคบอทจาก `ISO/TS 15066` และเพิ่มข้อกำหนดด้านความมั่นคงปลอดภัยไซเบอร์ |
| **`ISO 25785-1`** | ISO/TC 299 (สากล) | ร่างมาตรฐาน (CD) | หุ่นยนต์เคลื่อนที่อุตสาหกรรมที่มีเสถียรภาพเชิงพลวัต (เสถียรภาพเชิงแอคทีฟ เขตพื้นที่ล้ม อันตรายจากการล้มพับ) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (สากล) | ประกาศใช้แล้ว | ระดับสมรรถนะการควบคุม (PL) ความปลอดภัยเชิงฟังก์ชัน (SIL) และความมั่นคงปลอดภัยไซเบอร์ของหุ่นยนต์ |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | ประกาศใช้แล้ว | ความปลอดภัยของหุ่นยนต์อุตสาหกรรมสหรัฐฯ และความปลอดภัยทางไฟฟ้า แบตเตอรี่ และเชิงฟังก์ชันของ AMR เชิงพาณิชย์ |
| **กฎระเบียบเครื่องจักร `(EU) 2023/1230` และ EU AI Act** | สหภาพยุโรป | บังคับใช้ ม.ค. 2027 | การประเมินความสอดคล้องภาคบังคับสำหรับฟังก์ชันความปลอดภัยของ AI และความมั่นคงปลอดภัยไซเบอร์ |
| **`IEEE 1872 / 1872.1` และชุดมาตรฐาน `7000`** | IEEE SA (สากล) | ประกาศใช้แล้ว | ออนโทโลยีการแทนภารกิจของหุ่นยนต์และการออกแบบระบบที่สอดคล้องกับหลักจริยธรรม |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (สิงคโปร์) | ประกาศใช้แล้ว | การทำงานร่วมกันของฝูงหุ่นยนต์ต่างผู้ผลิต (ประตู ลิฟต์ การจราจร การชาร์จไฟ) |

---

## 4. ชุดเทคโนโลยีหลักของหุ่นยนต์ฮิวแมนนอยด์ 7 เลเยอร์

| เลเยอร์ | หน้าที่ความรับผิดชอบ | มาตรฐาน / เทคโนโลยีหลัก | ตัวอย่างโอเพนซอร์สในคลังข้อมูลนี้ |
| :---: | :--- | :--- | :--- |
| **L1. แอคชูเอเตอร์และกลไก** | ความหนาแน่นแรงบิด ความสามารถในการขับย้อนกลับ อินเทอร์เฟซ | QDD, harmonic drive, planetary roller screw, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. ฟิลด์บัสเรียลไทม์และพลังงาน** | ลูปควบคุมข้อต่อแบบกำหนดเวลาได้ 1 kHz+ | **EtherCAT** (ทั้งตัว), **CAN-FD** (`ISO 11898-1`, มือกล/โหนด), บัสไฟ 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. รูปแบบจลนศาสตร์และฟิสิกส์** | คำอธิบายซิมูเลชันและดิจิทัลทวิน | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. มิดเดิลแวร์รันไทม์** | การสื่อสารระหว่างโหนดและการแยกชั้นฮาร์ดแวร์ | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ แบบไม่พึ่งพา ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. การเคลื่อนที่และ WBC** | การทรงตัว การกู้คืนสมดุลจากแรงกระแทก การติดตามการเคลื่อนไหว | ZMP, Convex MPC + QP WBC, parallel RL sim-to-real, teleop/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | แปลงคำสั่งภาพและภาษาเป็นการกระทำแบบต่อเนื่อง | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. การบันทึกข้อมูลและรูปแบบชุดข้อมูล** | การบันทึกข้อมูลหลายรูปแบบและการเทรนข้ามรูปร่างหุ่นยนต์ | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
