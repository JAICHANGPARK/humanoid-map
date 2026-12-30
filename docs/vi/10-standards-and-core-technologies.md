# 10. Tiêu chuẩn chung về robot hình người, nền tảng mã nguồn mở Trung Quốc & ngăn xếp công nghệ cốt lõi

> `as_of_date`: `2026-12-30`
> Bộ dữ liệu liên kết: [`data/policies.json`](../../data/policies.json) · [`data/opensource.json`](../../data/opensource.json) · [`data/glossary.json`](../../data/glossary.json)

Báo cáo này tổng hợp (1) các tiêu chuẩn quốc gia và ngành năm 2026 của Trung Quốc về robot hình người (`MIIT/TC8 · HEIS 2026`, `GB/T`, `SJ/T`), (2) các nền tảng tham chiếu robot hình người mã nguồn mở tiêu biểu của Trung Quốc (`OpenLoong`, `Tiangong/TienKung`, `AgiBot Lingxi X1`), (3) các tiêu chuẩn quốc tế về an toàn và khả năng tương tác (`ISO 25785-1`, `ISO 10218:2025`, `ANSI/UL`, `EU 2023/1230`, `IEEE`, `Open-RMF`), và (4) **ngăn xếp công nghệ chung 7 lớp cho robot hình người** từ bộ truyền động phần cứng đến Physical AI.

---

## 1. Tiêu chuẩn chung về robot hình người của Trung Quốc (`MIIT/TC8` · `HEIS 2026`)

Dưới sự dẫn dắt của Bộ Công nghiệp và Công nghệ Thông tin (MIIT), SAMR/SAC và **Ủy ban Kỹ thuật Tiêu chuẩn hóa Robot hình người và Trí tuệ Hiện thân (`MIIT/TC8`)**, Trung Quốc đang triển khai chương trình tiêu chuẩn quốc gia toàn ngăn xếp đầu tiên trên thế giới cho robot hình người. Khung **`HEIS 2026`** đặt mục tiêu **hơn 100 tiêu chuẩn trọng yếu vào năm 2028** trên sáu trụ cột:

1. **Tính phổ quát cơ bản**: thuật ngữ, mã định danh số duy nhất và quy tắc mã hóa
2. **Tính toán thông minh & mô phỏng não bộ**: kiến trúc AI đại não/tiểu não, quy trình huấn luyện và vòng đời dữ liệu
3. **Chi & linh kiện**: khớp điện tích hợp, bàn tay khéo léo, mô-đun kết cấu và giao diện
4. **Máy hoàn chỉnh & hệ thống**: giao thức tích hợp, khả năng thích nghi môi trường và đánh giá mô phỏng/thực địa
5. **Kịch bản ứng dụng**: quy tắc triển khai có cấu trúc và bán cấu trúc (sản xuất, logistics, chăm sóc, dịch vụ)
6. **An toàn & đạo đức**: an toàn va chạm, an ninh mạng, công khai danh tính máy và các biện pháp bảo vệ chống lệ thuộc cảm xúc

| Tiêu chuẩn | Cấp độ | Phạm vi | Tác động thực tiễn |
| :--- | :---: | :--- | :--- |
| **`GB/T 48316`** | Quốc gia | Nền tảng kiểm thử mô phỏng | Chuẩn hóa việc xác thực ảo trước khi triển khai vật lý |
| **`GB/T 48317` series** | Quốc gia | Yêu cầu chung, nhận thức, lập kế hoạch, điều khiển chuyển động và thao tác cho robot hình người | Nền tảng kỹ thuật chung ở cấp hệ thống |
| **`SJ/T 12353`** | Ngành | Xây dựng địa điểm huấn luyện vật lý | Chuẩn hóa bố cục cơ sở thu thập dữ liệu (ví dụ: Shanghai) |
| **`SJ/T 12354`** | Ngành | Quản lý dữ liệu huấn luyện Embodied AI | Quản lý việc thu thập, làm sạch, gắn nhãn và bảo mật vòng đời dữ liệu |
| **`SJ/T 12355`** | Ngành | **Phân cấp trí thông minh (`L0–L5`)** | Đánh giá từ L0 (cài đặt sẵn) đến L5 (tự chủ tự tiến hóa) thông qua hồ sơ radar 4 trục (nhận thức, ra quyết định, thực thi, cộng tác) |
| **`SJ/T 12356`** | Ngành | Khớp truyền động điện tích hợp | Hài hòa hóa giao diện cơ khí/truyền thông, EMC và phương pháp kiểm thử an toàn |
| **`SJ/T 12357`** | Ngành | Bàn tay khéo léo nhiều ngón | Định nghĩa chung các chỉ số về lực kẹp, giao diện điều khiển, phản hồi và tải trọng |

Tài liệu tham khảo chính thức: [State Council of China](https://english.www.gov.cn/), [MIIT](https://www.miit.gov.cn/), [SAMR/SAC](https://www.sac.gov.cn/).

---

## 2. Các nền tảng tham chiếu robot hình người mã nguồn mở của Trung Quốc

| Nền tảng (Tổ chức / Thành phố) | Loại hình | Kho lưu trữ mở chính | Điểm nổi bật kỹ thuật |
| :--- | :--- | :--- | :--- |
| **OpenLoong / Qinglong**<br>(Shanghai Center / OpenAtom) | Nền tảng mở quốc gia (AtomGit + GitHub) | [`OpenLoong-Hardware`](https://github.com/loongOpen/OpenLoong-Hardware), [`OpenLoong-Framework`](https://github.com/loongOpen/OpenLoong-Framework), [`OpenLoong-Dyn-Control`](https://github.com/loongOpen/OpenLoong-Dyn-Control), [`OpenLoong-Gymloong`](https://github.com/loongOpen/OpenLoong-Gymloong) | CAD/tài liệu hướng dẫn kích thước đầy đủ, **điều khiển C++ nhẹ không cần ROS** (EtherCAT), MPC/WBC (MuJoCo/Pinocchio), Isaac Gym RL |
| **Tiangong / TienKung**<br>(Beijing X-Humanoid) | Nền tảng mở quốc gia | [`TienKung-Lab`](https://github.com/Open-X-Humanoid/TienKung-Lab), [`TienKung_URDF`](https://github.com/Open-X-Humanoid/TienKung_URDF), [`x-humanoid-training-toolchain`](https://github.com/Open-X-Humanoid/x-humanoid-training-toolchain), [`XR-1`](https://github.com/Open-X-Humanoid/XR-1), [`RoboMIND-Sim`](https://github.com/Open-X-Humanoid/RoboMIND-Sim) | URDF/tài liệu robot hình người chạy điện, **IsaacLab RL + sim-to-sim MuJoCo**, VLA đa hình thái `XR-1`, bộ chuẩn **RoboMIND** |
| **AgiBot Lingxi X1 + AimRT**<br>(Shanghai Zhiyuan / OpenDriveLab) | Ngăn xếp mã nguồn mở thương mại | [`agibot_x1_hardware`](https://github.com/AgibotTech/agibot_x1_hardware), [`agibot_x1_train`](https://github.com/AgibotTech/agibot_x1_train), [`agibot_x1_infer`](https://github.com/AgibotTech/agibot_x1_infer), [`AimRT`](https://github.com/AimRT/AimRT), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) | BOM đầy đủ, STEP/CAD, SOP lắp ráp, middleware C++ **`AimRT`** (ROS 2/gRPC/HTTP), kho quỹ đạo `AgiBot World` |
| **Unitree Open SDK & RL**<br>(Hangzhou Unitree) | Tiêu chuẩn phần cứng nghiên cứu thực tế | [`unitree_sdk2`](https://github.com/unitreerobotics/unitree_sdk2), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym), [`unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab), [`unitree_mujoco`](https://github.com/unitreerobotics/unitree_mujoco) | Nền tảng G1/H1/R1 chi phí thấp kết hợp với SDK CycloneDDS và quy trình huấn luyện MuJoCo/IsaacLab |

---

## 3. Tiêu chuẩn quốc tế về an toàn, đạo đức & khả năng tương tác

### 3.1 Vì sao `STO` truyền thống chưa đáp ứng đủ cho robot hình người
Trên các cánh tay công nghiệp ổn định tĩnh hoặc AMR có bánh xe, việc ngắt mô-men xoắn động cơ thông qua **`STO (Safe Torque Off)`** giúp dừng máy an toàn. Ở một **robot hình người ổn định động** nặng 40–90 kg, việc ngắt mô-men xoắn đột ngột gây ra sự sụp đổ mất kiểm soát và nguy cơ va chạm động năng. Do đó, các tiêu chuẩn mới nổi như **`ISO 25785-1`** nhấn mạnh **Giảm chấn chủ động an toàn (Safe Active Damping)**, các chuyển đổi quỳ/đỗ có kiểm soát, **khoảng cách tách biệt vùng ngã**, bộ mã hóa kép và phanh cơ khí an toàn khi hỏng hóc.

| Tiêu chuẩn / Khung | Tổ chức / Khu vực | Trạng thái | Trọng tâm chính |
| :--- | :--- | :---: | :--- |
| **`ISO 10218:2025`** (Phần 1 & 2) | ISO/TC 299 (Toàn cầu) | Đã ban hành (2025) | Nguyên tắc an toàn ứng dụng, tích hợp giới hạn cobot `ISO/TS 15066`, bổ sung yêu cầu an ninh mạng |
| **`ISO 25785-1`** | ISO/TC 299 (Toàn cầu) | Dự thảo (CD) | Robot di động công nghiệp ổn định động (ổn định chủ động, vùng ngã, nguy cơ sụp đổ) |
| **`ISO 13849-1:2023` / `IEC 61508` / `IEC 62443`** | ISO / IEC (Toàn cầu) | Đã ban hành | Mức hiệu năng điều khiển (PL), an toàn chức năng (SIL) và an ninh mạng cho robot |
| **`ANSI/A3 R15.06-2025` / `UL 3100`** | ANSI/A3 · UL (US) | Đã ban hành | An toàn robot công nghiệp tại Hoa Kỳ và an toàn điện/pin/chức năng cho AMR thương mại |
| **Quy định Máy móc `(EU) 2023/1230` & Đạo luật AI EU** | Liên minh châu Âu | Bắt buộc từ tháng 1/2027 | Đánh giá sự phù hợp bắt buộc đối với các chức năng an toàn AI và an ninh mạng |
| **`IEEE 1872 / 1872.1` & Dòng `7000`** | IEEE SA (Toàn cầu) | Đã ban hành | Bản thể học biểu diễn tác vụ robot và thiết kế hệ thống phù hợp đạo đức |
| **`Open-RMF` / `TR 93`** | NRP / Enterprise SG (Singapore) | Đã ban hành | Khả năng tương tác đội robot đa nhà cung cấp (cửa, thang máy, giao thông, sạc) |

---

## 4. Ngăn xếp công nghệ cốt lõi 7 lớp cho robot hình người

| Lớp | Trách nhiệm | Tiêu chuẩn / Công nghệ chính | Ví dụ mã nguồn mở trong Atlas này |
| :---: | :--- | :--- | :--- |
| **L1. Bộ truyền động & Cơ khí** | Mật độ mô-men xoắn, khả năng dẫn động ngược, giao diện | QDD, hộp số điều hòa, vít con lăn hành tinh, `SJ/T 12356/12357` | `OpenLoong-Hardware`, `agibot_x1_hardware`, `TienKung_URDF` |
| **L2. Bus trường thời gian thực & Nguồn** | Vòng lặp điều khiển khớp xác định 1 kHz+ | **EtherCAT** (toàn thân), **CAN-FD** (`ISO 11898-1`, bàn tay/nút), bus 48–72V | [`SOEM`](https://github.com/OpenEtherCATsociety/SOEM), [`ethercat_driver_ros2`](https://github.com/ICube-Robotics/ethercat_driver_ros2) |
| **L3. Định dạng động học & Vật lý** | Mô tả mô phỏng & bản sao số | **URDF**, **MJCF** (MuJoCo), **SimReady OpenUSD** | [`OpenUSD`](https://github.com/PixarAnimationStudios/OpenUSD), `mujoco`, `TienKung_URDF` |
| **L4. Middleware thời gian chạy** | Truyền thông điệp liên nút & trừu tượng hóa phần cứng | **ROS 2** + **DDS** (`Fast-DDS`, `CycloneDDS`), **`AimRT`**, C++ không cần ROS | [`Fast-DDS`](https://github.com/eProsima/Fast-DDS), [`cyclonedds`](https://github.com/eclipse-cyclonedds/cyclonedds), [`AimRT`](https://github.com/AimRT/AimRT), [`moveit2`](https://github.com/moveit/moveit2), [`rmf`](https://github.com/open-rmf/rmf) |
| **L5. Vận động & WBC** | Giữ thăng bằng, phục hồi va chạm, bám quỹ đạo chuyển động | ZMP, Convex MPC + QP WBC, RL song song sim-to-real, điều khiển từ xa/ánh xạ chuyển động | [`pinocchio`](https://github.com/stack-of-tasks/pinocchio), [`ocs2`](https://github.com/leggedrobotics/ocs2), `IsaacLab`, `TienKung-Lab` |
| **L6. Physical AI / VLA** | Chuyển đổi chỉ dẫn thị giác-ngôn ngữ thành hành động liên tục | Diffusion Policy, Flow Matching, Action Chunking (`RT-2`, `OpenVLA`, `π0`, `GR00T N1`, `XR-1`, `GO-1`) | `Isaac-GR00T`, `XR-1`, `lerobot` |
| **L7. Định dạng ghi nhật ký & Tập dữ liệu** | Ghi dữ liệu đa phương thức & huấn luyện đa hình thái | **MCAP**, **LeRobot** (Parquet+MP4), **RLDS**, `AgiBot World`, `RoboMIND` | [`mcap`](https://github.com/foxglove/mcap), [`rlds`](https://github.com/google-research/rlds), `AgiBot-World`, `RoboMIND-Sim` |
