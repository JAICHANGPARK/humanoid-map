# 10. استانداردهای مشترک ربات‌های انسان‌نما، پلتفرم‌های متن‌باز چین و پشته فناوری هسته‌ای

> `as_of_date`: `2026-12-30`
> مجموعه داده‌های مرتبط: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

این گزارش موارد زیر را یکپارچه می‌کند: (1) استانداردهای ملی و صنعتی ربات‌های انسان‌نمای چین در سال 2026 (`MIIT/TC8 · HEIS 2026`، `GB/T`، `SJ/T`)، (2) پلتفرم‌های مرجع متن‌باز شاخص چین در حوزه ربات‌های انسان‌نما (`OpenLoong`، `Tiangong/TienKung`، `AgiBot Lingxi X1`)، (3) استانداردهای بین‌المللی ایمنی و قابلیت همکاری (`ISO 25785-1`، `ISO 10218:2025`، `ANSI/UL`، `EU 2023/1230`، `IEEE`، `Open-RMF`)، و (4) **پشته فناوری مشترک 7 لایه ربات‌های انسان‌نما** از عملگرهای سخت‌افزاری تا هوش مصنوعی فیزیکی.

---

## 1. استانداردهای مشترک ربات‌های انسان‌نمای چین (`MIIT/TC8` · `HEIS 2026`)

چین به رهبری وزارت صنعت و فناوری اطلاعات (MIIT)، سازمان SAMR/SAC و **کمیته فنی استانداردسازی ربات‌های انسان‌نما و هوش تجسم‌یافته (`MIIT/TC8`)**، نخستین برنامه استانداردهای ملی تمام‌پشته (full-stack) جهان را برای ربات‌های انسان‌نما اجرا می‌کند. چارچوب **`HEIS 2026`** هدف‌گذاری کرده است تا **100+ استاندارد کلیدی تا سال 2028** را در شش رکن تدوین کند:

1. **عمومیت‌های پایه**: واژه‌شناسی، شناسه‌های دیجیتال یکتا و قواعد کدگذاری
2. **محاسبات مغزمانند و هوشمند**: معماری‌های هوش مصنوعی مخ/مخچه، خط‌لوله‌های آموزش و چرخه عمر داده
3. **اندام‌ها و اجزا**: مفاصل الکتریکی یکپارچه، دست‌های چابک، ماژول‌های ساختاری و رابط‌ها
4. **ماشین‌ها و سامانه‌های کامل**: پروتکل‌های یکپارچه‌سازی، انطباق‌پذیری محیطی و ارزیابی شبیه‌سازی/میدانی
5. **سناریوهای کاربردی**: قواعد استقرار ساخت‌یافته و نیمه‌ساخت‌یافته (تولید، لجستیک، مراقبت، خدمات)
6. **ایمنی و اخلاق**: ایمنی برخورد، امنیت سایبری، افشای هویت ماشین و تدابیر حفاظتی در برابر وابستگی عاطفی

| استاندارد | سطح | دامنه | اثر عملی |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | ملی | پلتفرم‌های آزمون شبیه‌سازی | استانداردسازی اعتبارسنجی مجازی پیش از استقرار فیزیکی |
| **سری `GB/T 48317`** | ملی | الزامات عمومی، ادراک، برنامه‌ریزی، کنترل حرکت و دست‌کاری ربات‌های انسان‌نما | مبنای فنی مشترک در سطح سامانه |
| **`SJ/T 12353`** | صنعتی | ساخت سایت‌های آموزش فیزیکی | استانداردسازی چیدمان مراکز جمع‌آوری داده (برای مثال، Shanghai) |
| **`SJ/T 12354`** | صنعتی | مدیریت داده‌های آموزش هوش مصنوعی تجسم‌یافته | حاکمیت بر جمع‌آوری، پاک‌سازی، برچسب‌گذاری و امنیت چرخه عمر |
| **`SJ/T 12355`** | صنعتی | **رتبه‌بندی هوشمندی (`L0–L5`)** | ارزیابی از L0 (ازپیش‌تنظیم‌شده) تا L5 (خودمختاری خودتکاملی) از طریق پروفایل راداری 4 محوره (ادراک، تصمیم‌گیری، اجرا، همکاری) |
| **`SJ/T 12356`** | صنعتی | مفاصل محرک الکتریکی یکپارچه | هم‌سازسازی رابط‌های مکانیکی/ارتباطی، EMC و روش‌های آزمون ایمنی |
| **`SJ/T 12357`** | صنعتی | دست‌های چابک چندانگشتی | تعریف سنجه‌های مشترک نیروی گرفتن، رابط کنترل، بازخورد و بار قابل حمل |

منابع رسمی: [State Council of China](https://english.www.gov.cn/)، [MIIT](https://www.miit.gov.cn/)، [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. پلتفرم‌های مرجع متن‌باز ربات‌های انسان‌نمای چین

| پلتفرم (سازمان / شهر) | نوع | مخازن باز کلیدی | نکات فنی برجسته |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | پلتفرم باز ملی (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | فایل‌های CAD و دفترچه‌های راهنما در مقیاس کامل، **کنترل سبک C++ بدون ROS** (EtherCAT)، کنترل MPC/WBC (MuJoCo/Pinocchio)، یادگیری تقویتی در Isaac Gym |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | پلتفرم باز ملی | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | فایل‌های URDF و مستندات ربات انسان‌نمای الکتریکی، **یادگیری تقویتی IsaacLab + انتقال شبیه‌سازی به شبیه‌سازی MuJoCo**، مدل VLA بین‌جسمی `XR-1`، معیار **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | پشته متن‌باز تجاری | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | فهرست کامل قطعات (BOM)، فایل‌های STEP/CAD، دستورالعمل‌های مونتاژ (SOP)، میان‌افزار C++ **`AimRT`** (ROS 2/gRPC/HTTP)، پیکره مسیر `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | استاندارد عملی سخت‌افزار پژوهشی | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | پلتفرم‌های مقرون‌به‌صرفه G1/H1/R1 همراه با CycloneDDS SDK و خط‌لوله‌های آموزش MuJoCo/IsaacLab |

---

## 3. استانداردهای جهانی ایمنی، اخلاق و قابلیت همکاری

### 3.1 چرا `STO` سنتی برای ربات‌های انسان‌نما کافی نیست
در بازوهای صنعتی دارای پایداری ایستا یا ربات‌های متحرک خودکار چرخ‌دار (AMR)، قطع گشتاور موتور از طریق **`STO (Safe Torque Off)`** ماشین را به طور ایمن متوقف می‌کند. در یک **ربات انسان‌نمای دارای پایداری پویا** با وزن 40–90 کیلوگرم، قطع ناگهانی گشتاور باعث سقوط کنترل‌نشده و خطر برخورد جنبشی می‌شود. از این رو، استانداردهای نوظهور مانند **`ISO 25785-1`** بر **میرایی فعال ایمن (Safe Active Damping)**، گذارهای کنترل‌شده به حالت زانو زدن/پارک، **فواصل جداسازی ناحیه سقوط**، رمزگذارهای دوگانه و ترمزهای مکانیکی ایمن در برابر خرابی (fail-safe) تاکید دارند.

| استاندارد / چارچوب | نهاد / منطقه | وضعیت | تمرکز کلیدی |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Parts 1 & 2) | ISO/TC 299 (جهانی) | منتشرشده (2025) | اصل ایمنی کاربردی، ادغام محدودیت‌های ربات همکار `ISO/TS 15066`، افزودن الزامات امنیت سایبری |
| **`ISO 25785-1`** | ISO/TC 299 (جهانی) | پیش‌نویس (CD) | ربات‌های متحرک صنعتی دارای پایداری پویا (پایداری فعال، نواحی سقوط، خطرات واژگونی) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (جهانی) | منتشرشده | سطح عملکرد کنترلی (PL)، ایمنی کارکردی (SIL) و امنیت سایبری ربات |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (ایالات متحده) | منتشرشده | ایمنی ربات‌های صنعتی آمریکا و ایمنی الکتریکی/باتری/کارکردی AMRهای تجاری |
| **مقررات ماشین‌آلات `(EU) 2023/1230` و قانون هوش مصنوعی اتحادیه اروپا** | اتحادیه اروپا | اجباری از ژانویه 2027 | ارزیابی انطباق اجباری برای کارکردهای ایمنی هوش مصنوعی و امنیت سایبری |
| **سری `IEEE 1872 / 1872.1` و `7000`** | IEEE SA (جهانی) | منتشرشده | هستی‌شناسی‌های بازنمایی وظیفه ربات و طراحی سامانه‌های هم‌راستا با اخلاق |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (سنگاپور) | منتشرشده | قابلیت همکاری ناوگان چندفروشنده (درها، آسانسورها، ترافیک، شارژ) |

---

## 4. پشته فنی هسته‌ای 7 لایه ربات‌های انسان‌نما

| لایه | مسئولیت | استانداردها / فناوری‌های کلیدی | نمونه‌های متن‌باز در این اطلس |
| :---: | :--- | :--- | :--- |
| **L1. عملگرها و مکانیک** | چگالی گشتاور، برگشت‌پذیری محرک، رابط‌ها | QDD، گیربکس هارمونیک، رولر اسکرو سیاره‌ای، `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. باس میدانی بلادرنگ و توان** | حلقه‌های کنترل قطعی مفصل با نرخ 1 kHz+ | **EtherCAT** (تمام بدن)، **CAN-FD** (`ISO 11898-1`، دست‌ها/گره‌ها)، باس 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. قالب‌های سینماتیک و فیزیک** | توصیف‌های شبیه‌سازی و همزاد دیجیتال | **URDF**، **MJCF** (MuJoCo)، **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. میان‌افزار زمان اجرا** | پیام‌رسانی بین‌گره‌ای و انتزاع سخت‌افزار | **ROS 2** + **DDS** (`Fast-DDS`، `CycloneDDS`)، **`AimRT`**، C++ بدون ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. حرکت و WBC** | تعادل، بازیابی از ضربه، ردیابی حرکت | ZMP، Convex MPC + QP WBC، یادگیری تقویتی موازی sim-to-real، تله‌اپریشن/بازهدف‌گیری | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. هوش مصنوعی فیزیکی / VLA** | تبدیل دستورهای بینایی-زبان به کنش‌های پیوسته | Diffusion Policy، Flow Matching، Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. قالب‌های ثبت لاگ و مجموعه داده** | ضبط چندوجهی و آموزش بین‌جسمی | **MCAP**، **LeRobot** (Parquet+MP4)، **RLDS**، `AgiBot World`، `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
