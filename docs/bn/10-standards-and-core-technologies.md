# 10. হিউম্যানয়েড সাধারণ মানদণ্ড, চীনের ওপেন-সোর্স প্ল্যাটফর্ম ও মূল প্রযুক্তি স্ট্যাক

> `as_of_date`: `2026-12-30`
> সংযুক্ত ডেটাসেট: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

এই প্রতিবেদনে (1) চীনের 2026 সালের জাতীয় ও শিল্প পর্যায়ের হিউম্যানয়েড মানদণ্ড (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) চীনের প্রধান ওপেন-সোর্স হিউম্যানয়েড রেফারেন্স প্ল্যাটফর্ম (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) আন্তর্জাতিক নিরাপত্তা ও আন্তঃকার্যকারিতা মানদণ্ড (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), এবং (4) হার্ডওয়্যার অ্যাকচুয়েটর থেকে Physical AI পর্যন্ত **7-স্তরের হিউম্যানয়েড সাধারণ প্রযুক্তি স্ট্যাক** একত্রিত করা হয়েছে।

---

## 1. চীনের হিউম্যানয়েড সাধারণ মানদণ্ড (`MIIT/TC8` · `HEIS 2026`)

Ministry of Industry and Information Technology (MIIT), SAMR/SAC এবং **Humanoid Robot and Embodied Intelligence Standardization Technical Committee (`MIIT/TC8`)**-এর নেতৃত্বে চীন বিশ্বের প্রথম পূর্ণাঙ্গ জাতীয় হিউম্যানয়েড মানদণ্ড কর্মসূচি বাস্তবায়ন করছে। **`HEIS 2026`** কাঠামোর লক্ষ্য হলো ছয়টি স্তম্ভ জুড়ে **2028 সালের মধ্যে 100+ মূল মানদণ্ড** প্রণয়ন করা:

1. **মৌলিক সাধারণতা (Basic Commonality)**: পরিভাষা, অনন্য ডিজিটাল শনাক্তকারী এবং কোডিং নিয়মাবলি
2. **মস্তিষ্ক-সদৃশ ও বুদ্ধিমান কম্পিউটিং**: সেরিব্রাম/সেরিবেলাম AI আর্কিটেকচার, প্রশিক্ষণ পাইপলাইন এবং ডেটা লাইফসাইকেল
3. **অঙ্গ-প্রত্যঙ্গ ও উপাদান**: সমন্বিত বৈদ্যুতিক জয়েন্ট, ডেক্সটারাস হ্যান্ড (নিপুণ হাত), কাঠামোগত মডিউল এবং ইন্টারফেস
4. **সম্পূর্ণ মেশিন ও সিস্টেম**: ইন্টিগ্রেশন প্রোটোকল, পরিবেশগত অভিযোজনযোগ্যতা এবং সিমুলেশন/মাঠ পর্যায়ের মূল্যায়ন
5. **প্রয়োগের ক্ষেত্র**: কাঠামোগত ও আধা-কাঠামোগত মোতায়েন নিয়মাবলি (উৎপাদন, লজিস্টিকস, সেবা-শুশ্রূষা, সার্ভিস)
6. **নিরাপত্তা ও নৈতিকতা**: সংঘর্ষ নিরাপত্তা, সাইবার নিরাপত্তা, মেশিনের পরিচয় প্রকাশ এবং মানসিক নির্ভরতা সুরক্ষা ব্যবস্থা

| মানদণ্ড | স্তর | পরিধি | ব্যবহারিক প্রভাব |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | জাতীয় | সিমুলেশন টেস্টিং প্ল্যাটফর্ম | ভৌত মোতায়েনের আগে ভার্চুয়াল যাচাইকরণকে মানসম্মত করে |
| **`GB/T 48317` সিরিজ** | জাতীয় | হিউম্যানয়েডের সাধারণ, পারসেপশন, পরিকল্পনা, মোশন কন্ট্রোল এবং ম্যানিপুলেশন প্রয়োজনীয়তা | সমন্বিত সিস্টেম-স্তরের প্রযুক্তিগত ভিত্তি |
| **`SJ/T 12353`** | শিল্প | ভৌত প্রশিক্ষণ কেন্দ্র নির্মাণ | ডেটা সংগ্রহ কেন্দ্রের লেআউট মানসম্মত করে (যেমন, Shanghai) |
| **`SJ/T 12354`** | শিল্প | Embodied AI প্রশিক্ষণ ডেটা ব্যবস্থাপনা | ডেটা সংগ্রহ, পরিচ্ছন্নকরণ, লেবেলিং এবং লাইফসাইকেল নিরাপত্তা নিয়ন্ত্রণ করে |
| **`SJ/T 12355`** | শিল্প | **বুদ্ধিমত্তা গ্রেডিং (`L0–L5`)** | 4-অক্ষের রাডার প্রোফাইলের (পারসেপশন, সিদ্ধান্ত, সম্পাদন, সহযোগিতা) মাধ্যমে L0 (প্রিসেট) থেকে L5 (স্ব-বিকশিত স্বায়ত্তশাসন) মূল্যায়ন করে |
| **`SJ/T 12356`** | শিল্প | সমন্বিত ইলেকট্রিক-ড্রাইভ জয়েন্ট | যান্ত্রিক/যোগাযোগ ইন্টারফেস, EMC এবং নিরাপত্তা পরীক্ষা পদ্ধতির সমন্বয় করে |
| **`SJ/T 12357`** | শিল্প | বহু-আঙুলযুক্ত ডেক্সটারাস হ্যান্ড | অভিন্ন গ্রিপ ফোর্স, কন্ট্রোল ইন্টারফেস, ফিডব্যাক এবং পেলোড মেট্রিক্স নির্ধারণ করে |

আনুষ্ঠানিক সূত্র: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. চীনের ওপেন-সোর্স হিউম্যানয়েড রেফারেন্স প্ল্যাটফর্ম

| প্ল্যাটফর্ম (সংস্থা / শহর) | ধরন | প্রধান ওপেন রিপোজিটরি | প্রযুক্তিগত বৈশিষ্ট্য |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | জাতীয় ওপেন প্ল্যাটফর্ম (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | পূর্ণ-আকারের CAD/ম্যানুয়াল, **ROS-মুক্ত হালকা C++ কন্ট্রোল** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | জাতীয় ওপেন প্ল্যাটফর্ম | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | বৈদ্যুতিক হিউম্যানয়েড URDF/ডকুমেন্টেশন, **IsaacLab RL + MuJoCo sim-to-sim**, `XR-1` ক্রস-এমবডিমেন্ট VLA, **RoboMIND** বেঞ্চমার্ক |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | বাণিজ্যিক ওপেন-সোর্স স্ট্যাক | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | সম্পূর্ণ BOM, STEP/CAD, অ্যাসেম্বলি SOP, **`AimRT`** C++ মিডলওয়্যার (ROS 2/gRPC/HTTP), `AgiBot World` ট্র্যাজেক্টরি কর্পাস |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | কার্যত গবেষণা হার্ডওয়্যার মানদণ্ড | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | CycloneDDS SDK এবং MuJoCo/IsaacLab প্রশিক্ষণ পাইপলাইনের সাথে যুক্ত সাশ্রয়ী G1/H1/R1 প্ল্যাটফর্ম |

---

## 3. বৈশ্বিক নিরাপত্তা, নৈতিকতা ও আন্তঃকার্যকারিতা মানদণ্ড

### 3.1 কেন প্রচলিত `STO` হিউম্যানয়েডের জন্য পর্যাপ্ত নয়
স্ট্যাটিক্যালি স্থিতিশীল ইন্ডাস্ট্রিয়াল আর্ম বা চাকাযুক্ত AMR-এ **`STO (Safe Torque Off)`**-এর মাধ্যমে মোটর টর্ক বিচ্ছিন্ন করলে মেশিন নিরাপদে থেমে যায়। কিন্তু 40–90 kg ওজনের **ডায়নামিক্যালি স্থিতিশীল হিউম্যানয়েডে** হঠাৎ টর্ক সরিয়ে নিলে অনিয়ন্ত্রিত পতন এবং গতিশক্তিজনিত আঘাতের ঝুঁকি তৈরি হয়। তাই **`ISO 25785-1`**-এর মতো উদীয়মান মানদণ্ডগুলোতে **Safe Active Damping**, নিয়ন্ত্রিত হাঁটু গেড়ে বসা/পার্কিং রূপান্তর, **পতন-অঞ্চল পৃথকীকরণ দূরত্ব (fall-zone separation distances)**, ডুয়াল এনকোডার এবং ফেইল-সেফ মেকানিক্যাল ব্রেকের ওপর গুরুত্ব দেওয়া হয়েছে।

| মানদণ্ড / কাঠামো | সংস্থা / অঞ্চল | অবস্থা | মূল কেন্দ্রবিন্দু |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Parts 1 & 2) | ISO/TC 299 (বৈশ্বিক) | প্রকাশিত (2025) | প্রয়োগ-নিরাপত্তা নীতি, `ISO/TS 15066` কোবট সীমা অন্তর্ভুক্ত করে এবং সাইবার নিরাপত্তা প্রয়োজনীয়তা যোগ করে |
| **`ISO 25785-1`** | ISO/TC 299 (বৈশ্বিক) | খসড়া (CD) | ডায়নামিক্যালি স্থিতিশীল ইন্ডাস্ট্রিয়াল মোবাইল রোবট (সক্রিয় স্থিতিশীলতা, পতন অঞ্চল, পতনের ঝুঁকি) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (বৈশ্বিক) | প্রকাশিত | কন্ট্রোল PL, ফাংশনাল সেফটি (SIL) এবং রোবট সাইবার নিরাপত্তা |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | প্রকাশিত | US ইন্ডাস্ট্রিয়াল রোবট নিরাপত্তা এবং বাণিজ্যিক AMR বৈদ্যুতিক/ব্যাটারি/ফাংশনাল নিরাপত্তা |
| **Machinery Regulation `(EU) 2023/1230` এবং EU AI Act** | European Union | বাধ্যতামূলক Jan 2027 | AI নিরাপত্তা ফাংশন এবং সাইবার নিরাপত্তার জন্য বাধ্যতামূলক কনফর্মিটি মূল্যায়ন |
| **`IEEE 1872 / 1872.1` ও `7000` সিরিজ** | IEEE SA (বৈশ্বিক) | প্রকাশিত | রোবট টাস্ক রিপ্রেজেন্টেশন অন্টোলজি এবং নৈতিকভাবে সামঞ্জস্যপূর্ণ সিস্টেম ডিজাইন |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | প্রকাশিত | মাল্টি-ভেন্ডর ফ্লিট আন্তঃকার্যকারিতা (দরজা, লিফট, ট্র্যাফিক, চার্জিং) |

---

## 4. 7-স্তরের হিউম্যানয়েড মূল প্রযুক্তিগত স্ট্যাক

| স্তর | দায়িত্ব | প্রধান মানদণ্ড / প্রযুক্তি | এই অ্যাটলাসে ওপেন-সোর্স উদাহরণ |
| :---: | :--- | :--- | :--- |
| **L1. অ্যাকচুয়েটর ও মেকানিক্যাল** | টর্ক ডেনসিটি, ব্যাকড্রাইভেবিলিটি, ইন্টারফেস | QDD, হারমোনিক ড্রাইভ, প্ল্যানেটারি রোলার স্ক্রু, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. রিয়েল-টাইম ফিল্ডবাস ও পাওয়ার** | 1 kHz+ ডিটারমিনিস্টিক জয়েন্ট কন্ট্রোল লুপ | **EtherCAT** (সম্পূর্ণ বডি), **CAN-FD** (`ISO 11898-1`, হাত/নোড), 48–72V বাস | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. কাইনেম্যাটিক ও ফিজিক্স ফরম্যাট** | সিমুলেশন ও ডিজিটাল টুইন বিবরণ | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. রানটাইম মিডলওয়্যার** | আন্তঃ-নোড মেসেজিং ও হার্ডওয়্যার অ্যাবস্ট্রাকশন | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, ROS-মুক্ত C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. লোকোমোশন ও WBC** | ভারসাম্য, ইমপ্যাক্ট রিকভারি, মোশন ট্র্যাকিং | ZMP, Convex MPC + QP WBC, প্যারালাল RL sim-to-real, টেলিকপ/রিটার্গেটিং | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | ভিশন-ল্যাঙ্গুয়েজ নির্দেশনা থেকে ধারাবাহিক অ্যাকশন | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. লগিং ও ডেটাসেট ফরম্যাট** | মাল্টিমডাল রেকর্ডিং ও ক্রস-এমবডিমেন্ট প্রশিক্ষণ | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
