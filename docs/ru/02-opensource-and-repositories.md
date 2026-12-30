# 02. Стек с открытым исходным кодом и репозитории

> Датасет: `data/opensource.json` (**286 отслеживаемых репозиториев** со звездами GitHub, лицензиями, темами и координатами WGS84 организаций).

## 1. Разбивка по категориям

| Категория | Фокус | Ключевые репозитории |
| :--- | :--- | :--- |
| `simulation_rl` | Физика и обучение RL | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | Vision-Language-Action | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | Управление всем телом и middleware | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | Крупные реальные траектории | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | VR и сбор данных лидер-ведомый | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | Печатные и BOM-гуманоиды | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. Географическое распределение

- **США (`US`)**: 114 репозиториев (лидерство в базовых моделях VLA, фреймворках симуляции и датасетах).
- **Китай (`CN`)**: 88 репозиториев (сильные позиции в OEM-ориентированном sim-to-real RL, SDK и гетерогенных датасетах).
- **Европа (`FR`, `CH`, `GB`, `DE`)**: сильное ядро динамики и middleware (`pinocchio`, `ocs2`, `lerobot`, `mujoco_mpc`).

Просматривайте, фильтруйте, сортируйте по звездам и находите каждую организацию на карте во вкладке **Open source**.
