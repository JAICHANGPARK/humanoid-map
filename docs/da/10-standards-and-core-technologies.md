# 10. Fælles standarder for humanoider, Kinas open source-platforme og kerneteknologistak

> `as_of_date`: `2026-12-30`
> Tilknyttede datasæt: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Denne rapport samler (1) Kinas nationale og branchespecifikke humanoidstandarder for 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) Kinas førende open source-referenceplatforme for humanoider (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) internationale sikkerheds- og interoperabilitetsstandarder (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) og (4) den **7-lags fælles teknologistak for humanoider** fra hardwareaktuatorer til Physical AI.

---

## 1. Kinas fælles standarder for humanoider (`MIIT/TC8` · `HEIS 2026`)

Under ledelse af Ministry of Industry and Information Technology (MIIT), SAMR/SAC og **Humanoid Robot and Embodied Intelligence Standardization Technical Committee (`MIIT/TC8`)** gennemfører Kina verdens første nationale full-stack standardiseringsprogram for humanoider. **`HEIS 2026`**-rammeværket sigter mod **100+ nøglestandarder inden 2028** på tværs af seks søjler:

1. **Grundlæggende fællestræk**: terminologi, unikke digitale identifikatorer og kodningsregler
2. **Hjernelignende og intelligent databehandling**: cerebrum/cerebellum AI-arkitekturer, træningspipelines og datalivscyklus
3. **Lemmer og komponenter**: integrerede elektriske led, fingerfærdige hænder, strukturelle moduler og grænseflader
4. **Komplette maskiner og systemer**: integrationsprotokoller, miljøtilpasningsevne samt simulerings- og feltevaluering
5. **Anvendelsesscenarier**: strukturerede og semistrukturerede udrulningsregler (produktion, logistik, pleje, service)
6. **Sikkerhed og etik**: kollisionssikkerhed, cybersikkerhed, oplysning om maskinidentitet og værn mod følelsesmæssig afhængighed

| Standard | Niveau | Omfang | Praktisk betydning |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | National | Simuleringstestplatforme | Standardiserer virtuel validering før fysisk udrulning |
| **`GB/T 48317`-serien** | National | Generelle krav til humanoider samt krav til perception, planlægning, bevægelseskontrol og manipulation | Fælles teknisk basislinje på systemniveau |
| **`SJ/T 12353`** | Branche | Opbygning af fysiske træningsfaciliteter | Standardiserer indretning af faciliteter til dataindsamling (f.eks. Shanghai) |
| **`SJ/T 12354`** | Branche | Håndtering af træningsdata til Embodied AI | Regulerer indsamling, rensning, annotering og livscyklussikkerhed |
| **`SJ/T 12355`** | Branche | **Intelligensklassificering (`L0–L5`)** | Evaluerer L0 (forudindstillet) til L5 (selvudviklende autonomi) via en 4-akset radarprofil (perception, beslutning, udførelse, samarbejde) |
| **`SJ/T 12356`** | Branche | Integrerede elektriske drevled | Harmoniserer mekaniske/kommunikationsmæssige grænseflader, EMC og sikkerhedstestmetoder |
| **`SJ/T 12357`** | Branche | Flerfingrede fingerfærdige hænder | Definerer fælles målepunkter for gribekraft, styringsgrænseflade, feedback og nyttelast |

Officielle referencer: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Kinas open source-referenceplatforme for humanoider

| Platform (Org / By) | Type | Vigtige åbne repositories | Tekniske højdepunkter |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | National åben platform (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAD/manualer i fuld størrelse, **ROS-fri letvægts C++-styring** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | National åben platform | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF/dokumentation til elektrisk humanoid, **IsaacLab RL + MuJoCo sim-to-sim**, `XR-1` cross-embodiment VLA, **RoboMIND**-benchmark |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Kommerciel open source-stak | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Komplet BOM, STEP/CAD, monterings-SOP'er, **`AimRT`** C++-middleware (ROS 2/gRPC/HTTP), `AgiBot World`-trajektoriekorpus |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | De facto forskningsstandard for hardware | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Prisvenlige G1/H1/R1-platforme kombineret med CycloneDDS SDK og MuJoCo/IsaacLab-træningspipelines |

---

## 3. Globale standarder for sikkerhed, etik og interoperabilitet

### 3.1 Hvorfor traditionel `STO` er utilstrækkelig til humanoider
I statisk stabile industrirobotarme eller hjulbaserede AMR'er bringer afbrydelse af motormoment via **`STO (Safe Torque Off)`** maskinen sikkert til standsning. I en **dynamisk stabil humanoid** på 40–90 kg forårsager en pludselig fjernelse af drejningsmomentet et ukontrolleret sammenbrud og risiko for kinetisk sammenstød. Nye standarder som **`ISO 25785-1`** lægger derfor vægt på **Safe Active Damping**, kontrollerede knælende/parkerende overgange, **sikkerhedsafstande for faldzone**, dobbelte enkodere og fejlsikre mekaniske bremser.

| Standard / Rammeværk | Organ / Region | Status | Hovedfokus |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Del 1 og 2) | ISO/TC 299 (Global) | Udgivet (2025) | Princippet om anvendelsessikkerhed, inkorporerer `ISO/TS 15066` cobot-grænser og tilføjer krav til cybersikkerhed |
| **`ISO 25785-1`** | ISO/TC 299 (Global) | Udkast (CD) | Dynamisk stabile mobile industrirobotter (aktiv stabilitet, faldzoner, sammenbrudsrisici) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Global) | Udgivet | Styring PL, funktionel sikkerhed (SIL) og robotcybersikkerhed |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (USA) | Udgivet | Amerikansk sikkerhed for industrirobotter og elektrisk/batteri-/funktionel sikkerhed for kommercielle AMR'er |
| **Maskinforordningen `(EU) 2023/1230` & EU's AI-forordning** | Den Europæiske Union | Obligatorisk jan. 2027 | Obligatorisk overensstemmelsesvurdering for AI-sikkerhedsfunktioner og cybersikkerhed |
| **`IEEE 1872 / 1872.1` & `7000`-serien** | IEEE SA (Global) | Udgivet | Ontologier til repræsentation af robotopgaver og etisk afstemt systemdesign |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | Udgivet | Flådeinteroperabilitet på tværs af producenter (døre, elevatorer, trafik, opladning) |

---

## 4. 7-lags kerneteknologistak for humanoider

| Lag | Ansvarsområde | Nøglestandarder / Teknologi | Open source-eksempler i dette atlas |
| :---: | :--- | :--- | :--- |
| **L1. Aktuatorer og mekanik** | Momenttæthed, backdrivability, grænseflader | QDD, harmonic drive, planetarisk rulleskrue, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Realtids-feltbus og strøm** | Deterministiske ledstyringsløkker på 1 kHz+ | **EtherCAT** (hele kroppen), **CAN-FD** (`ISO 11898-1`, hænder/noder), 48–72V bus | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Kinematik- og fysikformater** | Beskrivelser til simulering og digitale tvillinger | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Runtime-middleware** | Beskedudveksling mellem noder og hardwareabstraktion | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, ROS-fri C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Lokomotion og WBC** | Balance, stødhåndtering, bevægelsessporing | ZMP, Convex MPC + QP WBC, parallel RL sim-to-real, teleop/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Visions- og sproginstruktioner til kontinuerlige handlinger | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Logning og datasætformater** | Multimodal optagelse og cross-embodiment-træning | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
