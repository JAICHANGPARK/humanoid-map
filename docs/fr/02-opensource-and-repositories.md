# 02. Pile open-source et dépôts

> Jeu de données : `data/opensource.json` (**286 dépôts suivis** avec étoiles GitHub, licences, thématiques et coordonnées WGS84 des organisations).

## 1. Répartition par catégorie

| Catégorie | Thématique | Dépôts représentatifs |
| :--- | :--- | :--- |
| `simulation_rl` | Physique et entraînement RL | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | Vision-Langage-Action | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | Contrôle corps entier et middleware | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | Grands jeux de trajectoires réelles | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | Capture VR / leader-follower | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | Humanoïdes imprimables / à BOM ouvert | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. Répartition géographique

- **États-Unis (`US`)** : 114 dépôts (dominants dans les modèles de fondation VLA, les frameworks de simulation et les jeux de données).
- **Chine (`CN`)** : 88 dépôts (dominante dans le RL sim-to-real couplé aux OEM, les SDK et les jeux de données hétérogènes).
- **Europe (`FR`, `CH`, `GB`, `DE`)** : noyaux robustes en dynamique et middleware (`pinocchio`, `ocs2`, `lerobot`, `mujoco_mpc`).

Parcourez, filtrez, triez par nombre d'étoiles et localisez chaque organisation sur la carte dans l'onglet **Open source**.
