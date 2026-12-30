# 10. 人形機器人通用標準、中國開源平台與核心技術堆疊

> `as_of_date`: `2026-12-30`
> 關聯資料集：[`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

本報告彙整 (1) 中國 2026 年國家與產業人形機器人標準（`MIIT/TC8 · HEIS 2026`、`GB/T`、`SJ/T`），(2) 中國指標性開源人形機器人參考平台（`OpenLoong`、`Tiangong/TienKung`、`AgiBot Lingxi X1`），(3) 國際安全與互通性標準（`ISO 25785-1`、`ISO 10218:2025`、`ANSI/UL`、`EU 2023/1230`、`IEEE`、`Open-RMF`），以及 (4) 從硬體致動器到 Physical AI 的**7 層人形機器人通用技術堆疊**。

---

## 1. 中國人形機器人通用標準（`MIIT/TC8` · `HEIS 2026`）

由工業和信息化部（MIIT）、SAMR/SAC 及**人形機器人與具身智慧標準化技術委員會（`MIIT/TC8`）**主導，中國正在執行全球首個全堆疊國家級人形機器人標準計畫。**`HEIS 2026`** 框架目標於 **2028 年前建立 100+ 項關鍵標準**，涵蓋六大支柱：

1. **基礎共性**：術語、唯一數位識別碼與編碼規則
2. **類腦與智慧運算**：大腦／小腦 AI 架構、訓練管線與資料生命週期
3. **肢體與零組件**：一體化電動關節、靈巧手、結構模組與介面
4. **整機與系統**：整合協定、環境適應性及模擬／實地評估
5. **應用場景**：結構化與半結構化部署規範（製造、物流、照護、服務）
6. **安全與倫理**：碰撞安全、網路安全、機器身分揭露與情感依賴防護機制

| 標準 | 層級 | 範疇 | 實務影響 |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | 國家標準 | 模擬測試平台 | 標準化實體部署前的虛擬驗證流程 |
| **`GB/T 48317` 系列** | 國家標準 | 人形機器人通用、感知、規劃、運動控制與操作需求 | 共通的系統級技術基準 |
| **`SJ/T 12353`** | 產業標準 | 實體訓練場建設 | 標準化資料採集場館配置（例如上海） |
| **`SJ/T 12354`** | 產業標準 | 具身 AI 訓練資料管理 | 規範資料採集、清洗、標註與生命週期安全 |
| **`SJ/T 12355`** | 產業標準 | **智慧分級（`L0–L5`）** | 透過 4 軸雷達圖（感知、決策、執行、協作）評估 L0（預設）至 L5（自主演化） |
| **`SJ/T 12356`** | 產業標準 | 一體化電驅關節 | 統一機械／通訊介面、電磁相容（EMC）與安全測試方法 |
| **`SJ/T 12357`** | 產業標準 | 多指靈巧手 | 定義共通握力、控制介面、回饋與負載指標 |

官方參考資料：[State Council of China](https://english.www.gov.cn/)、[MIIT](https://www.miit.gov.cn/)、[SAMR/SAC](https://www.sac.gov.cn/)。

---

## 2. 中國開源人形機器人參考平台

| 平台（機構／城市） | 類型 | 主要開源儲存庫 | 技術亮點 |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>（上海中心／OpenAtom） | 國家級開源平台（AtomGit + GitHub） | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware)、[`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework)、[`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control)、[`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | 全尺寸 CAD／手冊、**無 ROS 輕量級 C++ 控制**（EtherCAT）、MPC/WBC（MuJoCo/Pinocchio）、Isaac Gym RL |
| **Tiangong / TienKung**<br>（北京 X-Humanoid） | 國家級開源平台 | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab)、[`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF)、[`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain)、[`XR-1`](https://github.com/Open-X-Humanoid/XR-1)、[`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | 電動人形機器人 URDF／文件、**IsaacLab RL + MuJoCo sim-to-sim**、`XR-1` 跨本體 VLA、**RoboMIND** 基準測試 |
| **AgiBot Lingxi X1 + AimRT**<br>（上海智元／OpenDriveLab） | 商業開源堆疊 | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware)、[`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train)、[`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer)、[`AimRT`](https://github.com/AimRT/AimRT)、[`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | 完整 BOM、STEP/CAD、組裝標準作業程序（SOP）、**`AimRT`** C++ 中介軟體（ROS 2/gRPC/HTTP）、`AgiBot World` 軌跡語料庫 |
| **Unitree Open SDK & RL**<br>（杭州 Unitree） | 事實上的研究硬體標準 | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2)、[`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym)、[`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab)、[`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | 低成本 G1/H1/R1 平台搭配 CycloneDDS SDK 與 MuJoCo/IsaacLab 訓練管線 |

---

## 3. 全球安全、倫理與互通性標準

### 3.1 為何傳統 `STO` 不足以應對人形機器人
在靜態穩定的工業機械手臂或輪式自主移動機器人（AMR）中，透過 **`STO (Safe Torque Off)`** 切斷馬達扭力即可安全停止機器。然而在 40–90 kg 的**動態穩定人形機器人**中，突然移除扭力會導致失控倒地與動能撞擊危害。因此，如 **`ISO 25785-1`** 等新興標準強調**安全主動阻尼（Safe Active Damping）**、受控跪姿／停駐轉換、**跌倒區域隔離距離**、雙編碼器與失效安全機械煞車。

| 標準／框架 | 機構／地區 | 狀態 | 核心焦點 |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`**（Parts 1 & 2） | ISO/TC 299（全球） | 已發布（2025） | 應用安全原則，整併 `ISO/TS 15066` 協作機器人限制，並新增網路安全要求 |
| **`ISO 25785-1`** | ISO/TC 299（全球） | 草案（CD） | 動態穩定工業移動機器人（主動穩定性、跌倒區域、倒塌危害） |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC（全球） | 已發布 | 控制性能等級（PL）、功能安全（SIL）與機器人網路安全 |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL（美國） | 已發布 | 美國工業機器人安全與商用 AMR 電氣／電池／功能安全 |
| **機械法規 `(EU) 2023/1230` 與歐盟 AI 法案** | 歐盟 | 2027 年 1 月強制實施 | AI 安全功能與網路安全的強制性合格評定 |
| **`IEEE 1872 / 1872.1` 與 `7000` 系列** | IEEE SA（全球） | 已發布 | 機器人任務表徵本體論與符合倫理的系統設計 |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG（新加坡） | 已發布 | 多廠商車隊互通性（門禁、電梯、交通調度、充電） |

---

## 4. 7 層人形機器人核心技術堆疊

| 層級 | 職責 | 關鍵標準／技術 | 本圖譜中的開源範例 |
| :---: | :--- | :--- | :--- |
| **L1. 致動器與機構** | 扭力密度、可逆驅動性、介面 | QDD、諧波減速機、行星滾柱螺桿、`SJ/T 12356/12357` | `OpenLoong-Hardware`、`agibot_x1_hardware`、`TienKung_URDF` |
| **L2. 即時現場匯流排與電源** | 1 kHz+ 確定性關節控制迴路 | **EtherCAT**（全身）、**CAN-FD**（`ISO 11898-1`，靈巧手／節點）、48–72V 匯流排 | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM)、[`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. 運動學與物理格式** | 模擬與數位雙生描述 | **URDF**、**MJCF**（MuJoCo）、**SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD)、`mujoco`、`TienKung_URDF` |
| **L4. 執行階段中介軟體** | 節點間訊息傳遞與硬體抽象層 | **ROS 2** + **DDS**（`Fast-DDS`、`CycloneDDS`）、**`AimRT`**、無 ROS C++ | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS)、[`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds)、[`AimRT`](https://github.com/AimRT/AimRT)、[`moveit2`](https://github.com/moveit/moveit2)、[`rmf`](https://github.com/open-rmf/rmf) |
| **L5. 移動控制與 WBC** | 平衡、衝擊恢復、運動追蹤 | ZMP、Convex MPC + QP WBC、平行 RL sim-to-real、遙操作／動作重定向 | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio)、[`ocs2`](https://github.com/leggedrobotics/ocs2)、`IsaacLab`、`TienKung-Lab` |
| **L6. Physical AI / VLA** | 視覺語言指令轉換為連續動作 | Diffusion Policy、Flow Matching、Action Chunking（`RT-2`、`OpenVLA`、`π0`、`GR00T N1`、`XR-1`、`GO-1`） | `Isaac-GR00T`、`XR-1`、`lerobot` |
| **L7. 日誌記錄與資料集格式** | 多模態錄製與跨本體訓練 | **MCAP**、**LeRobot**（Parquet+MP4）、**RLDS**、`AgiBot World`、`RoboMIND` | [`mcap`](https://github.com/foxglove/mcap)、[`rlds`](https://github.com/google-research/rlds)、`AgiBot-World`、`RoboMIND-Sim` |
