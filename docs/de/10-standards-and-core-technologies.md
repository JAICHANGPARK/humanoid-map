# 10. Gemeinsame Standards für Humanoide, chinesische Open-Source-Plattformen und der zentrale Technologie-Stack

> `as_of_date`: `2026-12-30`
> Verknüpfte Datensätze: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Dieser Bericht fasst (1) Chinas nationale und branchenspezifische Humanoid-Standards von 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) Chinas führende Open-Source-Referenzplattformen für Humanoide (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) internationale Sicherheits- und Interoperabilitätsstandards (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) sowie (4) den **7-stufigen gemeinsamen Technologie-Stack für Humanoide** von Hardware-Aktoren bis hin zu Physical AI zusammen.

---

## 1. Chinas gemeinsame Humanoid-Standards (`MIIT/TC8` · `HEIS 2026`)

Unter der Leitung des Ministeriums für Industrie und Informationstechnik (MIIT), der SAMR/SAC sowie des **Technischen Komitees für Standardisierung humanoider Roboter und verkörperter Intelligenz (`MIIT/TC8`)** setzt China das weltweit erste nationale Full-Stack-Standardisierungsprogramm für Humanoide um. Das Rahmenwerk **`HEIS 2026`** zielt auf **100+ Schlüsselstandards bis 2028** über sechs Säulen hinweg ab:

1. **Grundlegende Gemeinsamkeiten**: Terminologie, eindeutige digitale Kennungen und Kodierungsregeln
2. **Gehirnähnliches und intelligentes Rechnen**: Großhirn-/Kleinhirn-KI-Architekturen, Trainings-Pipelines und Datenlebenszyklus
3. **Gliedmaßen und Komponenten**: integrierte elektrische Gelenke, geschickte Hände, Strukturmodule und Schnittstellen
4. **Gesamtsysteme und Maschinen**: Integrationsprotokolle, Umweltanpassungsfähigkeit sowie Simulations- und Feldevaluierung
5. **Anwendungsszenarien**: strukturierte und halbstrukturierte Einsatzregeln (Fertigung, Logistik, Pflege, Service)
6. **Sicherheit und Ethik**: Kollisionssicherheit, Cybersicherheit, Offenlegung der Maschinenidentität und Schutzmaßnahmen gegen emotionale Abhängigkeit

| Standard | Ebene | Geltungsbereich | Praktische Auswirkung |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | National | Simulationstestplattformen | Standardisiert die virtuelle Validierung vor dem physischen Einsatz |
| **`GB/T 48317` Serie** | National | Allgemeine Anforderungen an Humanoide sowie Anforderungen an Wahrnehmung, Planung, Bewegungssteuerung und Manipulation | Gemeinsame technische Basislinie auf Systemebene |
| **`SJ/T 12353`** | Branche | Aufbau physischer Trainingsstätten | Standardisiert das Layout von Datenerfassungseinrichtungen (z. B. Shanghai) |
| **`SJ/T 12354`** | Branche | Datenmanagement für das Training von Embodied AI | Regelt Erfassung, Bereinigung, Kennzeichnung und Lebenszyklussicherheit |
| **`SJ/T 12355`** | Branche | **Intelligenzeinstufung (`L0–L5`)** | Bewertet L0 (voreingestellt) bis L5 (selbstevolvierende Autonomie) über ein 4-Achsen-Radarprofil (Wahrnehmung, Entscheidung, Ausführung, Kollaboration) |
| **`SJ/T 12356`** | Branche | Integrierte elektrische Antriebsgelenke | Harmonisiert mechanische und Kommunikationsschnittstellen, EMV sowie Sicherheitstestmethoden |
| **`SJ/T 12357`** | Branche | Mehrfingrige geschickte Hände | Definiert gemeinsame Greifkraft-, Steuerungsschnittstellen-, Feedback- und Nutzlastmetriken |

Offizielle Referenzen: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Chinas Open-Source-Referenzplattformen für Humanoide

| Plattform (Org. / Stadt) | Typ | Wichtige offene Repositories | Technische Highlights |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Nationale offene Plattform (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | Vollständige CAD-Daten/Handbücher, **ROS-freie schlanke C++-Steuerung** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Nationale offene Plattform | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | Elektrischer Humanoid mit URDF/Dokumentation, **IsaacLab RL + MuJoCo Sim-to-Sim**, `XR-1` Cross-Embodiment-VLA, **RoboMIND**-Benchmark |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Kommerzieller Open-Source-Stack | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Vollständige Stückliste (BOM), STEP/CAD, Montage-SOPs, **`AimRT`** C++-Middleware (ROS 2/gRPC/HTTP), `AgiBot World`-Trajektorienkorpus |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | De-facto-Forschungsstandard für Hardware | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Kostengünstige G1/H1/R1-Plattformen kombiniert mit CycloneDDS SDK und MuJoCo/IsaacLab-Trainings-Pipelines |

---

## 3. Globale Sicherheits-, Ethik- und Interoperabilitätsstandards

### 3.1 Warum herkömmliches `STO` bei Humanoiden nicht ausreicht
Bei statisch stabilen Industrie-Roboterarmen oder radgetriebenen AMRs bringt das Abschalten des Motordrehmoments über **`STO (Safe Torque Off)`** die Maschine sicher zum Stillstand. Bei einem 40–90 kg schweren, **dynamisch stabilen Humanoiden** führt ein abruptes Abschalten des Drehmoments zu einem unkontrollierten Zusammenbruch und einer kinetischen Aufprallgefahr. Neue Standards wie **`ISO 25785-1`** legen daher den Schwerpunkt auf **Safe Active Damping**, kontrollierte Knie-/Parkübergänge, **Sturzbereich-Sicherheitsabstände**, duale Encoder und ausfallsichere mechanische Bremsen.

| Standard / Rahmenwerk | Gremium / Region | Status | Hauptfokus |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Teile 1 & 2) | ISO/TC 299 (Global) | Veröffentlicht (2025) | Anwendungssicherheitsprinzip, integriert `ISO/TS 15066` Cobot-Grenzwerte, ergänzt Cybersicherheitsanforderungen |
| **`ISO 25785-1`** | ISO/TC 299 (Global) | Entwurf (CD) | Dynamisch stabile industrielle mobile Roboter (aktive Stabilität, Sturzbereiche, Kollapsgefahren) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Global) | Veröffentlicht | Steuerungs-PL, funktionale Sicherheit (SIL) und Roboter-Cybersicherheit |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | Veröffentlicht | US-Industrierobotersicherheit sowie elektrische, Batterie- und funktionale Sicherheit kommerzieller AMRs |
| **Maschinenverordnung `(EU) 2023/1230` & EU AI Act** | Europäische Union | Verpflichtend ab Jan. 2027 | Verpflichtende Konformitätsbewertung für KI-Sicherheitsfunktionen und Cybersicherheit |
| **`IEEE 1872 / 1872.1` & `7000`-Serie** | IEEE SA (Global) | Veröffentlicht | Ontologien für die Roboter-Aufgabendarstellung und ethisch ausgerichtetes Systemdesign |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapur) | Veröffentlicht | Herstellerübergreifende Flotteninteroperabilität (Türen, Aufzüge, Verkehr, Laden) |

---

## 4. 7-stufiger technischer Kern-Stack für Humanoide

| Schicht | Zuständigkeit | Wichtige Standards / Technologien | Open-Source-Beispiele in diesem Atlas |
| :---: | :--- | :--- | :--- |
| **L1. Aktoren & Mechanik** | Drehmomentdichte, Rücktreibbarkeit, Schnittstellen | QDD, Harmonic Drive, Planetenrollengewindetrieb, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Echtzeit-Feldbus & Leistung** | Deterministische Gelenkregelkreise mit 1 kHz+ | **EtherCAT** (Ganzkörper), **CAN-FD** (`ISO 11898-1`, Hände/Knoten), 48–72V-Bus | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Kinematik- & Physikformate** | Simulations- und Digital-Twin-Beschreibungen | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Laufzeit-Middleware** | Inter-Node-Kommunikation & Hardware-Abstraktion | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, ROS-freies C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Lokomotion & WBC** | Gleichgewicht, Stoßkompensation, Bewegungsverfolgung | ZMP, Convex MPC + QP WBC, paralleles RL Sim-to-Real, Teleoperation/Retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Vision-Language-Anweisungen zu kontinuierlichen Aktionen | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Logging- & Datensatzformate** | Multimodale Aufzeichnung & Cross-Embodiment-Training | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
