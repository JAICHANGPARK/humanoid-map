# 10. 人形机器人通用标准、中国开源平台与核心技术栈

> `as_of_date`: `2026-12-30`
> 关联数据集：[`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

本报告整合了：(1) 中国 2026 年人形机器人国家标准与行业标准（`MIIT/TC8 · HEIS 2026`、`GB/T`、`SJ/T`），(2) 中国旗舰级开源人形机器人参考平台（`OpenLoong`、`Tiangong/TienKung`、`AgiBot Lingxi X1`），(3) 国际安全与互操作性标准（`ISO 25785-1`、`ISO 10218:2025`、`ANSI/UL`、`EU 2023/1230`、`IEEE`、`Open-RMF`），以及 (4) 从硬件执行器到 Physical AI 的 **7 层人形机器人通用技术栈**。

---

## 1. 中国人形机器人通用标准（`MIIT/TC8` · `HEIS 2026`）

在工业和信息化部（MIIT）、SAMR/SAC 以及**人形机器人与具身智能标准化技术委员会（`MIIT/TC8`）**的统筹下，中国正在推进全球首个全栈式人形机器人国家标准体系。**`HEIS 2026`** 框架规划了到 **2028 年形成 100+ 项关键标准**的目标，涵盖六大支柱领域：

1. **基础共性**：术语定义、唯一数字标识符与编码规则
2. **类脑与智能计算**：大小脑 AI 架构、训练流水线与数据全生命周期
3. **肢体与关键部组件**：一体化电驱动关节、灵巧手、结构模块与接口
4. **整机与系统**：集成协议、环境适应性以及仿真/实地评估
5. **应用场景**：结构化与半结构化部署规范（制造、物流、康养、服务）
6. **安全与伦理**：碰撞安全、网络安全、机器身份标识及情感依赖防护机制

| 标准编号 | 级别 | 范围 | 实际影响 |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | 国家标准 | 仿真测试平台 | 规范物理部署前的虚拟验证流程 |
| **`GB/T 48317` 系列** | 国家标准 | 人形机器人通用、感知、规划、运动控制与操作要求 | 形成统一的系统级技术基准 |
| **`SJ/T 12353`** | 行业标准 | 实体训练场建设 | 规范数据采集训练场馆布局（例如上海训练场） |
| **`SJ/T 12354`** | 行业标准 | 具身智能训练数据管理 | 规范数据采集、清洗、标注及全生命周期安全 |
| **`SJ/T 12355`** | 行业标准 | **智能分级（`L0–L5`）** | 通过四维雷达图（感知、决策、执行、协同）评估从 L0（预设程序）到 L5（自主进化）的智能等级 |
| **`SJ/T 12356`** | 行业标准 | 一体化电驱动关节 | 统一机械/通信接口、电磁兼容（EMC）与安全测试方法 |
| **`SJ/T 12357`** | 行业标准 | 多指灵巧手 | 定义统一的握力、控制接口、反馈机制与负载指标 |

官方参考：[State Council of China](https://english.www.gov.cn/)、[MIIT](https://www.miit.gov.cn/)、[SAMR/SAC](https://www.sac.gov.cn/)。

---

## 2. 中国开源人形机器人参考平台

| 平台（机构 / 城市） | 类型 | 核心开源仓库 | 技术亮点 |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>（上海中心 / OpenAtom） | 国家级开源平台（AtomGit + GitHub） | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware)、[`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework)、[`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control)、[`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | 全尺寸 CAD/手册、**无 ROS 轻量级 C++ 控制框架**（EtherCAT）、MPC/WBC（MuJoCo/Pinocchio）、Isaac Gym 强化学习 |
| **Tiangong / TienKung**<br>（北京 X-Humanoid） | 国家级开源平台 | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab)、[`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF)、[`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain)、[`XR-1`](https://github.com/Open-X-Humanoid/XR-1)、[`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | 纯电人形机器人 URDF/文档、**IsaacLab RL + MuJoCo sim-to-sim**、`XR-1` 跨本体 VLA、**RoboMIND** 基准测试 |
| **AgiBot Lingxi X1 + AimRT**<br>（上海 Zhiyuan / OpenDriveLab） | 商业开源技术栈 | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware)、[`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train)、[`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer)、[`AimRT`](https://github.com/AimRT/AimRT)、[`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | 完整 BOM、STEP/CAD、装配 SOP、**`AimRT`** C++ 中间件（ROS 2/gRPC/HTTP）、`AgiBot World` 轨迹数据集 |
| **Unitree Open SDK & RL**<br>（杭州 Unitree） | 事实上的科研硬件标准 | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2)、[`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym)、[`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab)、[`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | 低成本 G1/H1/R1 平台，搭配 CycloneDDS SDK 与 MuJoCo/IsaacLab 训练流水线 |

---

## 3. 全球安全、伦理与互操作性标准

### 3.1 为什么传统的 `STO` 不足以应对人形机器人
在静稳定的工业机械臂或轮式 AMR 中，通过 **`STO (Safe Torque Off)`** 切断电机力矩即可使机器安全停机。但在 40–90 kg 的**动稳定人形机器人**中，突然撤销力矩会导致失控倾倒和动能撞击风险。因此，**`ISO 25785-1`** 等新兴标准强调**安全主动阻尼（Safe Active Damping）**、受控跪姿/驻停过渡、**跌落区安全隔离距离**、双编码器以及失效保护机械制动器。

| 标准 / 框架 | 制定机构 / 地区 | 状态 | 核心关注点 |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`**（Parts 1 & 2） | ISO/TC 299（全球） | 已发布 (2025) | 应用安全原则，吸纳 `ISO/TS 15066` 协作机器人安全限值，并新增网络安全要求 |
| **`ISO 25785-1`** | ISO/TC 299（全球） | 草案 (CD) | 动稳定工业移动机器人（主动稳定性、跌落区、倾倒与坍塌风险） |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC（全球） | 已发布 | 控制性能等级（PL）、功能安全（SIL）与机器人网络安全 |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL（美国） | 已发布 | 美国工业机器人安全标准与商用 AMR 电气/电池/功能安全 |
| **机械法规 `(EU) 2023/1230` 与 EU AI Act** | 欧盟 | 2027 年 1 月强制实施 | 针对 AI 安全功能与网络安全的强制性合规评估 |
| **`IEEE 1872 / 1872.1` 与 `7000` 系列** | IEEE SA（全球） | 已发布 | 机器人任务表征本体与合乎伦理的系统设计 |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG（新加坡） | 已发布 | 多厂商车队互操作性（门禁、电梯、交通调度、充电） |

---

## 4. 7 层人形机器人核心技术栈

| 层级 | 职责 | 关键标准 / 技术 | 本图谱中的开源示例 |
| :---: | :--- | :--- | :--- |
| **L1. 执行器与机械结构** | 转矩密度、可反向驱动性、机械接口 | QDD、谐波减速器、行星滚柱丝杠、`SJ/T 12356/12357` | `OpenLoong-Hardware`、`agibot_x1_hardware`、`TienKung_URDF` |
| **L2. 实时现场总线与供电** | 1 kHz+ 确定性关节控制回路 | **EtherCAT**（全身）、**CAN-FD**（`ISO 11898-1`，灵巧手/节点）、48–72V 总线 | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM)、[`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. 运动学与物理描述格式** | 仿真与数字孪生描述 | **URDF**、**MJCF**（MuJoCo）、**SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD)、`mujoco`、`TienKung_URDF` |
| **L4. 运行时中间件** | 节点间通信与硬件抽象 | **ROS 2** + **DDS**（`Fast-DDS`、`CycloneDDS`）、**`AimRT`**、无 ROS C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS)、[`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds)、[`AimRT`](https://github.com/AimRT/AimRT)、[`moveit2`](https://github.com/moveit/moveit2)、[`rmf`](https://github.com/open-rmf/rmf) |
| **L5. 运动控制与全身控制（WBC）** | 平衡控制、冲击恢复、动作跟踪 | ZMP、Convex MPC + QP WBC、并行 RL sim-to-real、遥操作/动作重定向 | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio)、[`ocs2`](https://github.com/leggedrobotics/ocs2)、`IsaacLab`、`TienKung-Lab` |
| **L6. 具身智能（Physical AI）/ VLA** | 视觉-语言指令到连续动作输出 | Diffusion Policy、Flow Matching、Action Chunking（`RT-2`、`OpenVLA`、`π0`、`GR00T N1`、`XR-1`、`GO-1`） | `Isaac-GR00T`、`XR-1`、`lerobot` |
| **L7. 日志记录与数据集格式** | 多模态数据录制与跨本体训练 | **MCAP**、**LeRobot**（Parquet+MP4）、**RLDS**、`AgiBot World`、`RoboMIND` | [`mcap`](https://github.com/foxglove/mcap)、[`rlds`](https://github.com/google-research/rlds)、`AgiBot-World`、`RoboMIND-Sim` |
