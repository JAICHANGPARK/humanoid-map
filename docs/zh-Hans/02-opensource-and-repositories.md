# 02. 开源技术栈与代码仓库

> 数据集：`data/opensource.json`（**286 个追踪仓库**，包含 GitHub 星标数、开源协议、主题标签及 WGS84 机构坐标）。

## 1. 类别细分

| 类别 | 核心方向 | 代表性仓库 |
| :--- | :--- | :--- |
| `simulation_rl` | 物理仿真与强化学习训练 | `mujoco`、`IsaacLab`、`unitree_rl_gym`、`Humanoid-Gym`、`taichi`、`tianshou` |
| `vla_models` | 视觉-语言-动作模型 | `openvla`、`openpi`、`lerobot`、`RoboticsDiffusionTransformer`、`starVLA`、`UniVLA`、`InternNav` |
| `wbc_control` | 全身控制与中间件 | `pinocchio`、`ocs2`、`ros2`、`OpenLoong-Dyn-Control`、`unitree_sdk2`、`mujoco_mpc` |
| `datasets` | 大规模真实世界轨迹数据集 | `AgiBot-World`、`open_x_embodiment`、`DROID`、`LeRobot datasets` |
| `teleoperation` | VR / 主从遥操作采集 | `xr_teleoperate`、`mobile-aloha`、`humanplus`、`OmniH2O` |
| `open_hardware` | 可 3D 打印 / BOM 开源人形机器人 | `kbot`、`berkeley-humanoid-lite`、`OpenLoong`、`toddlerbot` |

## 2. 地理分布

- **美国 (`US`)**：114 个仓库（在 VLA 基础模型、仿真框架和数据集方面实力最强）。
- **中国 (`CN`)**：88 个仓库（在与整机厂深度耦合的 sim-to-real RL、SDK 及异构数据集方面优势显著）。
- **欧洲 (`FR`, `CH`, `GB`, `DE`)**：在动力学与中间件核心库方面表现突出（`pinocchio`、`ocs2`、`lerobot`、`mujoco_mpc`）。

可在 **Open source**（开源）标签页中浏览、筛选、按星标排序，并在地图上定位每个机构。
