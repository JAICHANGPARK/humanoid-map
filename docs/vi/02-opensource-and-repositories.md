# 02. Hệ sinh thái Mã nguồn mở và Các kho lưu trữ

> Bộ dữ liệu: `data/opensource.json` (**286 kho lưu trữ được theo dõi** kèm số sao GitHub, giấy phép, chủ đề và tọa độ WGS84 của tổ chức).

## 1. Phân loại theo danh mục

| Danh mục | Trọng tâm | Các kho lưu trữ tiêu biểu |
| :--- | :--- | :--- |
| `simulation_rl` | Mô phỏng vật lý & huấn luyện RL | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | Thị giác-Ngôn ngữ-Hành động (VLA) | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | Điều khiển toàn thân & phần mềm trung gian | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | Tập quỹ đạo thế giới thực quy mô lớn | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | Thu thập dữ liệu VR / chủ-tớ (leader-follower) | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | Robot hình người in 3D / BOM mở | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. Phân bố địa lý

- **Hoa Kỳ (`US`)**: 114 kho lưu trữ (mạnh nhất về các mô hình nền tảng VLA, khung mô phỏng và bộ dữ liệu).
- **Trung Quốc (`CN`)**: 88 kho lưu trữ (mạnh nhất về sim-to-real RL gắn liền với OEM, SDK và các bộ dữ liệu không đồng nhất).
- **Châu Âu (`FR`, `CH`, `GB`, `DE`)**: Mạnh về lõi động lực học và phần mềm trung gian (`pinocchio`, `ocs2`, `lerobot`, `mujoco_mpc`).

Duyệt, lọc, sắp xếp theo số sao và định vị mọi tổ chức trên bản đồ bên trong tab **Mã nguồn mở**.
