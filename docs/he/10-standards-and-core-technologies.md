# 10. תקנים משותפים להומנואידים, פלטפורמות קוד פתוח בסין ומחסנית טכנולוגיות הליבה

> `as_of_date`: `2026-12-30`
> מערכי נתונים מקושרים: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

דוח זה מרכז (1) את התקנים הלאומיים והתעשייתיים של סין לשנת 2026 בתחום ההומנואידים (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) את פלטפורמות הייחוס המובילות של סין בקוד פתוח להומנואידים (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) תקני בטיחות ותפעול הדדי בינלאומיים (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), ו-(4) את **מחסנית הטכנולוגיות המשותפת בת 7 השכבות להומנואידים**, ממפעילים בחומרה ועד Physical AI.

---

## 1. התקנים המשותפים של סין להומנואידים (`MIIT/TC8` · `HEIS 2026`)

בהובלת Ministry of Industry and Information Technology (MIIT), SAMR/SAC והוועדה הטכנית לתקינה של רובוטים הומנואידיים ובינה מגולמת (**Humanoid Robot and Embodied Intelligence Standardization Technical Committee (`MIIT/TC8`)**), סין מוציאה לפועל את תוכנית התקנים הלאומית המלאה הראשונה בעולם להומנואידים. מסגרת **`HEIS 2026`** מציבה יעד של **100+ תקני מפתח עד 2028** על פני שישה עמודי תווך:

1. **מאפיינים משותפים בסיסיים**: טרמינולוגיה, מזהים דיגיטליים ייחודיים וכללי קידוד
2. **מחשוב דמוי-מוח ואינטליגנטי**: ארכיטקטורות AI של מוח גדול/מוח קטן, צינורות אימון ומחזור חיי נתונים
3. **גפיים ורכיבים**: מפרקים חשמליים משולבים, ידיים מיומנות, מודולים מבניים וממשקים
4. **מכונות שלמות ומערכות**: פרוטוקולי אינטגרציה, הסתגלות סביבתית והערכה בסימולציה ובשטח
5. **תרחישי יישום**: כללי פריסה מובנים ומובנים למחצה (ייצור, לוגיסטיקה, טיפול, שירות)
6. **בטיחות ואתיקה**: בטיחות התנגשות, אבטחת סייבר, גילוי זהות מכונה ואמצעי הגנה מפני תלות רגשית

| תקן | רמה | היקף | השפעה מעשית |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | לאומי | פלטפורמות בדיקה בסימולציה | מתקנן אימות וירטואלי לפני פריסה פיזית |
| **סדרת `GB/T 48317`** | לאומי | דרישות כלליות להומנואידים, תפיסה, תכנון, בקרת תנועה ומניפולציה | קו בסיס טכני משותף ברמת המערכת |
| **`SJ/T 12353`** | תעשייתי | הקמת אתרי אימון פיזיים | מתקנן פריסת מתקני איסוף נתונים (למשל, Shanghai) |
| **`SJ/T 12354`** | תעשייתי | ניהול נתוני אימון של Embodied AI | מסדיר איסוף, ניקוי, תיוג ואבטחת מחזור חיים |
| **`SJ/T 12355`** | תעשייתי | **דירוג אינטליגנציה (`L0–L5`)** | מעריך מ-L0 (מוגדר מראש) עד L5 (אוטונומיה מתפתחת עצמאית) באמצעות פרופיל מכ"ם בן 4 צירים (תפיסה, החלטה, ביצוע, שיתוף פעולה) |
| **`SJ/T 12356`** | תעשייתי | מפרקים משולבי הנעה חשמלית | מאחד ממשקים מכניים/תקשורתיים, EMC ושיטות בדיקת בטיחות |
| **`SJ/T 12357`** | תעשייתי | ידיים מיומנות רב-אצבעיות | מגדיר מדדי כוח אחיזה משותפים, ממשק בקרה, משוב ועומס נשיאה |

מקורות רשמיים: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. פלטפורמות הייחוס של סין בקוד פתוח להומנואידים

| פלטפורמה (ארגון / עיר) | סוג | מאגרי קוד פתוח מרכזיים | דגשים טכניים |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | פלטפורמה לאומית פתוחה (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | קובצי CAD ומדריכים בגודל מלא, **בקרת C++ קלת-משקל ללא ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | פלטפורמה לאומית פתוחה | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | קובצי URDF ומסמכים של הומנואיד חשמלי, **IsaacLab RL + MuJoCo sim-to-sim**, מודל VLA חוצה-גופים `XR-1`, אמת המידה **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | מחסנית קוד פתוח מסחרית | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | BOM מלא, STEP/CAD, נהלי הרכבה (SOPs), תווכת C++ **`AimRT`** (ROS 2/gRPC/HTTP), מאגר מסלולים `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | תקן חומרת מחקר דה-פקטו | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | פלטפורמות G1/H1/R1 בעלות נמוכה בשילוב CycloneDDS SDK וצינורות אימון MuJoCo/IsaacLab |

---

## 3. תקני בטיחות, אתיקה ותפעול הדדי גלובליים

### 3.1 מדוע `STO` מסורתי אינו מספיק להומנואידים
בזרועות תעשייתיות יציבות סטטית או ברובוטים ניידים אוטונומיים (AMRs) על גלגלים, ניתוק מומנט המנוע באמצעות **`STO (Safe Torque Off)`** עוצר את המכונה בבטחה. ב**הומנואיד בעל יציבות דינמית** במשקל 40–90 kg, הסרה פתאומית של המומנט גורמת לקריסה בלתי מבוקרת ולסכנת פגיעה קינטית. לפיכך, תקנים מתהווים כגון **`ISO 25785-1`** שמים דגש על **Safe Active Damping** (שיכוך אקטיבי בטוח), מעברי כריעה/חניה מבוקרים, **מרחקי הפרדה באזור נפילה**, מקודדים כפולים ומעצורים מכניים אל-כשל.

| תקן / מסגרת | גוף / אזור | סטטוס | מוקד מרכזי |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Parts 1 & 2) | ISO/TC 299 (גלובלי) | פורסם (2025) | עקרון בטיחות יישום, מטמיע את מגבלות הקובוטים של `ISO/TS 15066`, מוסיף דרישות אבטחת סייבר |
| **`ISO 25785-1`** | ISO/TC 299 (גלובלי) | טיוטה (CD) | רובוטים ניידים תעשייתיים בעלי יציבות דינמית (יציבות אקטיבית, אזורי נפילה, סכנות קריסה) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (גלובלי) | פורסם | רמת ביצועי בקרה (PL), בטיחות פונקציונלית (SIL) ואבטחת סייבר לרובוטים |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | פורסם | בטיחות רובוטים תעשייתיים בארה"ב ובטיחות חשמלית/סוללה/פונקציונלית של AMR מסחריים |
| **Machinery Regulation `(EU) 2023/1230` & EU AI Act** | European Union | חובה מינואר 2027 | הערכת תאימות חובה עבור פונקציות בטיחות מבוססות AI ואבטחת סייבר |
| **`IEEE 1872 / 1872.1` & `7000` Series** | IEEE SA (גלובלי) | פורסם | אונטולוגיות ייצוג משימות רובוט ועיצוב מערכות מיושר-אתיקה |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | פורסם | תפעול הדדי של צי מרובה-ספקים (דלתות, מעליות, תנועה, טעינה) |

---

## 4. מחסנית טכנולוגיות הליבה בת 7 השכבות להומנואידים

| שכבה | אחריות | תקנים / טכנולוגיות מפתח | דוגמאות קוד פתוח באטלס זה |
| :---: | :--- | :--- | :--- |
| **L1. מפעילים ומכניקה** | צפיפות מומנט, יכולת הנעה הפוכה (backdrivability), ממשקים | QDD, הנעה הרמונית, בורג גלגלים פלנטרי, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. אפיק שדה בזמן אמת ומתח** | לולאות בקרת מפרקים דטרמיניסטיות של 1 kHz+ | **EtherCAT** (כל הגוף), **CAN-FD** (`ISO 11898-1`, ידיים/צמתים), אפיק 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. פורמטים קינמטיים ופיזיקליים** | תיאורי סימולציה ותאום דיגיטלי | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. תווכת זמן ריצה** | העברת הודעות בין צמתים והפשטת חומרה | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ ללא ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. תנועה ובקרת גוף שלם (WBC)** | איזון, התאוששות מפגיעה, מעקב תנועה | ZMP, Convex MPC + QP WBC, RL מקבילי sim-to-real, טלאופרציה/מיפוי תנועה מחדש | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | הוראות ראייה-שפה לפעולות רציפות | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. פורמטים לתיעוד ומערכי נתונים** | הקלטה רב-מודאלית ואימון חוצה-גופים | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
