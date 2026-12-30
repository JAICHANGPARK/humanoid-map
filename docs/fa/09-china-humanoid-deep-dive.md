# 09. بررسی عمیق منظومه رباتیک انسان‌نمای چین

> **تصویر وضعیت (`as_of_date`)**: `2026-12-30`  
> **داده‌های اصلی**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. خلاصه مدیریتی: سه‌گانه پژوهش، BOM و تولید انبوه

در میان همه 92 کشور ردیابی‌شده در این اطلس، **چین (`CN`)** و **ایالات متحده (`US`)** یک دوقطبی جهانی آشکار (`Tier 1 Leader`) تشکیل می‌دهند. چین در سطح جهان در **پلتفرم‌های ربات ردیابی‌شده (49)، شرکت‌های زنجیره تأمین داخلی (29)، نهادهای نگاشت‌شده (107) و حجم مقالات انسان‌نما/جابه‌جایی/دست‌کاری** پیشتاز است. ایالات متحده در **سرمایه ردیابی‌شده ($10.10B در برابر $7.30B)، مقالات مدل‌های بنیادی VLA (30,669 در برابر 26,566) و مخازن متن‌باز (114 در برابر 88)** پیشتاز است.

| شاخص کلیدی (2020 تا 2026) | چین (CN) | آمریکا (US) | کره (KR) | ژاپن (JP) | آلمان (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| مقالات انسان‌نما | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| مقالات جابه‌جایی | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| مقالات دست‌کاری | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| مقالات VLA و هوش مصنوعی تجسم‌یافته | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| دانشگاه‌ها و آزمایشگاه‌های نگاشت‌شده | **107** | 103 | 13 | 31 | 21 |
| پلتفرم‌های ربات ردیابی‌شده | **49** | 32 | 15 | 14 | 5 |
| سازندگان (OEM) و توسعه‌دهندگان ردیابی‌شده | **33** | 26 | 13 | 14 | 5 |
| شرکت‌های اصلی زنجیره تأمین BOM | **29** | 13 | 11 | 9 | 9 |
| مخازن متن‌باز | 88 | **114** | 5 | 4 | 7 |
| سیاست‌ها و استانداردها | **9** | 7 | 5 | 3 | 2 |
| دورهای تأمین مالی ردیابی‌شده | **34** | 29 | 8 | 4 | 4 |
| تأمین مالی ردیابی‌شده (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. چهار خوشه منطقه‌ای 88% از 49 پلتفرم چین را تشکیل می‌دهند

![چهار خوشه منطقه‌ای 88% از 49 پلتفرم انسان‌نمای ردیابی‌شده چین را تشکیل می‌دهند](visuals/03_china_four_cluster_architecture.png)
*منابع: مخزن Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`)، به‌تاریخ 2026-12-30.*

| خوشه | پلتفرم‌ها | نقش | لنگرگاه‌ها و زیرساخت عمومی | سازندگان (OEM) و تأمین‌کنندگان کلیدی |
| :--- | ---: | :--- | :--- | :--- |
| **شنژن** (Nanshan) | 15 | دره تولید انبوه و BOM | صندوق $1.4B هوش مصنوعی و رباتیک، برنامه Embodied AI شنژن (2025 تا 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **پکن** (E-Town و Haidian) | 11 | استانداردها و شرکت‌های منشعب از دانشگاه‌ها | X-Humanoid (Tiangong)، صندوق رباتیک $1.4B پکن، نیمه‌ماراتن و بازی‌های جهانی انسان‌نما | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **هانگژو** (Zhejiang) | 9 | تحول قیمتی بازارمحور | دانشگاه Zhejiang University، برنامه ربات انسان‌نمای ژجیانگ (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **شانگهای** (Zhangjiang) | 8 | داده‌های آموزشی ناهمگن و VLA | OpenLoong/Qinglong، زمین آموزش ناهمگن 5,000 m² (~100 ربات)، Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 تا GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **مراکز نوظهور** | 6 | ورود خودروسازان برقی و کاهنده‌ها | USTC (هفی)، HIT (هاربین)، برنامه خودروی برقی آنهویی | XPeng IRON, GAC GoMate (گوانگژو)، MagicLab و Leaderdrive (سوژو)، Chery Mornine (ووهو)، HIT (هاربین) |

## 3. 15 دانشگاه و آزمایشگاه برتر چین (OpenAlex 2020 تا 2026)

| رتبه | نهاد (شناسه OpenAlex) | شهر | انسان‌نما | جابه‌جایی | دست‌کاری | VLA | استنادات |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | پکن | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | شانگهای | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | هانگژو | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | پکن | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | پکن | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | هاربین | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | پکن | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | پکن | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | شانگهای | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | پکن | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | هفی | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | شانگهای | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | ووهان | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | گوانگژو | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | پکن | 264 | 129 | 864 | 869 | 983,676 |

## 4. رده‌های پلتفرم و ورود خودروسازان برقی (49 پلتفرم چینی)

- **ترکیب مراحل بلوغ**: `commercial` (23)، `pilot` (18)، `rd` (6)، `historical` (2). پیکربندی‌ها: 38 دوپا، 7 چرخ‌دار، 4 چهارپا.
- **رده 1: تحول‌آفرینان حجم و قیمت**: **Unitree** (`R1` $5,900+، `G1` $16,000+، `H2` $29,900+)، **AgiBot** (`A2/G1`، `Lingxi X1/X2`)، **UBTECH** (`Walker S1/S2`، HKEX:9880، مستقر در کارخانه‌های NIO/BYD/Zeekr/Geely/Audi-FAW).
- **رده 2: استارتاپ‌های هوش مصنوعی تجسم‌یافته**: **Galbot** (`G1`)، **RobotEra** (`STAR1/L7/Q5`)، **LimX** (`TRON 1`، `CL-2`، `Oli`)، **EngineAI** (`SA01`، `PM01` ~$12k، `SE01/T800`)، **Booster** (`T1/K1`)، **Fourier** (`GR-1/GR-2/GR-3`)، **Kepler** (`K2`)، **Leju** (`Kuavo`)، **Dobot** (`Atom`)، **Noetix**، **MagicLab**، **Astribot**.
- **رده 3: ورود خودروسازان برقی (EV OEMs)**: **XPeng IRON** (76 DOF، انشعاب $900M با ارزش‌گذاری $6.3B)، **GAC GoMate**، **Chery Mornine**، **Xiaomi CyberOne**.
- **رده 4: پلتفرم‌های مرجع باز دولتی**: **Tiangong / Tiangong Ultra** (پکن X-Humanoid)، **Qinglong / OpenLoong** (شانگهای، ظرفیت بار 40 kg، متن‌باز).

## 5. زنجیره تأمین عمودی BOM و افت شدید هزینه (29 تأمین‌کننده چینی)

![عملگرها و دست‌های چابک 73% از BOM سخت‌افزار ربات انسان‌نما را تشکیل می‌دهند](visuals/01_humanoid_bom_cutaway.png)
*منابع: ترکیب زنجیره تأمین Global Humanoid Atlas (`data/supply_chain.json`، 29 تأمین‌کننده چینی در میان 91 تأمین‌کننده جهانی).*

چین در هر لایه از BOM قهرمانان داخلی رده 1 و رده 2 دارد: کاهنده‌های هارمونیک و RV (**Leaderdrive**، **Shuanghuan**، **Laifual**)، پیچ‌های رولر سیاره‌ای و عملگرهای خطی (**Sanhua**، **Tuopu**، **Hengli**، **Best Precision**، **Nanjing Craft**، **Wuzhou Xinchun**)، موتورهای بدون هسته و بدون فریم (**Moons'**، **Zhaowei**، **Inovance**، **Kinco**، **MyActuator**، **CubeMars**، **RobStride**)، دست‌های چابک (**Inspire Robots**، **BrainCo**، **Linkerbot**)، حسگرهای لمسی و نیرو/گشتاور F/T (**PaXini**، **Keli**)، لیدار سه‌بعدی و بینایی (**Hesai**، **RoboSense**، **Livox**، **Orbbec**)، تراشه‌های رباتیک (**D-Robotics**، **Black Sesame**) و باتری‌ها (**CATL**، **EVE Energy**).

## 6. مخازن متن‌باز پیشرو چین در حوزه هوش مصنوعی تجسم‌یافته (88 مخزن ردیابی‌شده)

مخازن کلیدی متصل به سخت‌افزار واقعی و آزمایشگاه‌ها عبارت‌اند از [`taichi`](https://github.com/taichi-dev/taichi) (28.5k ستاره)، [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k)، [`RLinf`](https://github.com/RLinf/RLinf) (5.9k)، [`starVLA`](https://github.com/starVLA/starVLA) (4.1k)، [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k)، [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k)، [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k)، [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k)، [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) و [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. ساختار سرمایه، استانداردهای ملی 2028 و ژئوپلیتیک

- **صندوق‌های هدایت دولتی (~$2.94B، 40% از $7.30B ردیابی‌شده)**: صندوق رباتیک پکن ($1.4B)، صندوق هوش مصنوعی و رباتیک شنژن ($1.4B)، صندوق هوش مصنوعی تجسم‌یافته شانگهای ($140M).
- **مگا-راندهای خصوصی و عرضه‌های اولیه (IPO)**: XPeng IRON ($900M / ارزش‌گذاری $6.3B)، Galbot ($350M + $300M)، LimX ($200M + $200M / $2.1B)، RobotEra ($200M + $140M)، EngineAI ($200M / $1.45B)، AgiBot ($200M / $2.0B)، Leju ($200M)، Unitree ($140M)، به همراه عرضه‌های اولیه در بورس HKEX برای **UBTECH** (9880)، **RoboSense** (2498) و **Dobot** (2432).
- **استانداردها و کنترل‌ها**: رهنمودهای 2023 وزارت MIIT به **نظام استانداردهای 2026 تا 2028 (بیش از 100+ استاندارد ملی تحت کمیته SAC/TC591)** منجر شد که ماژولار بودن، ایمنی، افشای هویت ماشینی و کلیدهای قطع حالت احساسی را در بر می‌گیرد، در کنار کنترل‌های صادراتی هدفمند سال 2026 بر سخت‌افزارهای جابه‌جایی پادار.

## 8. منابع و مجوزها

داده‌ها از فایل‌های JSON مخزن (`data/*.json`)، [OpenAlex API](https://openalex.org/) (CC0)، [arXiv API](https://arxiv.org/) و فراداده مخازن عمومی GitHub استخراج شده‌اند. برای شرایط انتساب، اطلاعیه‌های `.licenses/` را ببینید.
