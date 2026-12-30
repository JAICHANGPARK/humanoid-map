# 03. Dự báo Quy mô Thị trường Toàn cầu và Danh mục Robot

> Bộ dữ liệu: `data/robots.json` (**145 nền tảng** thuộc các nhóm `commercial`, `pilot`, `rd`, `historical`), `data/supply_chain.json` (**91 nhà cung cấp Cấp 1/Cấp 2**).

## 1. Dự báo thị trường từ các tổ chức

| Nguồn | Giai đoạn | Dự báo doanh thu | Triển vọng sản lượng |
| :--- | :---: | :--- | :--- |
| TrendForce | 2025 đến 2026 | Dưới $1B | 50k đến 90k thiết bị xuất xưởng ban đầu |
| Goldman Sachs (cơ sở) | 2035 | $38B | 1.4M thiết bị mỗi năm |
| Goldman Sachs (tích cực) | 2035 | $205B | Ứng dụng rộng rãi trong công nghiệp & chăm sóc |
| Morgan Stanley | 2050 | $5T | ~1B thiết bị đang hoạt động toàn cầu |

## 2. Sự sụt giảm chi phí BOM và giải phẫu cấu tạo

![Cơ cấu chấp hành và bàn tay khéo léo chiếm 73% chi phí BOM phần cứng robot hình người](visuals/01_humanoid_bom_cutaway.png)
*Nguồn: Tổng hợp chuỗi cung ứng phần cứng từ Global Humanoid Atlas (`data/supply_chain.json`, 91 nhà cung cấp được theo dõi) và phân tích tháo rời thiết bị (teardown) của OEM.*

- **Thu hẹp giá thành**: Các nền tảng nghiên cứu trước đây có giá **$150k đến $250k**; các nền tảng thương mại gần đây hướng tới mức **$5.9k đến $30k** (`Unitree R1` $5.9k+, `EngineAI PM01` ~$12k, `Unitree G1` $16k+, `Tesla Optimus` mục tiêu $20k đến $30k).
- **Tỷ trọng chi phí linh kiện**: Cơ cấu chấp hành và vít me (~55%), bàn tay khéo léo và cảm biến xúc giác (~18%), khối tính toán/cảm biến/pin (~17%) và kết cấu/lắp ráp (~10%).
- **Phân bổ kiểu dáng**: Robot đi hai chân (88 nền tảng), robot hình người có bánh xe (29), robot bốn chân/cheetaroid (13), thân trên (11), android (4).
