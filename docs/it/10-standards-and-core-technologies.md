# 10. Standard comuni per i robot umanoidi, piattaforme open source cinesi e stack tecnologico principale

> `as_of_date`: `2026-12-30`
> Dataset collegati: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Questo report riunisce (1) gli standard nazionali e industriali cinesi del 2026 per i robot umanoidi (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) le principali piattaforme di riferimento open source cinesi per robot umanoidi (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) gli standard internazionali di sicurezza e interoperabilità (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`) e (4) lo **stack tecnologico comune a 7 livelli per robot umanoidi**, dagli attuatori hardware alla Physical AI.

---

## 1. Standard comuni cinesi per i robot umanoidi (`MIIT/TC8` · `HEIS 2026`)

Guidata dal Ministry of Industry and Information Technology (MIIT), da SAMR/SAC e dal **Humanoid Robot and Embodied Intelligence Standardization Technical Committee (`MIIT/TC8`)**, la Cina sta attuando il primo programma nazionale full-stack al mondo di standardizzazione per robot umanoidi. Il quadro **`HEIS 2026`** punta a **100+ standard chiave entro il 2028** lungo sei pilastri:

1. **Elementi comuni di base**: terminologia, identificatori digitali univoci e regole di codifica
2. **Calcolo brain-like e intelligente**: architetture AI cerebrum/cerebellum, pipeline di addestramento e ciclo di vita dei dati
3. **Arti e componenti**: giunti elettrici integrati, mani destre, moduli strutturali e interfacce
4. **Macchine complete e sistemi**: protocolli di integrazione, adattabilità ambientale e valutazione in simulazione e sul campo
5. **Scenari applicativi**: regole di impiego in ambienti strutturati e semistrutturati (manifattura, logistica, assistenza, servizi)
6. **Sicurezza ed etica**: sicurezza nelle collisioni, cybersicurezza, dichiarazione dell'identità della macchina e tutele contro la dipendenza emotiva

| Standard | Livello | Ambito | Impatto pratico |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Nazionale | Piattaforme di test in simulazione | Standardizza la validazione virtuale prima dell'impiego fisico |
| **Serie `GB/T 48317`** | Nazionale | Requisiti generali per umanoidi, percezione, pianificazione, controllo del movimento e manipolazione | Baseline tecnica condivisa a livello di sistema |
| **`SJ/T 12353`** | Industriale | Costruzione di siti fisici di addestramento | Standardizza i layout delle strutture di raccolta dati (ad es. Shanghai) |
| **`SJ/T 12354`** | Industriale | Gestione dei dati di addestramento per l'Embodied AI | Regola raccolta, pulizia, etichettatura e sicurezza lungo il ciclo di vita |
| **`SJ/T 12355`** | Industriale | **Classificazione dell'intelligenza (`L0–L5`)** | Valuta da L0 (preimpostato) a L5 (autonomia auto-evolutiva) tramite un profilo radar a 4 assi (percezione, decisione, esecuzione, collaborazione) |
| **`SJ/T 12356`** | Industriale | Giunti integrati ad azionamento elettrico | Armonizza interfacce meccaniche e di comunicazione, EMC e metodi di prova di sicurezza |
| **`SJ/T 12357`** | Industriale | Mani destre multifinger | Definisce metriche condivise per forza di presa, interfaccia di controllo, feedback e carico utile |

Riferimenti ufficiali: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Piattaforme di riferimento open source cinesi per robot umanoidi

| Piattaforma (Org / Città) | Tipo | Repository aperti principali | Punti salienti tecnici |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Piattaforma nazionale aperta (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAD/manuali full-size, **controllo C++ leggero senza ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), RL su Isaac Gym |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Piattaforma nazionale aperta | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF/documentazione per umanoide elettrico, **IsaacLab RL + sim-to-sim MuJoCo**, VLA cross-embodiment `XR-1`, benchmark **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Stack commerciale open source | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | BOM completa, STEP/CAD, SOP di assemblaggio, middleware C++ **`AimRT`** (ROS 2/gRPC/HTTP), corpus di traiettorie `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | Standard hardware di fatto per la ricerca | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Piattaforme G1/H1/R1 a basso costo abbinate a SDK CycloneDDS e pipeline di addestramento MuJoCo/IsaacLab |

---

## 3. Standard globali di sicurezza, etica e interoperabilità

### 3.1 Perché il tradizionale `STO` non è sufficiente per gli umanoidi
Nei bracci industriali staticamente stabili o negli AMR su ruote, l'interruzione della coppia motore tramite **`STO (Safe Torque Off)`** arresta la macchina in sicurezza. In un **umanoide dinamicamente stabile** da 40–90 kg, la rimozione improvvisa della coppia provoca un collasso incontrollato e un rischio di impatto cinetico. Standard emergenti come **`ISO 25785-1`** pongono quindi l'accento su **Safe Active Damping**, transizioni controllate di inginocchiamento/parcheggio, **distanze di separazione della zona di caduta**, doppi encoder e freni meccanici fail-safe.

| Standard / Quadro | Ente / Regione | Stato | Focus principale |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Parti 1 e 2) | ISO/TC 299 (Globale) | Pubblicato (2025) | Principio di sicurezza applicativa, integra i limiti cobot di `ISO/TS 15066`, aggiunge requisiti di cybersicurezza |
| **`ISO 25785-1`** | ISO/TC 299 (Globale) | Bozza (CD) | Robot mobili industriali dinamicamente stabili (stabilità attiva, zone di caduta, rischi di collasso) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Globale) | Pubblicato | PL di controllo, sicurezza funzionale (SIL) e cybersicurezza dei robot |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | Pubblicato | Sicurezza dei robot industriali USA e sicurezza elettrica/batteria/funzionale degli AMR commerciali |
| **Regolamento Macchine `(EU) 2023/1230` e EU AI Act** | Unione Europea | Obbligatorio gen 2027 | Valutazione di conformità obbligatoria per funzioni di sicurezza AI e cybersicurezza |
| **`IEEE 1872 / 1872.1` e Serie `7000`** | IEEE SA (Globale) | Pubblicato | Ontologie per la rappresentazione dei compiti dei robot e progettazione di sistemi eticamente allineata |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | Pubblicato | Interoperabilità di flotte multi-vendor (porte, ascensori, traffico, ricarica) |

---

## 4. Stack tecnico principale a 7 livelli per robot umanoidi

| Livello | Responsabilità | Standard / Tecnologie chiave | Esempi open source in questo atlante |
| :---: | :--- | :--- | :--- |
| **L1. Attuatori e meccanica** | Densità di coppia, retroazionabilità, interfacce | QDD, riduttore armonico, vite a rulli planetari, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Fieldbus real-time e alimentazione** | Cicli di controllo deterministici dei giunti a 1 kHz+ | **EtherCAT** (corpo intero), **CAN-FD** (`ISO 11898-1`, mani/nodi), bus 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Formati cinematici e fisici** | Descrizioni per simulazione e gemelli digitali | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Middleware runtime** | Messaggistica tra nodi e astrazione hardware | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ senza ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Locomozione e WBC** | Equilibrio, recupero dagli impatti, tracciamento del movimento | ZMP, Convex MPC + QP WBC, RL parallelo sim-to-real, teleoperazione/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Da istruzioni vision-language ad azioni continue | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Formati di logging e dataset** | Registrazione multimodale e addestramento cross-embodiment | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
