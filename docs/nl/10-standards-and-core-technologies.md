# 10. Gemeenschappelijke humanoïde-standaarden, Chinese open-sourceplatforms en kerntechnologiestack

> `as_of_date`: `2026-12-30`
> Gekoppelde datasets: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Dit rapport bundelt (1) China's nationale en industriële humanoïde-standaarden van 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) China's toonaangevende open-source referentieplatforms voor humanoïden (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) internationale veiligheids- en interoperabiliteitsstandaarden (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) en (4) de **7-laags gemeenschappelijke technologiestack voor humanoïden**, van hardware-actuatoren tot Physical AI.

---

## 1. Chinese gemeenschappelijke humanoïde-standaarden (`MIIT/TC8` · `HEIS 2026`)

Onder leiding van het Ministry of Industry and Information Technology (MIIT), SAMR/SAC en het **Humanoid Robot and Embodied Intelligence Standardization Technical Committee (`MIIT/TC8`)** voert China 's werelds eerste full-stack nationale standaardisatieprogramma voor humanoïden uit. Het **`HEIS 2026`**-raamwerk richt zich op **100+ kernstandaarden tegen 2028** verdeeld over zes pijlers:

1. **Basale gemeenschappelijkheid**: terminologie, unieke digitale identificatiecodes en coderingsregels
2. **Breinachtige en intelligente verwerking**: cerebrum/cerebellum-AI-architecturen, trainingspipelines en datalevenscyclus
3. **Ledematen en componenten**: geïntegreerde elektrische gewrichten, behendige robothanden, structurele modules en interfaces
4. **Complete machines en systemen**: integratieprotocollen, aanpassingsvermogen aan de omgeving en simulatie-/veldevaluatie
5. **Toepassingsscenario's**: gestructureerde en semigestructureerde inzetregels (productie, logistiek, zorg, dienstverlening)
6. **Veiligheid en ethiek**: botsveiligheid, cyberbeveiliging, openbaarmaking van machine-identiteit en waarborgen tegen emotionele afhankelijkheid

| Standaard | Niveau | Reikwijdte | Praktische impact |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Nationaal | Simulatietestplatforms | Standaardiseert virtuele validatie voorafgaand aan fysieke inzet |
| **`GB/T 48317`-serie** | Nationaal | Algemene vereisten voor humanoïden, perceptie, planning, bewegingsbesturing en manipulatie | Gedeelde technische basislijn op systeemniveau |
| **`SJ/T 12353`** | Industrie | Inrichting van fysieke trainingslocaties | Standaardiseert de indeling van faciliteiten voor dataverzameling (bijv. Shanghai) |
| **`SJ/T 12354`** | Industrie | Beheer van trainingsdata voor Embodied AI | Reguleert verzameling, opschoning, labeling en levenscyclusbeveiliging |
| **`SJ/T 12355`** | Industrie | **Intelligentieclassificatie (`L0–L5`)** | Evalueert L0 (vooraf ingesteld) tot L5 (zelf-evoluerende autonomie) via een 4-assig radarprofiel (perceptie, besluitvorming, uitvoering, samenwerking) |
| **`SJ/T 12356`** | Industrie | Geïntegreerde elektrisch aangedreven gewrichten | Harmoniseert mechanische en communicatie-interfaces, EMC en veiligheidstestmethoden |
| **`SJ/T 12357`** | Industrie | Meer-vingerige behendige robothanden | Definieert gedeelde meetwaarden voor grijpkracht, besturingsinterface, feedback en draagvermogen |

Officiële referenties: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Chinese open-source referentieplatforms voor humanoïden

| Platform (Org. / Stad) | Type | Belangrijkste open repositories | Technische hoogtepunten |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Nationaal open platform (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAD/handleidingen op ware grootte, **ROS-vrije lichtgewicht C++-besturing** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Nationaal open platform | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | Elektrische humanoïde URDF/documentatie, **IsaacLab RL + MuJoCo sim-to-sim**, `XR-1` cross-embodiment VLA, **RoboMIND**-benchmark |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Commerciële open-sourcestack | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Volledige BOM, STEP/CAD, assemblage-SOP's, **`AimRT`** C++-middleware (ROS 2/gRPC/HTTP), `AgiBot World`-trajectcorpus |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | De facto onderzoeksstandaard voor hardware | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Betaalbare G1/H1/R1-platforms gekoppeld aan CycloneDDS SDK en MuJoCo/IsaacLab-trainingspipelines |

---

## 3. Wereldwijde veiligheids-, ethiek- en interoperabiliteitsstandaarden

### 3.1 Waarom traditionele `STO` tekortschiet voor humanoïden
Bij statisch stabiele industriële robotarmen of rijdende AMR's brengt het uitschakelen van het motorkoppel via **`STO (Safe Torque Off)`** de machine veilig tot stilstand. Bij een **dynamisch stabiele humanoïde** van 40–90 kg veroorzaakt het abrupt wegnemen van het koppel een ongecontroleerde val en gevaar voor kinetische impact. Opkomende standaarden zoals **`ISO 25785-1`** leggen daarom de nadruk op **Safe Active Damping**, gecontroleerde kniel-/parkeerovergangen, **veiligheidsafstanden voor valzones**, dubbele encoders en fail-safe mechanische remmen.

| Standaard / Raamwerk | Instantie / Regio | Status | Kernfocus |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Deel 1 & 2) | ISO/TC 299 (Wereldwijd) | Gepubliceerd (2025) | Principe voor toepassingsveiligheid, neemt cobot-limieten uit `ISO/TS 15066` op, voegt cyberbeveiligingseisen toe |
| **`ISO 25785-1`** | ISO/TC 299 (Wereldwijd) | Ontwerp (CD) | Dynamisch stabiele industriële mobiele robots (actieve stabiliteit, valzones, instortingsgevaren) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Wereldwijd) | Gepubliceerd | Besturings-PL, functionele veiligheid (SIL) en cyberbeveiliging voor robots |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (VS) | Gepubliceerd | Amerikaanse veiligheid voor industriële robots en elektrische/batterij-/functionele veiligheid voor commerciële AMR's |
| **Machineverordening `(EU) 2023/1230` & EU AI Act** | Europese Unie | Verplicht jan 2027 | Verplichte conformiteitsbeoordeling voor AI-veiligheidsfuncties en cyberbeveiliging |
| **`IEEE 1872 / 1872.1` & `7000`-serie** | IEEE SA (Wereldwijd) | Gepubliceerd | Ontologieën voor robottaakrepresentatie en ethisch verantwoord systeemontwerp |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | Gepubliceerd | Vlootinteroperabiliteit tussen meerdere leveranciers (deuren, liften, verkeer, opladen) |

---

## 4. 7-laags technische kernstack voor humanoïden

| Laag | Verantwoordelijkheid | Belangrijkste standaarden / tech | Open-sourcevoorbeelden in deze atlas |
| :---: | :--- | :--- | :--- |
| **L1. Actuatoren en mechanica** | Koppeldichtheid, backdrivability, interfaces | QDD, harmonic drive, planetaire rollenspindel, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Real-time veldbus en voeding** | Deterministische gewrichtsregellussen van 1 kHz+ | **EtherCAT** (volledig lichaam), **CAN-FD** (`ISO 11898-1`, handen/knooppunten), 48–72V-bus | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Kinematica- en fysicaformaten** | Simulatie- en digital-twinbeschrijvingen | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Runtime-middleware** | Berichtuitwisseling tussen nodes en hardware-abstractie | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, ROS-vrij C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Locomotie en WBC** | Balans, herstel na schokken, bewegingsregistratie | ZMP, Convex MPC + QP WBC, parallelle RL sim-to-real, teleop/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Vision-language-instructies naar continue acties | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Logging- en datasetformaten** | Multimodale opname en cross-embodiment training | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
