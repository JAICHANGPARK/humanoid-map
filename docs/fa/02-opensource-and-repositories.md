# 02. پشته متن‌باز و مخازن

> مجموعه‌داده: `data/opensource.json` (**286 مخزن ردیابی‌شده** همراه با ستاره‌های GitHub، مجوزها، موضوعات و مختصات WGS84 سازمان‌ها).

## 1. تفکیک دسته‌بندی‌ها

| دسته‌بندی | تمرکز | مخازن شاخص |
| :--- | :--- | :--- |
| `simulation_rl` | فیزیک و آموزش RL | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | بینایی-زبان-کنش (VLA) | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | کنترل تمام‌بدنه و میان‌افزار | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | مسیرهای حرکتی بزرگ دنیای واقعی | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | ضبط VR و رهبر-پیرو | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | ربات‌های انسان‌نمای قابل چاپ / BOM باز | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. توزیع جغرافیایی

- **ایالات متحده (`US`)**: 114 مخزن (قوی‌ترین جایگاه در مدل‌های بنیادی VLA، چارچوب‌های شبیه‌سازی و مجموعه‌داده‌ها).
- **چین (`CN`)**: 88 مخزن (قوی‌ترین جایگاه در یادگیری تقویتی شبیه‌سازی به واقعیت متصل به OEM، کیت‌های توسعه SDK و مجموعه‌داده‌های ناهمگن).
- **اروپا (`FR`، `CH`، `GB`، `DE`)**: هسته‌های قدرتمند در دینامیک و میان‌افزار (`pinocchio`، `ocs2`، `lerobot`، `mujoco_mpc`).

در تب **Open source** می‌توانید مخازن را مرور و فیلتر کنید، بر اساس ستاره‌ها مرتب سازید و هر سازمان را روی نقشه بیابید.
