# 10. Společné standardy pro humanoidy, čínské open-source platformy a základní technologický stack

> `as_of_date`: `2026-12-30`
> Propojené datové sady: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Tento přehled shrnuje (1) čínské národní a odvětvové standardy pro humanoidní roboty z roku 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) vlajkové čínské open-source referenční platformy pro humanoidy (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) mezinárodní standardy bezpečnosti a interoperability (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) a (4) **7vrstvý společný technologický stack humanoidních robotů** od hardwarových aktuátorů po Physical AI.

---

## 1. Čínské společné standardy pro humanoidy (`MIIT/TC8` · `HEIS 2026`)

Pod vedením Ministerstva průmyslu a informačních technologií (MIIT), úřadů SAMR/SAC a **Technického výboru pro standardizaci humanoidních robotů a vtělené inteligence (`MIIT/TC8`)** realizuje Čína první národní program standardizace humanoidních robotů pokrývající celý technologický stack. Rámec **`HEIS 2026`** cílí na **100+ klíčových standardů do roku 2028** v šesti pilířích:

1. **Základní obecné principy**: terminologie, jedinečné digitální identifikátory a pravidla kódování
2. **Mozku podobné a inteligentní výpočty**: architektury AI pro cerebrum/cerebellum, trénovací pipeline a životní cyklus dat
3. **Končetiny a komponenty**: integrované elektrické klouby, obratné ruce, konstrukční moduly a rozhraní
4. **Kompletní stroje a systémy**: integrační protokoly, adaptabilita na prostředí a simulační/terénní hodnocení
5. **Aplikační scénáře**: pravidla nasazení ve strukturovaných a polostrukturovaných prostředích (výroba, logistika, péče, služby)
6. **Bezpečnost a etika**: bezpečnost při kolizích, kybernetická bezpečnost, zveřejňování identity stroje a ochrana před emocionální závislostí

| Standard | Úroveň | Rozsah | Praktický dopad |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Národní | Simulační testovací platformy | Standardizuje virtuální validaci před fyzickým nasazením |
| **řada `GB/T 48317`** | Národní | Obecné požadavky na humanoidy, vnímání, plánování, řízení pohybu a manipulaci | Sdílená technická základna na úrovni celého systému |
| **`SJ/T 12353`** | Odvětvový | Výstavba fyzických trénovacích pracovišť | Standardizuje uspořádání pracovišť pro sběr dat (např. Shanghai) |
| **`SJ/T 12354`** | Odvětvový | Správa trénovacích dat pro Embodied AI | Řídí sběr, čištění, anotaci a zabezpečení životního cyklu dat |
| **`SJ/T 12355`** | Odvětvový | **Klasifikace inteligence (`L0–L5`)** | Hodnotí úroveň od L0 (přednastavená) po L5 (samovyvíjející se autonomie) pomocí 4osého radarového profilu (vnímání, rozhodování, provádění, spolupráce) |
| **`SJ/T 12356`** | Odvětvový | Integrované klouby s elektrickým pohonem | Harmonizuje mechanická a komunikační rozhraní, EMC a metody testování bezpečnosti |
| **`SJ/T 12357`** | Odvětvový | Víceprsté obratné ruce | Definuje sdílené metriky úchopové síly, řídicího rozhraní, zpětné vazby a užitečného zatížení |

Oficiální odkazy: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Čínské open-source referenční platformy pro humanoidy

| Platforma (Org. / Město) | Typ | Klíčové otevřené repozitáře | Technické přednosti |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Národní otevřená platforma (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAD a manuály v plné velikosti, **lehké řízení v C++ bez ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Národní otevřená platforma | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF a dokumentace elektrického humanoida, **IsaacLab RL + MuJoCo sim-to-sim**, multi-embodiment VLA `XR-1`, benchmark **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Komerční open-source stack | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Kompletní kusovník (BOM), STEP/CAD, montážní SOP, C++ middleware **`AimRT`** (ROS 2/gRPC/HTTP), datový korpus trajektorií `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | De facto standard pro výzkumný hardware | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Cenově dostupné platformy G1/H1/R1 v kombinaci se sadou CycloneDDS SDK a trénovacími pipeline MuJoCo/IsaacLab |

---

## 3. Globální standardy bezpečnosti, etiky a interoperability

### 3.1 Proč tradiční `STO` u humanoidů nestačí
U staticky stabilních průmyslových ramen nebo kolových AMR odpojení momentu motorů pomocí **`STO (Safe Torque Off)`** stroj bezpečně zastaví. U **dynamicky stabilního humanoida** o hmotnosti 40–90 kg však náhlé odebrání momentu způsobí nekontrolovaný pád a riziko kinetického nárazu. Vznikající standardy, jako je **`ISO 25785-1`**, proto kladou důraz na **bezpečné aktivní tlumení (Safe Active Damping)**, řízené přechody do pokleku nebo parkovací polohy, **bezpečnostní odstupy zóny pádu**, duální enkodéry a mechanické brzdy typu fail-safe.

| Standard / Rámec | Organizace / Region | Stav | Hlavní zaměření |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (části 1 a 2) | ISO/TC 299 (Globální) | Vydáno (2025) | Princip aplikační bezpečnosti, začleňuje limity pro kolaborativní roboty z `ISO/TS 15066`, přidává požadavky na kybernetickou bezpečnost |
| **`ISO 25785-1`** | ISO/TC 299 (Globální) | Návrh (CD) | Dynamicky stabilní průmyslové mobilní roboty (aktivní stabilita, zóny pádu, rizika zhroucení) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Globální) | Vydáno | Úroveň vlastností řízení (PL), funkční bezpečnost (SIL) a kybernetická bezpečnost robotů |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | Vydáno | Americká bezpečnost průmyslových robotů a elektrická, bateriová a funkční bezpečnost komerčních AMR |
| **Nařízení o strojních zařízeních `(EU) 2023/1230` a Akt o AI (EU AI Act)** | Evropská unie | Povinné od ledna 2027 | Povinné posuzování shody pro bezpečnostní funkce založené na AI a kybernetickou bezpečnost |
| **`IEEE 1872 / 1872.1` a řada `7000`** | IEEE SA (Globální) | Vydáno | Ontologie pro reprezentaci robotických úloh a eticky sladěný návrh systémů |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapur) | Vydáno | Interoperabilita flotil od různých výrobců (dveře, výtahy, řízení provozu, nabíjení) |

---

## 4. 7vrstvý základní technologický stack humanoida

| Vrstva | Odpovědnost | Klíčové standardy / technologie | Open-source příklady v tomto atlasu |
| :---: | :--- | :--- | :--- |
| **L1. Aktuátory a mechanika** | Momentová hustota, zpětná průchodnost, rozhraní | QDD, harmonická převodovka, planetový válečkový šroub, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Průmyslová sběrnice v reálném čase a napájení** | Deterministické řídicí smyčky kloubů s frekvencí 1 kHz+ | **EtherCAT** (celé tělo), **CAN-FD** (`ISO 11898-1`, ruce/uzly), sběrnice 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Kinematické a fyzikální formáty** | Popisy pro simulaci a digitální dvojčata | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Runtime middleware** | Komunikace mezi uzly a abstrakce hardwaru | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ bez ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Lokomoce a WBC** | Rovnováha, zotavení po nárazu, sledování pohybu | ZMP, konvexní MPC + QP WBC, paralelní RL sim-to-real, teleoperace/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Převod vizuálně-jazykových instrukcí na spojité akce | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Formáty logování a datasetů** | Multimodální záznam a trénování napříč různými těly | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
