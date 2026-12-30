# 02. Stack med öppen källkod och repositorier

> Dataset: `data/opensource.json` (**286 spårade repositorier** med GitHub-stjärnor, licenser, ämnen och WGS84-koordinater för organisationer).

## 1. Kategorifördelning

| Kategori | Fokus | Representativa repositorier |
| :--- | :--- | :--- |
| `simulation_rl` | Fysik och RL-träning | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | Vision-Language-Action | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | Helkroppsreglering och mellanvara | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | Stora verkliga trajektorier | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | Insamling via VR / leader-follower | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | 3D-utskrivbara / BOM-humanoider | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. Geografisk fördelning

- **USA (`US`)**: 114 repositorier (starkast inom VLA-grundmodeller, simuleringsramverk och dataset).
- **Kina (`CN`)**: 88 repositorier (starkast inom OEM-kopplad sim-to-real RL, SDK:er och heterogena dataset).
- **Europa (`FR`, `CH`, `GB`, `DE`)**: Starka kärnor för dynamik och mellanvara (`pinocchio`, `ocs2`, `lerobot`, `mujoco_mpc`).

Bläddra, filtrera, sortera efter antal stjärnor och hitta varje organisation på kartan under fliken **Öppen källkod**.
