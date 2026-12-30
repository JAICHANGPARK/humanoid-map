# 02. สแต็กโอเพนซอร์สและคลังซอฟต์แวร์

> ชุดข้อมูล: `data/opensource.json` (**คลังซอฟต์แวร์ที่ติดตามอยู่ 286 แห่ง** พร้อมจำนวนดาวบน GitHub สัญญาอนุญาต หัวข้อ และพิกัด WGS84 ขององค์กร)

## 1. การจำแนกตามหมวดหมู่

| หมวดหมู่ | จุดเน้น | คลังซอฟต์แวร์ตัวอย่าง |
| :--- | :--- | :--- |
| `simulation_rl` | ฟิสิกส์และการฝึกฝน RL | `mujoco`, `IsaacLab`, `unitree_rl_gym`, `Humanoid-Gym`, `taichi`, `tianshou` |
| `vla_models` | Vision-Language-Action | `openvla`, `openpi`, `lerobot`, `RoboticsDiffusionTransformer`, `starVLA`, `UniVLA`, `InternNav` |
| `wbc_control` | การควบคุมทั้งตัวและมิดเดิลแวร์ | `pinocchio`, `ocs2`, `ros2`, `OpenLoong-Dyn-Control`, `unitree_sdk2`, `mujoco_mpc` |
| `datasets` | วิถีการเคลื่อนที่ขนาดใหญ่จากโลกจริง | `AgiBot-World`, `open_x_embodiment`, `DROID`, `LeRobot datasets` |
| `teleoperation` | การเก็บข้อมูลผ่าน VR / leader-follower | `xr_teleoperate`, `mobile-aloha`, `humanplus`, `OmniH2O` |
| `open_hardware` | หุ่นยนต์ฮิวแมนนอยด์แบบพิมพ์ 3 มิติ / เปิดเผย BOM | `kbot`, `berkeley-humanoid-lite`, `OpenLoong`, `toddlerbot` |

## 2. การกระจายตัวทางภูมิศาสตร์

- **สหรัฐอเมริกา (`US`)**: 114 คลังซอฟต์แวร์ (แข็งแกร่งที่สุดในโมเดลรากฐาน VLA เฟรมเวิร์กจำลอง และชุดข้อมูล)
- **จีน (`CN`)**: 88 คลังซอฟต์แวร์ (แข็งแกร่งที่สุดใน sim-to-real RL ที่ผูกกับ OEM, SDK และชุดข้อมูลแบบหลากหลาย)
- **ยุโรป (`FR`, `CH`, `GB`, `DE`)**: แข็งแกร่งด้านแกนหลักพลศาสตร์และมิดเดิลแวร์ (`pinocchio`, `ocs2`, `lerobot`, `mujoco_mpc`)

เลือกดู กรอง จัดเรียงตามจำนวนดาว และระบุตำแหน่งของทุกองค์กรบนแผนที่ได้ภายในแท็บ **Open source**
