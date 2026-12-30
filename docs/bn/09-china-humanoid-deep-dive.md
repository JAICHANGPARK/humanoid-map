# 09. চীন হিউম্যানয়েড রোবটিক্স ইকোসিস্টেম গভীর বিশ্লেষণ

> **স্ন্যাপশট (`as_of_date`)**: `2026-12-30`  
> **প্রাথমিক ডেটা**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. নির্বাহী সারসংক্ষেপ: গবেষণা, BOM এবং ব্যাপক-উৎপাদন ত্রয়ী

এই অ্যাটলাসে ট্র্যাক করা সমস্ত 92টি দেশের মধ্যে, **চীন (`CN`)** এবং **যুক্তরাষ্ট্র (`US`)** একটি স্পষ্ট বৈশ্বিক দ্বৈত আধিপত্য (`Tier 1 Leader`) গঠন করেছে। **ট্র্যাক করা রোবট প্ল্যাটফর্ম (49), অভ্যন্তরীণ সাপ্লাই-চেইন প্রতিষ্ঠান (29), ম্যাপ করা প্রতিষ্ঠান (107) এবং হিউম্যানয়েড/লোকোমোশন/ম্যানিপুলেশন গবেষণাপত্রের সংখ্যায়** চীন বিশ্বব্যাপী শীর্ষে রয়েছে। যুক্তরাষ্ট্র শীর্ষে রয়েছে **ট্র্যাক করা মূলধন ($10.10B বনাম $7.30B)**, **VLA ফাউন্ডেশন-মডেল গবেষণাপত্র (30,669 বনাম 26,566)** এবং **ওপেন-সোর্স রিপোজিটরিতে (114 বনাম 88)**।

| মূল মেট্রিক (2020 থেকে 2026) | চীন (CN) | যুক্তরাষ্ট্র (US) | কোরিয়া (KR) | জাপান (JP) | জার্মানি (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| হিউম্যানয়েড গবেষণাপত্র | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| লোকোমোশন গবেষণাপত্র | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| ম্যানিপুলেশন গবেষণাপত্র | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| VLA এবং এমবডিড AI গবেষণাপত্র | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| ম্যাপ করা বিশ্ববিদ্যালয় ও ল্যাব | **107** | 103 | 13 | 31 | 21 |
| ট্র্যাক করা রোবট প্ল্যাটফর্ম | **49** | 32 | 15 | 14 | 5 |
| ট্র্যাক করা OEM এবং ডেভেলপার | **33** | 26 | 13 | 14 | 5 |
| মূল BOM সাপ্লাই-চেইন প্রতিষ্ঠান | **29** | 13 | 11 | 9 | 9 |
| ওপেন-সোর্স রিপোজিটরি | 88 | **114** | 5 | 4 | 7 |
| নীতিমালা ও মানদণ্ড | **9** | 7 | 5 | 3 | 2 |
| ট্র্যাক করা অর্থায়ন রাউন্ড | **34** | 29 | 8 | 4 | 4 |
| ট্র্যাক করা অর্থায়ন (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. চীনের 49টি প্ল্যাটফর্মের 88% চারটি আঞ্চলিক ক্লাস্টারে অবস্থিত

![চীনের 49টি ট্র্যাক করা হিউম্যানয়েড প্ল্যাটফর্মের 88% চারটি আঞ্চলিক ক্লাস্টারে অবস্থিত](visuals/03_china_four_cluster_architecture.png)
*উৎস: Global Humanoid Atlas রিপোজিটরি (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), 2026-12-30 অনুযায়ী।*

| ক্লাস্টার | প্ল্যাটফর্ম | ভূমিকা | মূল কেন্দ্র ও সরকারি অবকাঠামো | প্রধান OEM এবং সরবরাহকারী |
| :--- | ---: | :--- | :--- | :--- |
| **শেনজেন** (Nanshan) | 15 | ব্যাপক উৎপাদন ও BOM উপত্যকা | $1.4B AI ও রোবটিক্স তহবিল, Shenzhen Embodied AI Plan (2025 থেকে 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **বেইজিং** (E-Town ও Haidian) | 11 | মানদণ্ড ও বিশ্ববিদ্যালয় স্পিনআউট | X-Humanoid (Tiangong), $1.4B Beijing Robotics Fund, Half-Marathon ও World Humanoid Games | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **হ্যাংজু** (Zhejiang) | 9 | বাজার-নেতৃত্বাধীন ব্যয় বিপ্লব | Zhejiang University, Zhejiang Humanoid Plan (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **সাংহাই** (Zhangjiang) | 8 | বিচিত্র প্রশিক্ষণ ডেটা ও VLA | OpenLoong/Qinglong, 5,000 m² বিচিত্র প্রশিক্ষণ ক্ষেত্র (~100টি রোবট), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 থেকে GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **উদীয়মান হাব** | 6 | EV ক্রসওভার ও রিডিউসার | USTC (হেফেই), HIT (হারবিন), Anhui EV পরিকল্পনা | XPeng IRON, GAC GoMate (গুয়াংজু), MagicLab এবং Leaderdrive (সুঝৌ), Chery Mornine (উহু), HIT (হারবিন) |

## 3. শীর্ষ 15টি চীনা বিশ্ববিদ্যালয় এবং ল্যাব (OpenAlex 2020 থেকে 2026)

| র‍্যাঙ্ক | প্রতিষ্ঠান (OpenAlex ID) | শহর | হিউম্যানয়েড | লোকোমোশন | ম্যানিপুলেশন | VLA | সাইটেশন |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | বেইজিং | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | সাংহাই | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | হ্যাংজু | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | বেইজিং | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | বেইজিং | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | হারবিন | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | বেইজিং | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | বেইজিং | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | সাংহাই | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | বেইজিং | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | হেফেই | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | সাংহাই | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | উহান | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | গুয়াংজু | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | বেইজিং | 264 | 129 | 864 | 869 | 983,676 |

## 4. প্ল্যাটফর্মের স্তর এবং EV OEM ক্রসওভার (49টি চীনা প্ল্যাটফর্ম)

- **পর্যায়ের মিশ্রণ**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2। ফর্ম ফ্যাক্টর: 38টি দ্বিপদ, 7টি চাকাযুক্ত, 4টি চতুষ্পদ।
- **টিয়ার 1 পরিমাণ ও মূল্য বিঘ্নকারী**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, যা NIO/BYD/Zeekr/Geely/Audi-FAW জুড়ে স্থাপিত)।
- **টিয়ার 2 এমবডিড AI স্টার্টআপ**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**।
- **টিয়ার 3 EV OEM ক্রসওভার**: **XPeng IRON** (76 DOF, $6.3B মূল্যায়নে $900M স্পিন-আউট), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**।
- **টিয়ার 4 রাষ্ট্রীয় ওপেন রেফারেন্স প্ল্যাটফর্ম**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (সাংহাই, 40 kg পেলোড, ওপেন সোর্স)।

## 5. উল্লম্ব BOM সাপ্লাই চেইন এবং ব্যয় হ্রাস (29টি চীনা সরবরাহকারী)

![অ্যাকচুয়েটর এবং দক্ষ হাত হিউম্যানয়েড হার্ডওয়্যার BOM-এর 73% প্রতিনিধিত্ব করে](visuals/01_humanoid_bom_cutaway.png)
*উৎস: Global Humanoid Atlas সাপ্লাই-চেইন সংশ্লেষণ (`data/supply_chain.json`, বিশ্বব্যাপী 91টির মধ্যে 29টি চীনা সরবরাহকারী)।*

চীন প্রতিটি BOM স্তরে টিয়ার 1 এবং টিয়ার 2 দেশীয় চ্যাম্পিয়ন বজায় রেখেছে: হারমোনিক ও RV রিডিউসার (**Leaderdrive**, **Shuanghuan**, **Laifual**), প্ল্যানেটারি রোলার স্ক্রু ও লিনিয়ার অ্যাকচুয়েটর (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), কোরলেস/ফ্রেমলেস মোটর (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), দক্ষ হাত (**Inspire Robots**, **BrainCo**, **Linkerbot**), স্পর্শকাতর ও F/T সেন্সর (**PaXini**, **Keli**), 3D LiDAR ও ভিশন (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), রোবটিক্স সিলিকন (**D-Robotics**, **Black Sesame**) এবং ব্যাটারি (**CATL**, **EVE Energy**)।

## 6. শীর্ষস্থানীয় চীনা ওপেন-সোর্স এমবডিড AI রিপোজিটরি (88টি ট্র্যাক করা)

বাস্তব হার্ডওয়্যার এবং ল্যাবের সাথে সরাসরি যুক্ত মূল রিপোগুলোর মধ্যে রয়েছে [`taichi`](https://github.com/taichi-dev/taichi) (28.5k স্টার), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k), এবং [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k)।

## 7. মূলধন কাঠামো, 2028 জাতীয় মানদণ্ড এবং ভূ-রাজনীতি

- **রাষ্ট্রীয় গাইডেন্স তহবিল (~$2.94B, ট্র্যাক করা $7.30B-এর 40%)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M)।
- **বেসরকারি মেগা রাউন্ড এবং IPO**: XPeng IRON ($900M / $6.3B মূল্যায়ন), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), পাশাপাশি **UBTECH** (9880), **RoboSense** (2498), এবং **Dobot** (2432)-এর HKEX IPO।
- **মানদণ্ড ও নিয়ন্ত্রণ**: MIIT 2023 Guiding Opinions **2026 থেকে 2028 মানদণ্ড ব্যবস্থায় (SAC/TC591-এর অধীনে 100+ জাতীয় মানদণ্ড)** রূপান্তরিত হয়েছে, যা মডুলারিটি, নিরাপত্তা, মেশিনের পরিচয় প্রকাশ এবং আবেগ-মোড অফ সুইচের পাশাপাশি পা-যুক্ত লোকোমোশন হার্ডওয়্যারের ওপর 2026 সালের লক্ষ্যযুক্ত রপ্তানি নিয়ন্ত্রণকে অন্তর্ভুক্ত করে।

## 8. উৎস এবং লাইসেন্স

রিপোজিটরি JSON (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) এবং GitHub পাবলিক রিপোজিটরি মেটাডেটা থেকে ডেটা সংগৃহীত। অ্যাট্রিবিউশন শর্তাবলির জন্য `.licenses/` বিজ্ঞপ্তি দেখুন।
