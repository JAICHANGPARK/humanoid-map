# 10. Humanoid Common Standards, China Open-Source Platforms & Core Technology Stack

> `as_of_date`: `2026-12-30`
> Linked datasets: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

This report consolidates (1) China's 2026 national and industry humanoid standards (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) China's flagship open-source humanoid reference platforms (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) international safety and interoperability standards (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), and (4) the **7-layer humanoid common technology stack** from hardware actuators to Physical AI.

---

## 1. China's Humanoid Common Standards (`MIIT/TC8` · `HEIS 2026`)

Led by the Ministry of Industry and Information Technology (MIIT), SAMR/SAC, and the **Humanoid Robot and Embodied Intelligence Standardization Technical Committee (`MIIT/TC8`)**, China is executing the world's first full-stack national humanoid standards program. The **`HEIS 2026`** framework targets **100+ key standards by 2028** across six pillars:

1. **Basic Commonality**: terminology, unique digital identifiers, and coding rules
2. **Brain-like & Intelligent Computing**: cerebrum/cerebellum AI architectures, training pipelines, and data lifecycle
3. **Limbs & Components**: integrated electric joints, dexterous hands, structural modules, and interfaces
4. **Complete Machines & Systems**: integration protocols, environmental adaptability, and simulation/field evaluation
5. **Application Scenarios**: structured and semi-structured deployment rules (manufacturing, logistics, care, service)
6. **Safety & Ethics**: collision safety, cybersecurity, machine identity disclosure, and emotional-dependence safeguards

| Standard | Tier | Scope | Practical Impact |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | National | Simulation testing platforms | Standardizes virtual validation prior to physical deployment |
| **`GB/T 48317` series** | National | Humanoid general, perception, planning, motion control, and manipulation requirements | Shared system-level technical baseline |
| **`SJ/T 12353`** | Industry | Physical training site construction | Standardizes data-collection facility layouts (e.g., Shanghai) |
| **`SJ/T 12354`** | Industry | Embodied AI training data management | Governs collection, cleaning, labeling, and lifecycle security |
| **`SJ/T 12355`** | Industry | **Intelligence grading (`L0–L5`)** | Evaluates L0 (preset) to L5 (self-evolving autonomy) via a 4-axis radar profile (perception, decision, execution, collaboration) |
| **`SJ/T 12356`** | Industry | Integrated electric-drive joints | Harmonizes mechanical/comm interfaces, EMC, and safety test methods |
| **`SJ/T 12357`** | Industry | Multi-fingered dexterous hands | Defines shared grip force, control interface, feedback, and payload metrics |

Official references: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. China's Open-Source Humanoid Reference Platforms

| Platform (Org / City) | Type | Key Open Repositories | Technical Highlights |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | National open platform (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | Full-size CAD/manuals, **ROS-free lightweight C++ control** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | National open platform | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | Electric humanoid URDF/docs, **IsaacLab RL + MuJoCo sim-to-sim**, `XR-1` cross-embodiment VLA, **RoboMIND** benchmark |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Commercial open-source stack | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | Full BOM, STEP/CAD, assembly SOPs, **`AimRT`** C++ middleware (ROS 2/gRPC/HTTP), `AgiBot World` trajectory corpus |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | De facto research hardware standard | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Low-cost G1/H1/R1 platforms paired with CycloneDDS SDK and MuJoCo/IsaacLab training pipelines |

---

## 3. Global Safety, Ethics & Interoperability Standards

### 3.1 Why Traditional `STO` Falls Short for Humanoids
In statically stable industrial arms or wheeled AMRs, cutting motor torque via **`STO (Safe Torque Off)`** safely halts the machine. In a 40–90 kg **dynamically stable humanoid**, abrupt torque removal causes an uncontrolled collapse and kinetic impact hazard. Emerging standards such as **`ISO 25785-1`** therefore emphasize **Safe Active Damping**, controlled kneeling/parking transitions, **fall-zone separation distances**, dual encoders, and fail-safe mechanical brakes.

| Standard / Framework | Body / Region | Status | Key Focus |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Parts 1 & 2) | ISO/TC 299 (Global) | Published (2025) | Application-safety principle, absorbs `ISO/TS 15066` cobot limits, adds cybersecurity requirements |
| **`ISO 25785-1`** | ISO/TC 299 (Global) | Draft (CD) | Dynamically stable industrial mobile robots (active stability, fall zones, collapse hazards) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Global) | Published | Control PL, functional safety (SIL), and robot cybersecurity |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | Published | US industrial robot safety and commercial AMR electrical/battery/functional safety |
| **Machinery Regulation `(EU) 2023/1230` & EU AI Act** | European Union | Mandatory Jan 2027 | Mandatory conformity assessment for AI safety functions and cybersecurity |
| **`IEEE 1872 / 1872.1` & `7000` Series** | IEEE SA (Global) | Published | Robot task representation ontologies and ethically aligned system design |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | Published | Multi-vendor fleet interoperability (doors, elevators, traffic, charging) |

---

## 4. 7-Layer Humanoid Core Technical Stack

| Layer | Responsibility | Key Standards / Tech | Open-Source Examples in This Atlas |
| :---: | :--- | :--- | :--- |
| **L1. Actuators & Mechanical** | Torque density, backdrivability, interfaces | QDD, harmonic drive, planetary roller screw, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Real-Time Fieldbus & Power** | 1 kHz+ deterministic joint control loops | **EtherCAT** (full body), **CAN-FD** (`ISO 11898-1`, hands/nodes), 48–72V bus | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Kinematic & Physics Formats** | Simulation & digital twin descriptions | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Runtime Middleware** | Inter-node messaging & hardware abstraction | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, ROS-free C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Locomotion & WBC** | Balance, impact recovery, motion tracking | ZMP, Convex MPC + QP WBC, parallel RL sim-to-real, teleop/retargeting | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Vision-language instructions to continuous actions | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Logging & Dataset Formats** | Multimodal recording & cross-embodiment training | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
