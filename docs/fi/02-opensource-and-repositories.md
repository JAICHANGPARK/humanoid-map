# 02. Avoimen lähdekoodin pino ja tietovarastot

> Tietoaineisto: `data/opensource.json` (**286 seurattua tietovarastoa**, joissa GitHub-tähdet, lisenssit, aiheet ja organisaatioiden WGS84-koordinaatit).

## 1. Luokkajako

| Luokka | Painopiste | Edustavat tietovarastot |
| :--- | :--- | :--- |
| `simulation_rl` | Fysiikka ja RL-koulutus | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | Vision-Language-Action (VLA) | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | Koko kehon hallinta (WBC) ja väliohjelmistot | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | Suuret reaalimaailman liikeradat | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | VR- / johtaja-seuraaja-tallennus | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | Tulostettavat / BOM-humanoidit | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. Maantieteellinen jakauma

- **Yhdysvallat (`US`)**: 114 tietovarastoa (vahvin VLA-perustamalleissa, simulointikehyksissä ja tietoaineistoissa).
- **Kiina (`CN`)**: 88 tietovarastoa (vahvin OEM-sidonnaisessa sim-to-real RL:ssä, SDK:issa ja heterogeenisissä tietoaineistoissa).
- **Eurooppa (`FR`, `CH`, `GB`, `DE`)**: Vahvat dynamiikka- ja väliohjelmistoytimet (`pinocchio`, `ocs2`, `lerobot`, `mujoco_mpc`).

Selaa, suodata, järjestä tähtien mukaan ja paikanna jokainen organisaatio kartalla **Open source** -välilehdellä.
