# 09. دراسة معمقة لمنظومة الروبوتات البشرية في الصين

> **اللقطة (`as_of_date`)**: `2026-12-30`  
> **البيانات الأساسية**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. ملخص تنفيذي: ثلاثية الأبحاث وقائمة المواد (BOM) والإنتاج الضخم

عبر جميع الدول الـ 92 المتتبعة في هذا الأطلس، تشكل **الصين (`CN`)** و**الولايات المتحدة (`US`)** ثنائياً عالمياً واضحاً (`Tier 1 Leader`). تتصدر الصين عالمياً في **منصات الروبوتات المتتبعة (49)، وشركات سلاسل التوريد المحلية (29)، والمؤسسات المرصودة (107)، وحجم الأوراق البحثية في الروبوتات البشرية والتنقل والمعالجة اليدوية**. بينما تتصدر الولايات المتحدة في **رأس المال المتتبع ($10.10B مقابل $7.30B)**، و**أوراق نماذج الأساس VLA (30,669 مقابل 26,566)**، و**المستودعات مفتوحة المصدر (114 مقابل 88)**.

| المقياس الأساسي (2020 إلى 2026) | الصين (CN) | الولايات المتحدة (US) | كوريا الجنوبية (KR) | اليابان (JP) | ألمانيا (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| أوراق الروبوتات البشرية | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| أوراق التنقل والحركة | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| أوراق المعالجة اليدوية | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| أوراق VLA والذكاء المتجسد | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| الجامعات والمختبرات المرصودة | **107** | 103 | 13 | 31 | 21 |
| منصات الروبوتات المتتبعة | **49** | 32 | 15 | 14 | 5 |
| الشركات المصنعة (OEMs) والمطورون المتتبعون | **33** | 26 | 13 | 14 | 5 |
| شركات سلسلة توريد BOM الأساسية | **29** | 13 | 11 | 9 | 9 |
| المستودعات مفتوحة المصدر | 88 | **114** | 5 | 4 | 7 |
| السياسات والمعايير | **9** | 7 | 5 | 3 | 2 |
| جولات التمويل المتتبعة | **34** | 29 | 8 | 4 | 4 |
| التمويل المتتبع (مليون دولار أمريكي) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. أربعة تجمعات إقليمية تمثل 88% من منصات الصين الـ 49

![تمثل أربعة تجمعات إقليمية 88% من منصات الروبوتات البشرية الـ 49 المتتبعة في الصين](visuals/03_china_four_cluster_architecture.png)
*المصادر: مستودع Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`)، بتاريخ 2026-12-30.*

| التجمع | المنصات | الدور | الركائز والبنية التحتية العامة | أبرز الشركات المصنعة (OEMs) والموردين |
| :--- | ---: | :--- | :--- | :--- |
| **شنتشن** (Nanshan) | 15 | وادي الإنتاج الضخم وقائمة المواد (BOM) | صندوق الذكاء الاصطناعي والروبوتات بقيمة $1.4B، وخطة شنتشن للذكاء المتجسد (2025 إلى 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **بكين** (E-Town وHaidian) | 11 | المعايير والشركات المنبثقة عن الجامعات | X-Humanoid (Tiangong)، وصندوق بكين للروبوتات بقيمة $1.4B، ونصف الماراثون والألعاب العالمية للروبوتات البشرية | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **هانغتشو** (Zhejiang) | 9 | خفض التكاليف بقيادة السوق | جامعة Zhejiang University، وخطة تشجيانغ للروبوتات البشرية (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **شنغهاي** (Zhangjiang) | 8 | بيانات التدريب غير المتجانسة ونماذج VLA | OpenLoong/Qinglong، وميدان التدريب غير المتجانس بمساحة 5,000 m² (~100 روبوت)، وShanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 to GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **المراكز الناشئة** | 6 | تقاطعات المركبات الكهربائية والمخفضات | USTC (Hefei)، وHIT (Harbin)، وخطة أنهوي للمركبات الكهربائية | XPeng IRON, GAC GoMate (Guangzhou), MagicLab & Leaderdrive (Suzhou), Chery Mornine (Wuhu), HIT (Harbin) |

## 3. أفضل 15 جامعة ومختبراً صينياً (OpenAlex 2020 إلى 2026)

| الترتيب | المؤسسة (OpenAlex ID) | المدينة | الروبوتات البشرية | التنقل والحركة | المعالجة اليدوية | VLA | الاستشهادات |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Beijing | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Shanghai | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hangzhou | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Beijing | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Beijing | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Harbin | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Beijing | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Beijing | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Shanghai | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Beijing | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hefei | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Shanghai | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Wuhan | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Guangzhou | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Beijing | 264 | 129 | 864 | 869 | 983,676 |

## 4. مستويات المنصات وتقاطعات مصنعي المركبات الكهربائية (49 منصة صينية)

- **توزيع المراحل**: `commercial` 23، `pilot` 18، `rd` 6، `historical` 2. الأشكال الهيكلية: 38 ثنائي الأرجل، 7 بعجلات، 4 رباعي الأرجل.
- **المستوى 1، رواد الحجم وخفض الأسعار**: **Unitree** (`R1` $5,900+، `G1` $16,000+، `H2` $29,900+)، **AgiBot** (`A2/G1`، `Lingxi X1/X2`)، **UBTECH** (`Walker S1/S2`، HKEX:9880، منتشرة في مصانع NIO/BYD/Zeekr/Geely/Audi-FAW).
- **المستوى 2، الشركات الناشئة في الذكاء المتجسد**: **Galbot** (`G1`)، **RobotEra** (`STAR1/L7/Q5`)، **LimX** (`TRON 1`، `CL-2`، `Oli`)، **EngineAI** (`SA01`، `PM01` ~$12k، `SE01/T800`)، **Booster** (`T1/K1`)، **Fourier** (`GR-1/GR-2/GR-3`)، **Kepler** (`K2`)، **Leju** (`Kuavo`)، **Dobot** (`Atom`)، **Noetix**، **MagicLab**، **Astribot**.
- **المستوى 3، تقاطعات مصنعي المركبات الكهربائية (EV OEMs)**: **XPeng IRON** (76 DOF، انبثاق بقيمة $900M وتقييم $6.3B)، **GAC GoMate**، **Chery Mornine**، **Xiaomi CyberOne**.
- **المستوى 4، المنصات المرجعية الحكومية المفتوحة**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid)، **Qinglong / OpenLoong** (Shanghai، حمولة 40 kg، مفتوح المصدر).

## 5. سلسلة التوريد العمودية لقائمة المواد (BOM) وانهيار التكلفة (29 مورداً صينياً)

![تمثل المشغلات والأيدي الماهرة 73% من تكلفة قائمة المواد (BOM) لعتاد الروبوت البشري](visuals/01_humanoid_bom_cutaway.png)
*المصادر: توليف سلسلة التوريد في Global Humanoid Atlas (`data/supply_chain.json`، 29 مورداً صينياً من أصل 91 عالمياً).*

تحافظ الصين على أبطال محليين من الفئة Tier 1 وTier 2 عبر كل طبقة من طبقات قائمة المواد (BOM): المخفضات التوافقية ومخفضات RV (**Leaderdrive**, **Shuanghuan**, **Laifual**)، والبراغي الأسطوانية الكوكبية والمشغلات الخطية (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**)، والمحركات عديمة النواة/عديمة الإطار (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**)، والأيدي الماهرة (**Inspire Robots**, **BrainCo**, **Linkerbot**)، والمستشعرات اللمسية ومستشعرات القوة/العزم F/T (**PaXini**, **Keli**)، والليدار ثلاثي الأبعاد والرؤية (**Hesai**, **RoboSense**, **Livox**, **Orbbec**)، ورقائق الروبوتات (**D-Robotics**, **Black Sesame**)، والبطاريات (**CATL**, **EVE Energy**).

## 6. أبرز مستودعات الذكاء المتجسد الصينية مفتوحة المصدر (88 مستودعاً متتبعاً)

تشمل المستودعات الرئيسية المرتبطة مباشرة بالعتاد الفعلي والمختبرات كلاً من [`taichi`](https://github.com/taichi-dev/taichi) (28.5k نجمة)، و[`tianshou`](https://github.com/thu-ml/tianshou) (11.1k)، و[`RLinf`](https://github.com/RLinf/RLinf) (5.9k)، و[`starVLA`](https://github.com/starVLA/starVLA) (4.1k)، و[`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k)، و[`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k)، و[`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k)، و[`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k)، و[`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k)، و[`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. هيكل رأس المال، ومعايير 2028 الوطنية، والجيوسياسة

- **صناديق التوجيه الحكومية (~$2.94B، أي 40% من إجمالي $7.30B المتتبع)**: صندوق بكين للروبوتات ($1.4B)، وصندوق شنتشن للذكاء الاصطناعي والروبوتات ($1.4B)، وصندوق شنغهاي للذكاء المتجسد ($140M).
- **الجولات الخاصة الضخمة والاكتتابات العامة (IPOs)**: XPeng IRON ($900M / تقييم $6.3B)، وGalbot ($350M + $300M)، وLimX ($200M + $200M / $2.1B)، وRobotEra ($200M + $140M)، وEngineAI ($200M / $1.45B)، وAgiBot ($200M / $2.0B)، وLeju ($200M)، وUnitree ($140M)، بالإضافة إلى الاكتتابات العامة في بورصة HKEX لكل من **UBTECH** (9880) و**RoboSense** (2498) و**Dobot** (2432).
- **المعايير والضوابط**: قادت الآراء التوجيهية لوزارة MIIT لعام 2023 إلى **منظومة المعايير 2026 إلى 2028 (100+ معيار وطني تحت إشراف SAC/TC591)** التي تغطي النمطية، والسلامة، والإفصاح عن هوية الآلة، ومفاتيح إيقاف وضع المشاعر، جنباً إلى جنب مع ضوابط التصدير المستهدفة لعام 2026 على عتاد التنقل ذي الأرجل.

## 8. المصادر والتراخيص

تم استقاء البيانات من ملفات JSON في المستودع (`data/*.json`)، و[OpenAlex API](https://openalex.org/) (CC0)، و[arXiv API](https://arxiv.org/)، والبيانات الوصفية للمستودعات العامة على GitHub. راجع إشعارات `.licenses/` للاطلاع على شروط الإسناد.
