# 07. Hệ thống Phân loại Robot, Humanoid & Cheetaroid và Chiến lược Thuật ngữ 30 Ngôn ngữ

> Dữ liệu có cấu trúc: [`data/glossary.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/data/glossary.json) (82 thuật ngữ cốt lõi), [`i18n/glossary-30lang.json`](file:///Users/jaichang/Documents/GitHub/humanoid-map/i18n/glossary-30lang.json) (30 ngôn ngữ x 35+ khóa cốt lõi)

## 1. Hệ thống Phân loại Kiểu dáng Robot

```mermaid
flowchart TD
  R["Robot (ISO 8373:2021)"] --> IND["Công nghiệp / Cobot"]
  R --> MOB["Di động / AMR / Tay máy di động"]
  R --> LEG["Có chân & Mô phỏng sinh học"]
  R --> WEAR["Khung xương ngoài / Robot mềm"]

  LEG --> HUM["Robot hình người (Humanoid)"]
  LEG --> QUAD["Robot bốn chân"]
  LEG --> HEX["Robot sáu chân (Hexapod)"]

  HUM --> BIP["Robot hình người hai chân (Atlas, Optimus, G1)"]
  HUM --> WHL["Robot hình người bánh xe (Galbot G1, RB-Y1, HMND 01)"]
  HUM --> AND["Android / Gynoid (Ameca, Sara)"]
  HUM --> CEN["Robot nhân mã (IIT Centauro)"]

  QUAD --> CHT["Cheetaroid (Robot bốn chân tốc độ cao lấy cảm hứng từ báo săn:\ndòng Sogang Cheetaroid, MIT Cheetah, KAIST Hound)"]
```

## 2. Các Thuật ngữ Cốt lõi Thường bị Nhầm lẫn

| Thuật ngữ | Tiêu chuẩn ISO? | Định nghĩa Cốt lõi | Ví dụ Tiêu biểu |
| :--- | :---: | :--- | :--- |
| **Robot** | `ISO 8373:2021` | Cơ cấu truyền động có khả năng tự di chuyển hoặc thao tác tự chủ trong thế giới vật lý | Bao gồm tất cả các hạng mục robot |
| **Robotics** | `ISO 8373:2021` | Khoa học, kỹ thuật và công nghiệp kết hợp cơ khí, điện tử, điều khiển và AI | Toàn bộ lĩnh vực học thuật & công nghiệp |
| **Embodied AI** | Phi tiêu chuẩn (nghiên cứu/chính sách) | AI học hỏi thông qua tương tác vật lý với môi trường qua một thân thể (Trung Quốc: `具身智能`) | Figure Helix, AgiBot GO-1 |
| **Physical AI** | Phi tiêu chuẩn (công nghiệp) | Các mô hình thế giới và AI nền tảng cho robot nắm bắt các định luật vật lý và động lực học | NVIDIA Cosmos, GR00T |
| **Humanoid** | `ISO 8373` / `25785-1` | Robot có **hình thái chức năng giống người** (đầu, thân, hai cánh tay, hai chân hoặc bánh xe) | Optimus, Atlas, Unitree G1, Figure |
| **Android** | Phi tiêu chuẩn (cách dùng phổ thông) | Phân lớp con của robot hình người được thiết kế mô phỏng gần giống làn da, biểu cảm và ngoại hình con người | Ameca, Clone Alpha, Sara |
| **Gynoid** | Phi tiêu chuẩn (cách dùng phổ thông) | Android có ngoại hình giống phụ nữ | Các android giao tiếp/triển lãm |
| **Wheeled Humanoid** | Phi tiêu chuẩn (công nghiệp) | Thân trên dạng người kết hợp với đế bánh xe đa hướng nhằm đạt ROI nhà máy trong ngắn hạn | Galbot G1, RB-Y1, HMND 01 Wheeled |
| **Quadruped** | `ISO 25785-1` (CD) | Robot đi bộ động bằng bốn chân | Spot, ANYmal, Unitree Go2 |
| **Cheetaroid** | **Phi tiêu chuẩn (thuật ngữ khu vực/dòng dõi)** | Xem mục chuyên biệt bên dưới | Dòng Sogang Cheetaroid, MIT Cheetah |

## 3. Lý do "Cheetaroid" Quan trọng trên Bản đồ Robot hình người

1. **Nguồn gốc chính xác của thuật ngữ**:
   - **Cheetaroid** được biết đến nhiều nhất tại Hàn Quốc là tên của dự án robot bốn chân tốc độ cao mô phỏng sinh học phục vụ ứng phó thảm họa do **nhóm của GS. Kyoungchul Kong tại Đại học Sogang** dẫn dắt.
   - Trong các thảo luận đại chúng, thuật ngữ này cũng được dùng không chính thức để gom nhóm dòng robot bốn chân tốc độ cao lấy cảm hứng từ báo săn, bao gồm **MIT Cheetah** (GS. Sangbae Kim) và **KAIST Hound** (GS. Hae-Won Park). Vì đây **không phải là thuật ngữ chuẩn ISO**, giao diện web đánh dấu đây là thuật ngữ khu vực/dòng dõi và liên kết nó về lớp cha (`Quadruped Robot`).
2. **Tiền thân công nghệ của robot hình người chạy điện hiện đại**:
   - Các bộ truyền động **Quasi-Direct Drive (QDD)** và **Convex MPC** do dòng MIT Cheetah tiên phong, cùng với các quy trình **RL Sim-to-Real** song song quy mô lớn từ ETH ANYmal và KAIST Hound, đã trực tiếp thúc đẩy sự trỗi dậy nhanh chóng của các robot hình người đi hai chân chạy điện hiện đại như Unitree H1/G1, Berkeley Humanoid và Digit.
   - Theo đó, `data/robots.json` gắn thẻ các nền tảng bốn chân tiêu biểu với `form_factor: "quadruped_cheetahroid"` để người dùng có thể bật/tắt riêng trên bản đồ.

## 4. Hướng dẫn Bản địa hóa 30 Ngôn ngữ

- **Bản dịch bản địa + từ viết tắt gốc**: Các từ viết tắt quốc tế như `VLA`, `QDD`, `Sim2Real` và `WBC` được hiển thị bằng ngôn ngữ bản địa kèm theo `(VLA)` để cả nhà phát triển lẫn độc giả phổ thông đều có thể đọc lướt nhanh chóng (ví dụ: tiếng Hàn `비전-언어-행동 모델 (VLA)`, tiếng Ả Rập `نموذج الرؤية واللغة والفعل (VLA)`).
- **Bảo toàn ghi chú ngữ cảnh khu vực**: Các khái niệm mang tính đặc thù văn hóa như `具身智能 (Embodied AI)` của Trung Quốc và `치타로이드 (Cheetaroid)` của Hàn Quốc vẫn giữ nguyên trường `regional_note` xuyên suốt các giao diện UI đã bản địa hóa.
- **Kiểm tra RTL**: Các chế độ hiển thị tiếng Ả Rập (`ar`), tiếng Do Thái (`he`) và tiếng Ba Tư (`fa`) áp dụng thẻ `<bdi>` hoặc CSS `unicode-bidi: isolate` để các từ viết tắt hỗn hợp (`(VLA)`, `(QDD)`) và các con số không bao giờ làm vỡ bố cục hai chiều.
