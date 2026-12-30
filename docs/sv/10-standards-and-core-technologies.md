# 10. Gemensamma standarder för humanoider, Kinas plattformar med öppen källkod och kärnteknikstack

> `as_of_date`: `2026-12-30`
> Länkade dataset: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Denna rapport sammanställer (1) Kinas nationella standarder och branschstandarder för humanoider från 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) Kinas flaggskeppsplattformar för humanoider med öppen källkod (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) internationella säkerhets- och interoperabilitetsstandarder (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), samt (4) den **gemensamma teknikstacken i 7 lager för humanoider** från hårdvaruaktuatorer till Physical AI.

---

## 1. Kinas gemensamma standarder för humanoider (`MIIT/TC8` · `HEIS 2026`)

Under ledning av Ministry of Industry and Information Technology (MIIT), SAMR/SAC och **Humanoid Robot and Embodied Intelligence Standardization Technical Committee (`MIIT/TC8`)** genomför Kina världens första heltäckande nationella standardiseringsprogram för humanoider. Ramverket **`HEIS 2026`** siktar på **100+ nyckelstandarder till 2028** inom sex pelare:

1. **Grundläggande gemensamheter**: terminologi, unika digitala identifierare och kodningsregler
2. **Hjärnliknande och intelligent databehandling**: AI-arkitekturer för cerebrum/cerebellum, träningspipelines och datalivscykel
3. **Lemmar och komponenter**: integrerade elektriska leder, fingerfärdiga händer, strukturmoduler och gränssnitt
4. **Kompletta maskiner och system**: integrationsprotokoll, miljöanpassningsförmåga samt utvärdering i simulering och fält
5. **Tillämpningsscenarier**: regler för driftsättning i strukturerade och halvstrukturerade miljöer (tillverkning, logistik, vård, service)
6. **Säkerhet och etik**: kollisionssäkerhet, cybersäkerhet, upplysning om maskinidentitet samt skydd mot känslomässigt beroende

| Standard | Nivå | Omfattning | Praktisk påverkan |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Nationell | Plattformar för simuleringstestning | Standardiserar virtuell validering före fysisk driftsättning |
| **`GB/T 48317`-serien** | Nationell | Allmänna krav för humanoider samt krav på perception, planering, rörelsestyrning och manipulation | Gemensam teknisk baslinje på systemnivå |
| **`SJ/T 12353`** | Bransch | Uppbyggnad av fysiska träningsanläggningar | Standardiserar utformning av anläggningar för datainsamling (t.ex. Shanghai) |
| **`SJ/T 12354`** | Bransch | Hantering av träningsdata för Embodied AI | Styr insamling, rensning, annotering och livscykelsäkerhet |
| **`SJ/T 12355`** | Bransch | **Intelligensgradering (`L0–L5`)** | Utvärderar L0 (förinställd) till L5 (självutvecklande autonomi) via en 4-axlig radarprofil (perception, beslut, exekvering, samarbete) |
| **`SJ/T 12356`** | Bransch | Integrerade eldrivna leder | Harmoniserar mekaniska och kommunikationsmässiga gränssnitt, EMC och säkerhetstestmetoder |
| **`SJ/T 12357`** | Bransch | Flerfingrade fingerfärdiga händer | Definierar gemensamma mätvärden för greppkraft, styrgränssnitt, återkoppling och nyttolast |

Officiella referenser: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Kinas referensplattformar för humanoider med öppen källkod

| Plattform (org. / stad) | Typ | Centrala öppna kodarkiv | Tekniska höjdpunkter |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Nationell öppen plattform (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | Fullskalig CAD/manualer, **ROS-fri lättviktsstyrning i C++** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Nationell öppen plattform | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | Elektrisk humanoid-URDF/dokumentation, **IsaacLab RL + MuJoCo sim-to-sim**, `XR-1` plattformsoberoende VLA, **RoboMIND**-riktmärke |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Kommersiell stack med öppen källkod | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Komplett BOM, STEP/CAD, monterings-SOP:er, **`AimRT`** C++-mellanvara (ROS 2/gRPC/HTTP), `AgiBot World`-trajektoriekorpus |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | De facto-forskningsstandard för hårdvara | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Kostnadseffektiva G1/H1/R1-plattformar kombinerade med CycloneDDS SDK och träningspipelines för MuJoCo/IsaacLab |

---

## 3. Globala standarder för säkerhet, etik och interoperabilitet

### 3.1 Varför traditionell `STO` inte räcker för humanoider
I statiskt stabila industriarmar eller hjuldrivna AMR-robotar stoppar ett avbrott av motorns vridmoment via **`STO (Safe Torque Off)`** maskinen på ett säkert sätt. Hos en 40–90 kg **dynamiskt stabil humanoid** orsakar ett plötsligt momentbortfall en okontrollerad kollaps och en kinetisk kollisionsrisk. Framväxande standarder såsom **`ISO 25785-1`** betonar därför **säker aktiv dämpning** (Safe Active Damping), kontrollerade övergångar till knästående/parkerat läge, **säkerhetsavstånd för fallzoner**, dubbla pulsgivare (enkodrar) och felsäkra mekaniska bromsar.

| Standard / ramverk | Organ / region | Status | Huvudfokus |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Del 1 & 2) | ISO/TC 299 (Globalt) | Publicerad (2025) | Princip för applikationssäkerhet, införlivar cobot-gränsvärden från `ISO/TS 15066`, lägger till cybersäkerhetskrav |
| **`ISO 25785-1`** | ISO/TC 299 (Globalt) | Utkast (CD) | Dynamiskt stabila industriella mobila robotar (aktiv stabilitet, fallzoner, kollapsrisker) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Globalt) | Publicerad | Styrning PL, funktionssäkerhet (SIL) och cybersäkerhet för robotar |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (USA) | Publicerad | Amerikansk säkerhet för industrirobotar samt el-, batteri- och funktionssäkerhet för kommersiella AMR |
| **Maskinförordningen `(EU) 2023/1230` & EU:s AI-förordning** | Europeiska unionen | Obligatorisk jan 2027 | Obligatorisk bedömning av överensstämmelse för AI-säkerhetsfunktioner och cybersäkerhet |
| **`IEEE 1872 / 1872.1` & `7000`-serien** | IEEE SA (Globalt) | Publicerad | Ontologier för representation av robotuppgifter och etiskt utformad systemdesign |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | Publicerad | Interoperabilitet mellan flottor från flera leverantörer (dörrar, hissar, trafik, laddning) |

---

## 4. Kärnteknikstack i 7 lager för humanoider

| Lager | Ansvarsområde | Centrala standarder / teknik | Exempel med öppen källkod i denna atlas |
| :---: | :--- | :--- | :--- |
| **L1. Aktuatorer & mekanik** | Momentdensitet, bakåtdrivbarhet, gränssnitt | QDD, harmonisk växel (harmonic drive), planetrullskruv, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Realtidsfältbuss & kraft** | Deterministiska reglerloopar för leder på 1 kHz+ | **EtherCAT** (helkropp), **CAN-FD** (`ISO 11898-1`, händer/noder), 48–72V-buss | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Kinematik- & fysikformat** | Simulerings- och digitala tvillingbeskrivningar | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Körtidsmellanvara** | Meddelandehantering mellan noder & hårdvaruabstraktion | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, ROS-fri C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Lokomotion & WBC** | Balans, stötåterhämtning, rörelsespårning | ZMP, konvex MPC + QP WBC, parallell RL sim-to-real, teleoperation/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Syn- och språkinstruktioner till kontinuerliga handlingar | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Loggnings- & datasetformat** | Multimodal inspelning & plattformsoberoende träning | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
