# 02. オープンソーススタックとリポジトリ

> データセット: `data/opensource.json`（GitHubスター数、ライセンス、トピック、およびWGS84組織座標を含む**286件の追跡対象リポジトリ**）。

## 1. カテゴリ別内訳

| カテゴリ | 対象領域 | 主なリポジトリ |
| :--- | :--- | :--- |
| `simulation_rl` | 物理シミュレーションおよび強化学習（RL）トレーニング | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | Vision-Language-Action（視覚・言語・行動） | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | 全身制御およびミドルウェア | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | 大規模実世界軌道データセット | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | VR / リーダー・フォロワー式データ収集 | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | 3Dプリント可能 / BOM公開ヒューマノイド | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. 地域別分布

- **米国（`US`）**: 114件のリポジトリ（VLA基盤モデル、シミュレーションフレームワーク、およびデータセット分野で最多）。
- **中国（`CN`）**: 88件のリポジトリ（OEM連携のSim-to-real RL、SDK、および異種混合データセット分野で強い）。
- **欧州（`FR`、`CH`、`GB`、`DE`）**: 動力学およびミドルウェアの中核技術が強み（`pinocchio`、`ocs2`、`lerobot`、`mujoco_mpc`）。

**Open source** タブ内で、各組織の閲覧、フィルタリング、スター数による並び替え、およびマップ上での位置確認ができます。
