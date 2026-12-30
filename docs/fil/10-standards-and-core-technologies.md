# 10. Mga Karaniwang Pamantayan sa Humanoid, mga Open-Source na Plataporma ng China at Core Technology Stack

> `as_of_date`: `2026-12-30`
> Mga naka-link na dataset: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Pinagsasama-sama ng ulat na ito ang (1) mga pambansa at pang-industriyang pamantayan ng China para sa humanoid sa 2026 (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) mga pangunahing open-source na sangguniang plataporma ng China para sa humanoid (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) mga internasyonal na pamantayan sa kaligtasan at interoperability (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), at (4) ang **7-layer na karaniwang technology stack ng humanoid** mula sa mga hardware actuator hanggang sa Physical AI.

---

## 1. Mga Karaniwang Pamantayan sa Humanoid ng China (`MIIT/TC8` · `HEIS 2026`)

Sa pangunguna ng Ministry of Industry and Information Technology (MIIT), SAMR/SAC, at ng **Humanoid Robot and Embodied Intelligence Standardization Technical Committee (`MIIT/TC8`)**, isinasagawa ng China ang unang full-stack na pambansang programa ng mga pamantayan para sa humanoid sa mundo. Target ng balangkas na **`HEIS 2026`** ang **100+ pangunahing pamantayan pagsapit ng 2028** sa anim na haligi:

1. **Basic Commonality**: terminolohiya, mga natatanging digital identifier, at mga panuntunan sa pag-code
2. **Brain-like & Intelligent Computing**: mga arkitekturang AI na cerebrum/cerebellum, mga training pipeline, at lifecycle ng datos
3. **Limbs & Components**: mga pinagsamang electric joint, mga dexterous hand, mga structural module, at mga interface
4. **Complete Machines & Systems**: mga protocol sa integrasyon, pag-angkop sa kapaligiran, at pagsusuri sa simulation/field
5. **Application Scenarios**: mga panuntunan sa structured at semi-structured na pag-deploy (pagmamanupaktura, lohistika, pangangalaga, serbisyo)
6. **Safety & Ethics**: kaligtasan sa banggaan, cybersecurity, pagbubunyag ng pagkakakilanlan ng makina, at mga pananggalang laban sa emosyonal na pagdepende

| Pamantayan | Antas | Saklaw | Praktikal na Epekto |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Pambansa | Mga plataporma sa pagsusuri ng simulation | Ginagawang pamantayan ang virtual na pagpapatunay bago ang pisikal na pag-deploy |
| **Serye ng `GB/T 48317`** | Pambansa | Mga pangkalahatang pangangailangan ng humanoid, persepsyon, pagpaplano, kontrol sa paggalaw, at manipulasyon | Pinagsasaluhang teknikal na baseline sa antas ng sistema |
| **`SJ/T 12353`** | Industriya | Pagtatayo ng pisikal na lugar ng pagsasanay | Ginagawang pamantayan ang mga layout ng pasilidad sa pagkolekta ng datos (hal., Shanghai) |
| **`SJ/T 12354`** | Industriya | Pamamahala ng datos sa pagsasanay ng Embodied AI | Namamahala sa pagkolekta, paglilinis, paglalagay ng label, at seguridad ng lifecycle |
| **`SJ/T 12355`** | Industriya | **Pagmamarka ng katalinuhan (`L0–L5`)** | Sinusuri ang L0 (preset) hanggang L5 (nagsasariling pag-unlad na awtonomiya) sa pamamagitan ng 4-axis radar profile (persepsyon, desisyon, pagpapatupad, kolaborasyon) |
| **`SJ/T 12356`** | Industriya | Mga pinagsamang electric-drive joint | Pinag-iisa ang mga mekanikal/komunikasyong interface, EMC, at mga pamamaraan ng pagsusuri sa kaligtasan |
| **`SJ/T 12357`** | Industriya | Mga dexterous hand na may maraming daliri | Tinutukoy ang pinagsasaluhang lakas ng paghawak, control interface, feedback, at mga sukatan ng payload |

Mga opisyal na sanggunian: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Mga Open-Source na Sangguniang Plataporma ng China para sa Humanoid

| Plataporma (Org / Lungsod) | Uri | Mga Pangunahing Open Repository | Mga Teknikal na Tampok |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Pambansang open na plataporma (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | Buong-sukating CAD/mga manwal, **magaang C++ control na walang ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Pambansang open na plataporma | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF/mga dokumento ng electric humanoid, **IsaacLab RL + MuJoCo sim-to-sim**, `XR-1` cross-embodiment VLA, **RoboMIND** benchmark |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Komersyal na open-source stack | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Kumpletong BOM, STEP/CAD, mga SOP sa pag-assemble, **`AimRT`** C++ middleware (ROS 2/gRPC/HTTP), `AgiBot World` trajectory corpus |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | De facto na pamantayan sa hardware para sa pananaliksik | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Mga abot-kayang platapormang G1/H1/R1 na ipinapares sa CycloneDDS SDK at mga training pipeline ng MuJoCo/IsaacLab |

---

## 3. Mga Pandaigdigang Pamantayan sa Kaligtasan, Etika at Interoperability

### 3.1 Bakit Kulang ang Tradisyonal na `STO` para sa mga Humanoid
Sa mga statically stable na industrial arm o may gulong na AMR, ang pagputol ng torque ng motor sa pamamagitan ng **`STO (Safe Torque Off)`** ay ligtas na nagpapahinto sa makina. Sa isang 40–90 kg na **dynamically stable humanoid**, ang biglaang pag-alis ng torque ay nagdudulot ng hindi makontrol na pagbagsak at panganib ng kinetic impact. Kaya naman, binibigyang-diin ng mga umuusbong na pamantayan tulad ng **`ISO 25785-1`** ang **Safe Active Damping**, mga kontroladong paglipat sa pagluhod/pagparada, **mga distansya ng paghihiwalay para sa fall-zone**, dalawahang encoder, at mga mekanikal na prenong fail-safe.

| Pamantayan / Balangkas | Lupon / Rehiyon | Katayuan | Pangunahing Pokus |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Mga Bahagi 1 at 2) | ISO/TC 299 (Pandaigdig) | Nailathala (2025) | Prinsipyo ng kaligtasan sa aplikasyon, isinasama ang mga limitasyon ng cobot sa `ISO/TS 15066`, at nagdaragdag ng mga kinakailangan sa cybersecurity |
| **`ISO 25785-1`** | ISO/TC 299 (Pandaigdig) | Draft (CD) | Mga dynamically stable na industrial mobile robot (aktibong katatagan, mga fall zone, mga panganib sa pagbagsak) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Pandaigdig) | Nailathala | Control PL, functional safety (SIL), at cybersecurity ng robot |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | Nailathala | Kaligtasan ng industrial robot sa US at kaligtasang elektrikal/baterya/functional ng komersyal na AMR |
| **Regulasyon sa Makinarya `(EU) 2023/1230` at EU AI Act** | European Union | Mandatory Ene 2027 | Mandatory conformity assessment para sa mga safety function ng AI at cybersecurity |
| **`IEEE 1872 / 1872.1` at Seryeng `7000`** | IEEE SA (Pandaigdig) | Nailathala | Mga ontolohiya sa representasyon ng gawain ng robot at disenyong nakahanay sa etika ng sistema |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | Nailathala | Interoperability ng fleet mula sa iba't ibang vendor (mga pinto, elevator, trapiko, pag-charge) |

---

## 4. 7-Layer na Core Technical Stack ng Humanoid

| Layer | Responsibilidad | Mga Pangunahing Pamantayan / Tech | Mga Open-Source na Halimbawa sa Atlas na Ito |
| :---: | :--- | :--- | :--- |
| **L1. Mga Actuator at Mekanikal** | Torque density, backdrivability, mga interface | QDD, harmonic drive, planetary roller screw, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Real-Time Fieldbus at Kuryente** | 1 kHz+ na deterministic na joint control loop | **EtherCAT** (buong katawan), **CAN-FD** (`ISO 11898-1`, mga kamay/node), 48–72V bus | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Mga Format ng Kinematika at Pisika** | Mga paglalarawan ng simulation at digital twin | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Runtime Middleware** | Inter-node messaging at hardware abstraction | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ na walang ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Lokomosyon at WBC** | Balanse, pagbawi sa impact, pagsubaybay sa galaw | ZMP, Convex MPC + QP WBC, parallel RL sim-to-real, teleop/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Mga tagubiling vision-language tungo sa tuloy-tuloy na aksyon | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Mga Format ng Pag-log at Dataset** | Multimodal na pag-record at cross-embodiment na pagsasanay | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
