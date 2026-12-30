# 09. Phân tích Chuyên sâu Hệ sinh thái Robot hình người Trung Quốc

> **Ảnh chụp nhanh (`as_of_date`)**: `2026-12-30`  
> **Dữ liệu chính**: `data/countries.json`, `data/institutions.json`, `data/robots.json`, `data/supply_chain.json`, `data/investments.json`, `data/opensource.json`, `data/policies.json` (OpenAlex, arXiv, GitHub)

## 1. Tóm tắt điều hành: bộ ba nghiên cứu, BOM và sản xuất hàng loạt

Trong số tất cả 92 quốc gia được theo dõi trong bản đồ atlas này, **Trung Quốc (`CN`)** và **Hoa Kỳ (`US`)** tạo thành thế song mã toàn cầu rõ rệt (`Tier 1 Leader`). Trung Quốc dẫn đầu thế giới về **số lượng nền tảng robot được theo dõi (49), doanh nghiệp chuỗi cung ứng nội địa (29), tổ chức được ánh xạ (107) và số lượng bài báo về robot hình người/di chuyển/thao tác**. Hoa Kỳ dẫn đầu về **nguồn vốn được theo dõi ($10.10B so với $7.30B)**, **bài báo mô hình nền tảng VLA (30,669 so với 26,566)** và **kho mã nguồn mở (114 so với 88)**.

| Chỉ số cốt lõi (2020 đến 2026) | Trung Quốc (CN) | Hoa Kỳ (US) | Hàn Quốc (KR) | Nhật Bản (JP) | Đức (DE) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Bài báo robot hình người | **12,674** | 11,857 | 2,354 | 4,061 | 4,844 |
| Bài báo di chuyển | **8,064** | 4,973 | 960 | 3,228 | 1,296 |
| Bài báo thao tác | **24,264** | 13,879 | 2,973 | 5,592 | 5,481 |
| Bài báo VLA và embodied AI | 26,566 | **30,669** | 3,793 | 3,557 | 8,765 |
| Trường đại học & phòng thí nghiệm đã ánh xạ | **107** | 103 | 13 | 31 | 21 |
| Nền tảng robot được theo dõi | **49** | 32 | 15 | 14 | 5 |
| OEM & nhà phát triển được theo dõi | **33** | 26 | 13 | 14 | 5 |
| Doanh nghiệp chuỗi cung ứng BOM cốt lõi | **29** | 13 | 11 | 9 | 9 |
| Kho mã nguồn mở | 88 | **114** | 5 | 4 | 7 |
| Chính sách & tiêu chuẩn | **9** | 7 | 5 | 3 | 2 |
| Vòng gọi vốn được theo dõi | **34** | 29 | 8 | 4 | 4 |
| Nguồn vốn được theo dõi (USD M) | $7,297M | **$10,099M** | $3,146M | $500M | $1,765M |

## 2. Bốn cụm công nghiệp khu vực chiếm 88% trong số 49 nền tảng của Trung Quốc

![Bốn cụm công nghiệp khu vực chiếm 88% trong số 49 nền tảng robot hình người được theo dõi của Trung Quốc](visuals/03_china_four_cluster_architecture.png)
*Nguồn: Kho lưu trữ Global Humanoid Atlas (`data/robots.json`, `data/institutions.json`, `data/supply_chain.json`, `data/investments.json`), tính đến 2026-12-30.*

| Cụm công nghiệp | Nền tảng | Vai trò | Đơn vị neo giữ & hạ tầng công | Các OEM & nhà cung cấp chủ chốt |
| :--- | ---: | :--- | :--- | :--- |
| **Thâm Quyến** (Nanshan) | 15 | Sản xuất hàng loạt & thung lũng BOM | Quỹ AI & robot $1.4B, Kế hoạch Embodied AI Thâm Quyến (2025 đến 2027) | UBTECH, LimX, EngineAI, Leju, Dobot, Pudu, Astribot, Zhaowei, PaXini, Inovance, RoboSense, Livox, Orbbec |
| **Bắc Kinh** (E-Town & Haidian) | 11 | Tiêu chuẩn & doanh nghiệp tách ra từ đại học | X-Humanoid (Tiangong), Quỹ Robot Bắc Kinh $1.4B, Giải Bán Marathon & Thế vận hội Robot hình người Thế giới | Tiangong Ultra, Galbot, RobotEra, Booster, Noetix, Galaxea, Xiaomi, Inspire Robots, D-Robotics |
| **Hàng Châu** (Zhejiang) | 9 | Đột phá chi phí do thị trường dẫn dắt | Đại học Chiết Giang, Kế hoạch Robot hình người Chiết Giang (2024) | Unitree R1/G1/H2/Go2/B2, DEEP Robotics, MirrorMe, BrainCo, Sanhua, Shuanghuan |
| **Thượng Hải** (Zhangjiang) | 8 | Dữ liệu huấn luyện không đồng nhất & VLA | OpenLoong/Qinglong, bãi huấn luyện không đồng nhất 5,000 m² (~100 robot), Shanghai AI Lab | AgiBot A2/Lingxi, Fourier GR-1 to GR-3, Kepler K2, DroidUp, Moons', Hesai |
| **Các trung tâm mới nổi** | 6 | Lấn sân từ hãng xe điện & hộp giảm tốc | USTC (Hợp Phì), HIT (Cáp Nhĩ Tân), Kế hoạch xe điện An Huy | XPeng IRON, GAC GoMate (Quảng Châu), MagicLab & Leaderdrive (Tô Châu), Chery Mornine (Vu Hồ), HIT (Cáp Nhĩ Tân) |

## 3. Top 15 trường đại học và phòng thí nghiệm Trung Quốc (OpenAlex 2020 đến 2026)

| Hạng | Tổ chức (OpenAlex ID) | Thành phố | Humanoid | Locomotion | Manipulation | VLA | Lượt trích dẫn |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | **Tsinghua University** (`I99065089`) | Bắc Kinh | **1,258** | 384 | **2,349** | **3,247** | 13,137,326 |
| 2 | **Shanghai Jiao Tong University** (`I183067930`) | Thượng Hải | 811 | 423 | 1,677 | 2,004 | 10,364,321 |
| 3 | **Zhejiang University** (`I76130692`) | Hàng Châu | 782 | 446 | 1,464 | 1,810 | 10,457,933 |
| 4 | **Chinese Academy of Sciences** (`I19820366`) | Bắc Kinh | 769 | 408 | 1,801 | 1,799 | **39,177,305** |
| 5 | **Peking University** (`I20231570`) | Bắc Kinh | 663 | 125 | 1,119 | 1,928 | 10,131,741 |
| 6 | **Harbin Institute of Technology** (`I204983213`) | Cáp Nhĩ Tân | 608 | **661** | 1,207 | 815 | 5,114,842 |
| 7 | **UCAS** (`I4210165038`) | Bắc Kinh | 436 | 207 | 1,111 | 1,205 | 12,310,139 |
| 8 | **Beihang University** (`I82880672`) | Bắc Kinh | 372 | 280 | 873 | 867 | 3,395,026 |
| 9 | **Fudan University** (`I24943067`) | Thượng Hải | 371 | 128 | 626 | 1,114 | 7,142,292 |
| 10 | **Beijing Institute of Technology** (`I125839683`) | Bắc Kinh | 369 | 498 | 632 | 624 | 3,067,457 |
| 11 | **USTC** (`I126520041`) | Hợp Phì | 335 | 197 | 716 | 927 | 7,090,445 |
| 12 | **Tongji University** (`I116953780`) | Thượng Hải | 311 | 149 | 607 | 767 | 4,430,368 |
| 13 | **HUST** (`I47720641`) | Vũ Hán | 293 | 153 | 671 | 552 | 6,851,673 |
| 14 | **HKUST (Guangzhou)** (`I4405261251`) | Quảng Châu | 274 | 73 | 411 | 800 | 226,210 |
| 15 | **Institute of Automation (CASIA)** (`I4210112150`) | Bắc Kinh | 264 | 129 | 864 | 869 | 983,676 |

## 4. Phân tầng nền tảng và sự tham gia của các OEM xe điện (49 nền tảng Trung Quốc)

- **Cơ cấu giai đoạn**: `commercial` 23, `pilot` 18, `rd` 6, `historical` 2. Kiểu dáng: 38 đi hai chân, 7 bánh xe, 4 bốn chân.
- **Tầng 1 (Các hãng tạo đột phá về sản lượng & giá thành)**: **Unitree** (`R1` $5,900+, `G1` $16,000+, `H2` $29,900+), **AgiBot** (`A2/G1`, `Lingxi X1/X2`), **UBTECH** (`Walker S1/S2`, HKEX:9880, triển khai tại NIO/BYD/Zeekr/Geely/Audi-FAW).
- **Tầng 2 (Các startup Embodied AI)**: **Galbot** (`G1`), **RobotEra** (`STAR1/L7/Q5`), **LimX** (`TRON 1`, `CL-2`, `Oli`), **EngineAI** (`SA01`, `PM01` ~$12k, `SE01/T800`), **Booster** (`T1/K1`), **Fourier** (`GR-1/GR-2/GR-3`), **Kepler** (`K2`), **Leju** (`Kuavo`), **Dobot** (`Atom`), **Noetix**, **MagicLab**, **Astribot**.
- **Tầng 3 (Các OEM xe điện lấn sân)**: **XPeng IRON** (76 DOF, tách công ty với vòng gọi vốn $900M tại định giá $6.3B), **GAC GoMate**, **Chery Mornine**, **Xiaomi CyberOne**.
- **Tầng 4 (Nền tảng tham chiếu mở của nhà nước)**: **Tiangong / Tiangong Ultra** (Bắc Kinh X-Humanoid), **Qinglong / OpenLoong** (Thượng Hải, tải trọng 40 kg, mã nguồn mở).

## 5. Chuỗi cung ứng BOM theo chiều dọc và sự sụt giảm chi phí (29 nhà cung cấp Trung Quốc)

![Cơ cấu chấp hành và bàn tay khéo léo chiếm 73% chi phí BOM phần cứng robot hình người](visuals/01_humanoid_bom_cutaway.png)
*Nguồn: Tổng hợp chuỗi cung ứng Global Humanoid Atlas (`data/supply_chain.json`, 29 nhà cung cấp Trung Quốc trong tổng số 91 toàn cầu).*

Trung Quốc duy trì các doanh nghiệp đầu ngành Cấp 1 và Cấp 2 nội địa trên mọi lớp BOM: hộp giảm tốc sóng hài và RV (**Leaderdrive**, **Shuanghuan**, **Laifual**), trục vít me hành tinh và cơ cấu chấp hành tuyến tính (**Sanhua**, **Tuopu**, **Hengli**, **Best Precision**, **Nanjing Craft**, **Wuzhou Xinchun**), động cơ không lõi/không khung (**Moons'**, **Zhaowei**, **Inovance**, **Kinco**, **MyActuator**, **CubeMars**, **RobStride**), bàn tay khéo léo (**Inspire Robots**, **BrainCo**, **Linkerbot**), cảm biến xúc giác và lực/mô-men xoắn (**PaXini**, **Keli**), LiDAR 3D và thị giác (**Hesai**, **RoboSense**, **Livox**, **Orbbec**), chip silicon cho robot (**D-Robotics**, **Black Sesame**) và pin (**CATL**, **EVE Energy**).

## 6. Các kho mã nguồn mở Embodied AI hàng đầu của Trung Quốc (88 kho được theo dõi)

Các kho lưu trữ tiêu biểu liên kết trực tiếp với phần cứng thực tế và phòng thí nghiệm bao gồm [`taichi`](https://github.com/taichi-dev/taichi) (28.5k sao), [`tianshou`](https://github.com/thu-ml/tianshou) (11.1k), [`RLinf`](https://github.com/RLinf/RLinf) (5.9k), [`starVLA`](https://github.com/starVLA/starVLA) (4.1k), [`unitree_rl_gym`](https://github.com/unitreerobotics/unitree_rl_gym) (3.7k), [`AgiBot-World`](https://github.com/OpenDriveLab/AgiBot-World) (3.2k), [`Humanoid-Gym`](https://github.com/roboterax/humanoid-gym) (2.1k), [`RoboticsDiffusionTransformer`](https://github.com/thu-ml/RoboticsDiffusionTransformer) (1.8k), [`InternNav`](https://github.com/Sage-PhysicalAI/InternNav) (1.2k) và [`UniVLA`](https://github.com/OpenDriveLab/UniVLA) (1.2k).

## 7. Cấu trúc nguồn vốn, tiêu chuẩn quốc gia 2028 và địa chính trị

- **Quỹ định hướng nhà nước (~$2.94B, chiếm 40% trong tổng số $7.30B được theo dõi)**: Quỹ Robot Bắc Kinh ($1.4B), Quỹ AI & Robot Thâm Quyến ($1.4B), Quỹ Embodied AI Thượng Hải ($140M).
- **Các vòng gọi vốn tư nhân lớn & IPO**: XPeng IRON ($900M / định giá $6.3B), Galbot ($350M + $300M), LimX ($200M + $200M / $2.1B), RobotEra ($200M + $140M), EngineAI ($200M / $1.45B), AgiBot ($200M / $2.0B), Leju ($200M), Unitree ($140M), cùng các đợt IPO trên HKEX của **UBTECH** (9880), **RoboSense** (2498) và **Dobot** (2432).
- **Tiêu chuẩn & kiểm soát**: Ý kiến Chỉ đạo năm 2023 của MIIT đã dẫn tới **Hệ thống Tiêu chuẩn 2026 đến 2028 (100+ tiêu chuẩn quốc gia thuộc SAC/TC591)** bao phủ tính mô-đun, an toàn, công khai danh tính máy và công tắc tắt chế độ cảm xúc, song hành cùng các biện pháp kiểm soát xuất khẩu có mục tiêu năm 2026 đối với phần cứng di chuyển bằng chân.

## 8. Nguồn và giấy phép

Dữ liệu được lấy từ các tệp JSON trong kho lưu trữ (`data/*.json`), [OpenAlex API](https://openalex.org/) (CC0), [arXiv API](https://arxiv.org/) và siêu dữ liệu kho lưu trữ công khai trên GitHub. Xem các thông báo trong `.licenses/` để biết điều khoản ghi công.
