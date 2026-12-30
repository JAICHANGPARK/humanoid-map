# 02. 開源技術堆疊與儲存庫

> 資料集：`data/opensource.json`（包含 **286 個追蹤中的儲存庫**，附帶 GitHub 星標數、授權條款、主題標籤與 WGS84 組織座標）。

## 1. 類別分佈

| 類別 | 核心領域 | 代表性儲存庫 |
| :--- | :--- | :--- |
| `simulation_rl` | 物理模擬與 RL 訓練 | `mujoco`、`IsaacLab`、`unitree_rl_gym`、`Humanoid-Gym`、`taichi`、`tianshou` |
| `vla_models` | 視覺-語言-動作（VLA）模型 | `openvla`、`openpi`、`lerobot`、`RoboticsDiffusionTransformer`、`starVLA`、`UniVLA`、`InternNav` |
| `wbc_control` | 全身控制與中介軟體 | `pinocchio`、`ocs2`、`ros2`、`OpenLoong-Dyn-Control`、`unitree_sdk2`、`mujoco_mpc` |
| `datasets` | 大規模真實世界軌跡資料 | `AgiBot-World`、`open_x_embodiment`、`DROID`、`LeRobot datasets` |
| `teleoperation` | VR / 主從式遙操作採集 | `xr_teleoperate`、`mobile-aloha`、`humanplus`、`OmniH2O` |
| `open_hardware` | 可 3D 列印 / 完整 BOM 人形機器人 | `kbot`、`berkeley-humanoid-lite`、`OpenLoong`、`toddlerbot` |

## 2. 地理分佈

- **美國（`US`）**：114 個儲存庫（在 VLA 基礎模型、模擬框架與資料集領域最具優勢）。
- **中國（`CN`）**：88 個儲存庫（在與 OEM 深度結合的 sim-to-real RL、SDK 與異質資料集領域表現最強）。
- **歐洲（`FR`、`CH`、`GB`、`DE`）**：在動力學與中介軟體核心方面實力堅強（`pinocchio`、`ocs2`、`lerobot`、`mujoco_mpc`）。

您可以在「**開源（Open source）**」分頁中瀏覽、篩選、依星標數排序，並在地圖上定位每個開發組織的位置。
