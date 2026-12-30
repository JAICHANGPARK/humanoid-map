# 05. Chính sách Toàn cầu, Quy định An toàn & Đạo đức và Tiêu chuẩn về Robot hình người

> Dữ liệu có cấu trúc: [`data/policies.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/policies.json) (62 chính sách, liên minh và tiêu chuẩn quốc tế)

## 1. Các Tiêu chuẩn An toàn Quốc tế (ISO/TC 299, Geneva)

| Tiêu chuẩn | Trạng thái | Phạm vi chính và Mức độ liên quan đến Robot hình người |
| :--- | :---: | :--- |
| **ISO 10218:2025** (Phần 1 & 2) | **Đã ban hành (2025)** | Bản sửa đổi toàn diện đầu tiên kể từ năm 2011. Đưa ra **Nguyên tắc An toàn theo Ứng dụng** bao quát toàn bộ ô triển khai thay vì chỉ riêng robot độc lập, tích hợp các quy định về robot cộng tác (`ISO/TS 15066`) và bổ sung các yêu cầu về an ninh mạng cho robot. Áp dụng tại Hoa Kỳ: `ANSI/A3 R15.06-2025`. |
| **ISO 25785-1** | **Dự thảo (CD)** | Giải quyết khoảng trống trong các tiêu chuẩn AGV/AMR bánh xe bằng một bộ quy tắc chuyên biệt cho **robot di động công nghiệp ổn định động** (robot hai chân, bốn chân, robot hình người giữ thăng bằng). Định nghĩa các mối nguy sụp đổ khi mất nguồn, lực va chạm cho phép và **Phân vùng Động (Dynamic Zoning)**. |

## 2. Ma trận So sánh Chiến lược Chính sách Khu vực

| Quốc gia / Khu vực | Chính sách hoặc Cơ quan Chủ lực | Mô hình Quản trị | Đặc điểm chính (2024-2027) |
| :--- | :--- | :--- | :--- |
| **Trung Quốc (`CN`)** | Hướng dẫn của MIIT, Tiêu chuẩn Robot hình người & Embodied AI | Sản xuất hàng loạt & tiêu chuẩn do Nhà nước dẫn dắt | Mục tiêu đạt hơn 100+ tiêu chuẩn quốc gia vào năm 2028; **quy định đạo đức (gắn nhãn danh tính máy vĩnh viễn, công tắc tắt bắt buộc tính năng mô phỏng cảm xúc, biện pháp phòng ngừa phụ thuộc cảm xúc)** và kiểm soát xuất khẩu đối với linh kiện phần cứng robot có chân. |
| **Hàn Quốc (`KR`)** | K-Humanoid Alliance (M.AX), Hướng dẫn An toàn Robot hình người | Liên minh công-tư | Liên minh do MOTIE dẫn dắt gồm hơn 40+ đối tác công nghiệp/học thuật/nghiên cứu (Hyundai, Samsung, LG, Rainbow, KAIST, SNU) cam kết **KRW 1T+ đến năm 2030**. Chuẩn bị ban hành hướng dẫn an toàn cộng tác robot hình người không hàng rào đầu tiên của Hàn Quốc vào năm 2026. |
| **Hoa Kỳ (`US`)** | Thị trường dẫn dắt + NSF/DARPA + tái nội địa hóa chuỗi cung ứng | Vốn đầu tư mạo hiểm tư nhân & lưỡng dụng | Thương mại hóa các mô hình nền tảng do các tập đoàn công nghệ lớn và startup thúc đẩy, tái đưa chuỗi cung ứng về nước và áp dụng `ANSI/A3 R15.06-2025`. |
| **Nhật Bản (`JP`)** | Moonshot Goal 3, NEDO | R&D giải quyết thách thức xã hội | Nghiên cứu và phát triển robot AI dài hạn (mục tiêu 2050) phục vụ sự chung sống giữa người và robot trong xã hội già hóa, bảo vệ thế mạnh cốt lõi về hộp giảm tốc chính xác và cảm biến. |
| **Liên minh châu Âu (`EU/BE`)** | Quy định Máy móc `(EU) 2023/1230`, Đạo luật AI của EU | Quản lý chặt chẽ & lấy con người làm trung tâm | **Bắt buộc thực thi từ ngày 20 tháng 1 năm 2027**. Yêu cầu chứng nhận pháp lý cho các chức năng an toàn dựa trên AI và an ninh mạng; AI Omnibus tinh giản quy trình đánh giá sự phù hợp đối với AI hiện thân rủi ro cao theo Quy định Máy móc. |
| **Đức (`DE`)** | Robotics Institute Germany (RIG) | Mạng lưới R&D quốc gia phân tán | Nguồn vốn mồi EUR 20M+ từ BMBF liên kết 14 tổ chức bao gồm TUM, KIT, TU Berlin, DLR, DFKI, Fraunhofer và Max Planck. |
| **Vương quốc Anh (`GB`)** | ARIA (Robot Dexterity & Locomotion) | R&D rủi ro cao, lợi nhuận cao | Các khoản tài trợ tập trung cho sự khéo léo xúc giác, đột phá về di chuyển và các trung tâm thương mại hóa. |
| **Pháp (`FR`)** | France 2030 / PEPR Robotics | Chủ quyền công nghệ | Nỗ lực neo giữ tại CNRS, Inria và CEA về AI hiện thân tiết kiệm năng lượng và hệ sinh thái robot hình người có chủ quyền của châu Âu. |
| **Singapore (`SG`)** | National Robotics Programme (NRP) | Bãi thử nghiệm & khả năng tương tác | Dẫn đầu các tiêu chuẩn đội robot đa chủng loại `Open-RMF`, triển khai trong bệnh viện/logistics và tích hợp an toàn lao động của MOM. |
| **Ấn Độ (`IN`)** | Chiến lược Robot Quốc gia MeitY & IndiaAI | Sản xuất & phát triển hệ sinh thái | Mục tiêu trở thành trung tâm Physical AI toàn cầu vào năm 2030, kết hợp tiêu chuẩn BIS, cơ chế thử nghiệm có kiểm soát (regulatory sandboxes) và nhu cầu mua sắm công. |
| **Ả Rập Xê Út & UAE (`SA/AE`)** | Vision 2030 / AI Strategy 2031 | Vốn chủ quyền & đô thị thông minh | Nguồn vốn quy mô lớn (Prosperity7), nghiên cứu tại MBZUAI và các bãi thử nghiệm thực địa tại NEOM/đô thị thông minh. |
| **Canada (`CA`)** | Pan-Canadian AI Strategy | R&D công-tư | Đầu tư vốn công trực tiếp (BDC, InBC) vào các doanh nghiệp robot hình người thương mại như Sanctuary AI. |
| **Úc (`AU`)** | National Robotics Strategy (DISR) | Tập trung vào robot thực địa | Robot khai khoáng và nông nghiệp trong môi trường khắc nghiệt song hành cùng quá trình chuyển đổi an toàn lao động. |
| **Đài Loan (`TW`)** | Chính sách bán dẫn & máy móc thông minh | Trung tâm linh kiện toàn cầu | Chip AI (TSMC) kết hợp cùng vòng bi chính xác, cảm biến và hạ tầng sản xuất của Foxconn/Delta. |

## 3. Các Điểm kiểm soát Địa chính trị & Kiểm soát Xuất khẩu

- **Phân tách chuỗi cung ứng**: Các biện pháp kiểm soát của Trung Quốc đối với nam châm đất hiếm, cơ cấu chấp hành giá rẻ và linh kiện phần cứng robot có chân đối trọng với các biện pháp kiểm soát an ninh của Hoa Kỳ và đồng minh đối với năng lực tính toán AI, công cụ mô phỏng và cảm biến tiên tiến.
- **Cách sử dụng trên bản đồ**: Lọc `policies.json` theo `policy_type` (`national_strategy`, `safety_ethics_regulation`, `international_standard`, `trade_export_control`, `public_private_consortium`) để đối chiếu các khu vực quản lý chặt chẽ (EU, CN, KR) với các khu vực do thị trường dẫn dắt (US, NO).
