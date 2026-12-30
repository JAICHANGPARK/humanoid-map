# 09. צלילה עמוקה לאקוסיסטם הרובוטיקה ההומנואידית של סין

> **תמונת מצב (`as_of_date`)**: `2026-12-30`  
> **נתונים ראשיים**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. תקציר מנהלים: משולש המחקר, ה-BOM והייצור ההמוני

בקרב כל 92 המדינות במעקב באטלס זה, **סין (`CN`)** ו**ארצות הברית (`US`)** מהוות דואופול עולמי מובהק (`Tier 1 Leader`). סין מובילה בעולם ב**פלטפורמות רובוטים במעקב (49), חברות שרשרת אספקה מקומיות (29), מוסדות ממופים (107) והיקף מאמרים בתחומי הומנואידים, תנועה ומניפולציה**. ארצות הברית מובילה ב**הון במעקב ($10.10B לעומת $7.30B)**, ב**מאמרי מודלי בסיס VLA (30,669 לעומת 26,566)** וב**מאגרי קוד פתוח (114 לעומת 88)**.

| מדד ליבה (2020 עד 2026) | סין (CN) | ארה"ב (US) | קוריאה (KR) | יפן (JP) | גרמניה (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| מאמרים על הומנואידים | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| מאמרי תנועה (Locomotion) | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| מאמרי מניפולציה | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| מאמרי VLA ובינה מגולמת | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| אוניברסיטאות ומעבדות ממופות | **107** | 103 | 13 | 31 | 21 |
| פלטפורמות רובוטים במעקב | **49** | 32 | 15 | 14 | 5 |
| יצרני OEM ומפתחים במעקב | **33** | 26 | 13 | 14 | 5 |
| חברות ליבה בשרשרת אספקת BOM | **29** | 13 | 11 | 9 | 9 |
| מאגרי קוד פתוח | 88 | **114** | 5 | 4 | 7 |
| מסמכי מדיניות ותקנים | **9** | 7 | 5 | 3 | 2 |
| סבבי מימון במעקב | **34** | 29 | 8 | 4 | 4 |
| מימון במעקב (מיליוני USD) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. ארבעה אשכולות אזוריים מהווים 88% מתוך 49 הפלטפורמות של סין

![ארבעה אשכולות אזוריים מהווים 88% מתוך 49 פלטפורמות ההומנואידים במעקב בסין](visuals/03_china_four_cluster_architecture.png)
*מקורות: מאגר Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), נכון לתאריך 2026-12-30.*

| אשכול | פלטפורמות | תפקיד | עוגנים ותשתית ציבורית | יצרני OEM וספקים מרכזיים |
| :--- | ---: | :--- | :--- | :--- |
| **שנג'ן** (Nanshan) | 15 | עמק הייצור ההמוני וה-BOM | קרן AI ורובוטיקה בסך $1.4B, תוכנית Embodied AI של שנג'ן (2025 עד 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **בייג'ינג** (E-Town ו-Haidian) | 11 | תקנים וחברות ספין-אאוט אוניברסיטאיות | X-Humanoid (Tiangong), קרן הרובוטיקה של בייג'ינג בסך $1.4B, חצי-מרתון ומשחקי ההומנואידים העולמיים | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **האנגג'ואו** (Zhejiang) | 9 | שיבוש מחירים מונע-שוק | Zhejiang University, תוכנית ההומנואידים של ג'ג'יאנג (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **שנגחאי** (Zhangjiang) | 8 | נתוני אימון הטרוגניים ו-VLA | OpenLoong/Qinglong, מתחם אימון הטרוגני בשטח 5,000 מ"ר (~100 רובוטים), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 עד GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **מוקדים מתפתחים** | 6 | חצייה מיצרניות EV ומפחיתים | USTC (חפיי), HIT (חרבין), תוכנית EV של אנהוי | XPeng IRON, GAC GoMate (גואנגג'ואו), MagicLab ו-Leaderdrive (סוג'ואו), Chery Mornine (ווהוו), HIT (חרבין) |

## 3. 15 האוניברסיטאות והמעבדות המובילות בסין (OpenAlex 2020 עד 2026)

| דירוג | מוסד (מזהה OpenAlex) | עיר | הומנואיד | תנועה | מניפולציה | VLA | ציטוטים |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | בייג'ינג | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | שנגחאי | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | האנגג'ואו | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | בייג'ינג | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | בייג'ינג | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | חרבין | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | בייג'ינג | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | בייג'ינג | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | שנגחאי | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | בייג'ינג | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | חפיי | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | שנגחאי | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | ווהאן | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | גואנגג'ואו | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | בייג'ינג | 264 | 129 | 864 | 869 | 983,676 |

## 4. שכבות פלטפורמות וחצייה מיצרניות רכב חשמלי (49 פלטפורמות סיניות)

- **תמהיל שלבים**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. תצורות: 38 דו-רגליים, 7 על גלגלים, 4 הולכים על ארבע.
- **שכבה 1, מובילי היקף ושוברי מחיר**: **Unitree** (`R1` החל מ-$5,900+, `G1` החל מ-$16,000+, `H2` החל מ-$29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, בפריסה אצל NIO/BYD/Zeekr/Geely/Audi-FAW).
- **שכבה 2, סטארט-אפים של בינה מגולמת**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **שכבה 3, חצייה מיצרניות רכב חשמלי (EV OEM)**: **XPeng IRON** (76 DOF, פיצול בסך $900M לפי שווי של $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **שכבה 4, פלטפורמות ייחוס פתוחות ממשלתיות**: **Tiangong / Tiangong Ultra** (Beijing X-Humanoid), **Qinglong / OpenLoong** (שנגחאי, מטען של 40 ק"ג, קוד פתוח).

## 5. שרשרת אספקת BOM אנכית וצניחת עלויות (29 ספקים סיניים)

![מפעילים וידיים זריזות מהווים 73% מעלות החומרים (BOM) של חומרת הומנואידים](visuals/01_humanoid_bom_cutaway.png)
*מקורות: סינתזת שרשרת האספקה של Global Humanoid Atlas (`data/supply_chain.json`, 29 ספקים סיניים מתוך 91 בעולם).*

סין מחזיקה במובילות מקומיות ברמת Tier 1 ו-Tier 2 בכל שכבה של ה-BOM: מפחיתים הרמוניים ו-RV (**Leaderdrive**, **Shuanghuan**, **Laifual**), ברגי גלגלת פלנטריים ומפעילים ליניאריים (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), מנועים נטולי-ליבה ונטולי-מסגרת (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), ידיים זריזות (**Inspire Robots**, **BrainCo**, **Linkerbot**), חיישני מגע וכוח/מומנט F/T (**PaXini**, **Keli**), LiDAR תלת-ממדי וראייה (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), שבבי רובוטיקה (**D-Robotics**, **Black Sesame**) וסוללות (**CATL**, **EVE Energy**).

## 6. מאגרי קוד פתוח מובילים מסין לבינה מגולמת (88 במעקב)

מאגרים מרכזיים המקושרים ישירות לחומרה אמיתית ולמעבדות כוללים את [`taichi`](https://github.com/taichi-dev/taichi) (28.5k כוכבים), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) ו-[`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. מבנה הון, תקנים לאומיים ל-2028 וגאופוליטיקה

- **קרנות הכוונה ממשלתיות (~$2.94B, 40% מתוך $7.30B במעקב)**: Beijing Robotics Fund ($1.4B), Shenzhen AI & Robotics Fund ($1.4B), Shanghai Embodied AI Fund ($140M).
- **סבבי-ענק פרטיים והנפקות**: XPeng IRON ($900M / שווי $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), בתוספת הנפקות בבורסת HKEX עבור **UBTECH** (9880), **RoboSense** (2498) ו-**Dobot** (2432).
- **תקנים ובקרות**: הנחיות MIIT לשנת 2023 הובילו ל**מערכת התקנים לשנים 2026 עד 2028 (100+ תקנים לאומיים תחת SAC/TC591)** המכסה מודולריות, בטיחות, גילוי זהות מכונה ומתגי כיבוי למצב רגשות, לצד בקרות יצוא ממוקדות לשנת 2026 על חומרת תנועה בעלת רגליים.

## 8. מקורות ורישיונות

הנתונים מקורם בקובצי ה-JSON של המאגר (`data/*.json`), ב-[OpenAlex API](https://openalex.org/) (CC0), ב-[arXiv API](https://arxiv.org/) ובמטא-נתוני מאגרים ציבוריים ב-GitHub. עיינו בהודעות `.licenses/` לתנאי ייחוס.
