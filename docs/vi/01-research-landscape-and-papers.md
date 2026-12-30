# 01. Bức tranh Nghiên cứu Toàn cầu và Ánh xạ Bài báo Khoa học

> Nguồn: [OpenAlex API](https://help.openalex.org/) (CC0) và [arXiv API](https://info.arxiv.org/help/api/index.html). Ngày chụp dữ liệu: `2026-12-30`.

![Nghiên cứu VLA và thao tác tay máy đã thúc đẩy mức tăng trưởng công bố gấp 23x từ năm 2010 đến năm 2026](visuals/02_research_surge_small_multiples.png)
*Nguồn: Các công trình được lập chỉ mục hàng năm trên OpenAlex API (2010 đến 2026), tổng hợp trong `data/trends.json`.*

## 1. Sản lượng nghiên cứu theo quốc gia (OpenAlex, 2020 đến 2026)

Trung Quốc (`CN`) và Hoa Kỳ (`US`) tạo thành nhóm hai nước dẫn đầu rõ rệt trên toàn cầu, tiếp theo là châu Âu (`GB`, `DE`, `IT`, `FR`, `CH`, `NL`), Đông Á (`JP`, `KR`, `HK`, `SG`), Canada, Ấn Độ và Úc.

| Hạng | Quốc gia | Bài báo robot hình người | Di chuyển (`T10879`) | Thao tác (`T10653`) | VLA / AI | Tổ chức đã ánh xạ |
| :---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | Trung Quốc (`CN`) | 12,674 | 8,064 | 24,264 | 26,566 | 107 |
| 2 | Hoa Kỳ (`US`) | 11,857 | 4,973 | 13,879 | 30,669 | 103 |
| 3 | Vương quốc Anh (`GB`) | 5,227 | 1,269 | 4,334 | n/a | 32 |
| 4 | Đức (`DE`) | 4,844 | 1,296 | 5,481 | 8,765 | 21 |
| 5 | Nhật Bản (`JP`) | 4,061 | 3,228 | 5,592 | 3,557 | 31 |
| 6 | Hàn Quốc (`KR`) | 2,354 | 960 | 2,973 | 3,793 | 13 |

## 2. Phương pháp luận ánh xạ đơn vị trực thuộc tổ chức

Bản đồ atlas ánh xạ **600 trường đại học và phòng thí nghiệm nghiên cứu** sử dụng mã định danh ROR và tọa độ WGS84 đã xác thực từ OpenAlex (`data/institutions.json`, `data/geo/institutions.geojson`). Tổng danh mục bài báo được lập chỉ mục bao gồm **2,959 công trình đã loại bỏ trùng lặp** (`31` bài báo cột mốc được tuyển chọn, `982` từ OpenAlex, `1,946` từ arXiv) với **1,991 bài báo được liên kết trực tiếp** tới các tổ chức đã ánh xạ.

## 3. Sự tiến hóa mô hình nghiên cứu (2018 đến 2026)

1. **Điều khiển dựa trên mô hình (ZMP, MPC, WBC)** đã thiết lập nền tảng giữ thăng bằng động và phần cứng đi hai chân.
2. **Học tăng cường truyền từ mô phỏng ra thực tế (Sim-to-real RL)** đã mở khóa khả năng di chuyển linh hoạt cho robot bốn chân và hai chân với chi phí thấp (`Unitree`, `ETH RSL`, `CMU`, `MIT`).
3. **Các mô hình nền tảng VLA (bước ngoặt năm 2023)** đã thúc đẩy **mức tăng trưởng công bố gấp 22.9x** (`2,285` lên `52,413` công trình/năm), hợp nhất thị giác, ngôn ngữ và các hành động robot liên tục.
