# 02. Açık Kaynak Yığını ve Depolar

> Veri kümesi: `data/opensource.json` (GitHub yıldızları, lisanslar, konular ve WGS84 kuruluş koordinatlarıyla **286 izlenen depo**).

## 1. Kategori dağılımı

| Kategori | Odak | Temsili depolar |
| :--- | :--- | :--- |
| `simulation_rl` | Fizik ve RL eğitimi | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | Görü-Dil-Eylem (Vision-Language-Action) | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | Tüm vücut kontrolü ve ara katman | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | Büyük gerçek dünya yörüngeleri | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | VR / lider-takipçi yakalama | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | Yazdırılabilir / BOM insansı robotlar | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. Coğrafi dağılım

- **Amerika Birleşik Devletleri (`US`)**: 114 depo (VLA temel modelleri, simülasyon çerçeveleri ve veri kümelerinde en güçlü).
- **Çin (`CN`)**: 88 depo (OEM ile bütünleşik sim-to-real RL, SDK'lar ve heterojen veri kümelerinde en güçlü).
- **Avrupa (`FR`, `CH`, `GB`, `DE`)**: Güçlü dinamik/ara katman çekirdekleri (`pinocchio`, `ocs2`, `lerobot`, `mujoco_mpc`).

**Open source** sekmesinin içinden her kuruluşu harita üzerinde gezebilir, filtreleyebilir, yıldız sayısına göre sıralayabilir ve konumlandırabilirsiniz.
