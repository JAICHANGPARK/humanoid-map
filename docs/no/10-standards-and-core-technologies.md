# 10. Felles humanoidstandarder, Kinas plattformer med åpen kildekode og kjerneteknologistakk

> `as_of_date`: `2026-12-30`
> Koblede datasett: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Denne rapporten sammenfatter (1) Kinas nasjonale og bransjespesifikke humanoidstandarder for 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) Kinas flaggskip innen referanseplattformer med åpen kildekode for humanoider (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) internasjonale standarder for sikkerhet og interoperabilitet (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), og (4) den **7-lags felles teknologistakken for humanoider** fra maskinvareaktuatorer til fysisk AI.

---

## 1. Kinas felles humanoidstandarder (`MIIT/TC8` · `HEIS 2026`)

Ledet av Ministry of Industry and Information Technology (MIIT), SAMR/SAC og **Humanoid Robot and Embodied Intelligence Standardization Technical Committee (`MIIT/TC8`)**, gjennomfører Kina verdens første fullstakk nasjonale standardprogram for humanoide roboter. Rammeverket **`HEIS 2026`** sikter mot **100+ nøkkelstandarder innen 2028** på tvers av seks søyler:

1. **Grunnleggende fellesstandarder**: terminologi, unike digitale identifikatorer og koderegler
2. **Hjernelignende og intelligent databehandling**: AI-arkitekturer for storhjerne/lillehjerne, treningspipelines og datalivssyklus
3. **Lemmer og komponenter**: integrerte elektriske ledd, fingerferdige hender, strukturelle moduler og grensesnitt
4. **Komplette maskiner og systemer**: integrasjonsprotokoller, miljøtilpasningsevne og simulerings-/feltevaluering
5. **Bruksscenarier**: strukturerte og halvstrukturerte utrullingsregler (produksjon, logistikk, omsorg, service)
6. **Sikkerhet og etikk**: kollisjonssikkerhet, cybersikkerhet, opplysning om maskinidentitet og vern mot emosjonell avhengighet

| Standard | Nivå | Omfang | Praktisk betydning |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Nasjonal | Plattformer for simuleringstesting | Standardiserer virtuell validering før fysisk utrulling |
| **`GB/T 48317`-serien** | Nasjonal | Generelle krav til humanoider, persepsjon, planlegging, bevegelseskontroll og manipulasjon | Felles teknisk grunnlinje på systemnivå |
| **`SJ/T 12353`** | Bransje | Bygging av fysiske treningsanlegg | Standardiserer utforming av fasiliteter for datainnsamling (f.eks. Shanghai) |
| **`SJ/T 12354`** | Bransje | Håndtering av treningsdata for kroppsliggjort AI | Regulerer innsamling, rensing, merking og livssyklussikkerhet |
| **`SJ/T 12355`** | Bransje | **Intelligensgradering (`L0–L5`)** | Evaluerer L0 (forhåndsinnstilt) til L5 (selvutviklende autonomi) via en 4-akset radarprofil (persepsjon, beslutning, utførelse, samarbeid) |
| **`SJ/T 12356`** | Bransje | Integrerte elektriske drivledd | Harmoniserer mekaniske/kommunikasjonsgrensesnitt, EMC og testmetoder for sikkerhet |
| **`SJ/T 12357`** | Bransje | Flerfingrede fingerferdige hender | Definerer felles måleparametere for grepskraft, kontrollgrensesnitt, tilbakemelding og nyttelast |

Offisielle referanser: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Kinas referanseplattformer med åpen kildekode for humanoider

| Plattform (Org / By) | Type | Viktige åpne arkiver | Tekniske høydepunkter |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Nasjonal åpen plattform (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAD/manualer i full størrelse, **ROS-fri lettvekts C++-kontroll** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Nasjonal åpen plattform | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF/dokumentasjon for elektrisk humanoid, **IsaacLab RL + MuJoCo sim-to-sim**, `XR-1` tverr-kroppslig VLA, **RoboMIND**-referansetest |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Kommersiell åpen kildekode-stakk | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Komplett stykkliste (BOM), STEP/CAD, monteringsprosedyrer (SOP), **`AimRT`** C++-mellomvare (ROS 2/gRPC/HTTP), `AgiBot World`-banekorpus |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | De facto maskinvarestandard for forskning | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Rimelige G1/H1/R1-plattformer kombinert med CycloneDDS SDK og treningspipelines for MuJoCo/IsaacLab |

---

## 3. Globale standarder for sikkerhet, etikk og interoperabilitet

### 3.1 Hvorfor tradisjonell `STO` kommer til kort for humanoider
I statisk stabile industriarmer eller hjulgående AMR-er vil utkobling av motormoment via **`STO (Safe Torque Off)`** stoppe maskinen på en trygg måte. I en 40–90 kg **dynamisk stabil humanoid** fører brå fjerning av dreiemoment til en ukontrollert kollaps og fare for kinetisk sammenstøt. Fremvoksende standarder som **`ISO 25785-1`** legger derfor vekt på **Safe Active Damping** (sikker aktiv demping), kontrollerte knele-/parkeringsoverganger, **sikkerhetsavstander for fallsoner**, doble encodere og feilsikre mekaniske bremser.

| Standard / Rammeverk | Organ / Region | Status | Hovedfokus |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Del 1 og 2) | ISO/TC 299 (Globalt) | Publisert (2025) | Prinsipp for applikasjonssikkerhet, opptar cobot-grenser fra `ISO/TS 15066`, legger til krav til cybersikkerhet |
| **`ISO 25785-1`** | ISO/TC 299 (Globalt) | Utkast (CD) | Dynamisk stabile industrielle mobile roboter (aktiv stabilitet, fallsoner, kollapsfarer) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Globalt) | Publisert | Kontroll-PL, funksjonell sikkerhet (SIL) og cybersikkerhet for roboter |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (USA) | Publisert | Amerikansk sikkerhet for industriroboter og elektrisk/batteri-/funksjonssikkerhet for kommersielle AMR-er |
| **Maskinforordningen `(EU) 2023/1230` og EUs AI-forordning** | Den europeiske union | Obligatorisk jan 2027 | Obligatorisk samsvarsvurdering for AI-sikkerhetsfunksjoner og cybersikkerhet |
| **`IEEE 1872 / 1872.1` og `7000`-serien** | IEEE SA (Globalt) | Publisert | Ontologier for representasjon av robotoppgaver og etisk tilpasset systemdesign |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | Publisert | Flåteinteroperabilitet på tvers av leverandører (dører, heiser, trafikk, lading) |

---

## 4. 7-lags kjerneteknologistakk for humanoider

| Lag | Ansvarsområde | Viktige standarder / teknologi | Eksempler med åpen kildekode i dette atlaset |
| :---: | :--- | :--- | :--- |
| **L1. Aktuatorer og mekanikk** | Momenttetthet, bakdrivbarhet, grensesnitt | QDD, harmonic drive, planetarisk rulleskrue, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Sanntids feltbuss og strøm** | Deterministiske leddkontrollsløyfer på 1 kHz+ | **EtherCAT** (helkropp), **CAN-FD** (`ISO 11898-1`, hender/noder), 48–72V buss | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Kinematikk- og fysikkformater** | Beskrivelser for simulering og digital tvilling | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Kjøretidsmellomvare** | Meldingsoverføring mellom noder og maskinvareabstraksjon | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, ROS-fri C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Lokomosjon og WBC** | Balanse, støtgjenoppretting, bevegelsessporing | ZMP, Convex MPC + QP WBC, parallell RL sim-to-real, teleoperasjon/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Fysisk AI / VLA** | Visjon-språk-instruksjoner til kontinuerlige handlinger | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Logg- og datasettformater** | Multimodal opptak og tverr-kroppslig trening | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
