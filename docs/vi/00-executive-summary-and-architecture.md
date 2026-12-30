# 00. Tóm tắt Điều hành và Kiến trúc

> Ảnh chụp nhanh (`as_of_date`): `2026-12-30` | Phạm vi: dữ liệu nghiên cứu toàn cầu, i18n 30 ngôn ngữ, Quả địa cầu 3D tương tác và bản đồ lục giác Civilization

## 1. Tầm nhìn

**Global Humanoid Map** tích hợp hệ sinh thái robot hình người toàn cầu vào một bản đồ thế giới tương tác duy nhất hỗ trợ **30 ngôn ngữ** (bao gồm tiếng Ả Rập, tiếng Do Thái và tiếng Ba Tư viết từ phải sang trái RTL). Mọi quốc gia, trung tâm đô thị, trường đại học, nhà sản xuất robot gốc (OEM), nhà cung cấp và kho mã nguồn mở đều liên kết chéo sáu tuyến dữ liệu minh chứng:

1. **Nghiên cứu và bài báo khoa học**: Các công bố trên OpenAlex và arXiv được liên kết với 600 tổ chức đã định vị địa lý (ROR + WGS84).
2. **Hệ sinh thái mã nguồn mở**: Phần cứng, mô phỏng/RL, điều khiển toàn thân (WBC), mô hình VLA, bộ dữ liệu và các kho mã nguồn điều khiển từ xa (teleoperation).
3. **Quy mô thị trường và danh mục robot**: Dự báo từ các tổ chức tài chính (Goldman Sachs, Morgan Stanley, TrendForce), phân tích chi tiết cấu thành chi phí (BOM teardown) và 145 nền tảng được theo dõi.
4. **Dòng vốn**: 101 vòng gọi vốn, thương vụ M&A, IPO và quỹ định hướng nhà nước với tổng giá trị được theo dõi đạt $33.5B.
5. **Chính sách và tiêu chuẩn**: Các chiến lược quốc gia và tiêu chuẩn an toàn toàn cầu bao gồm `ISO 10218:2025` và `ISO 25785-1`.
6. **Truyền thông và tin tức trực tiếp**: 564 bài báo đa ngôn ngữ từ 195 nhà xuất bản cùng 107 kênh truyền thông, podcast và hội nghị.

![Nghiên cứu VLA và thao tác tay máy đã thúc đẩy mức tăng trưởng công bố gấp 23x từ năm 2010 đến năm 2026](visuals/02_research_surge_small_multiples.png)
*Nguồn: Các công trình được lập chỉ mục trên OpenAlex API (2010 đến 2026), tổng hợp trong `data/trends.json`.*

![Nguồn vốn hàng năm cho robot hình người tăng vọt 32x từ năm 2023 đến năm 2025 khi Trung Quốc và Hoa Kỳ chia nhau vị trí dẫn đầu](visuals/04_global_capital_and_leadership.png)
*Nguồn: Trình theo dõi đầu tư Global Humanoid Atlas (`data/investments.json`) và các chỉ số quốc gia từ OpenAlex/Atlas (`data/countries.json`).*

## 2. Kiến trúc dữ liệu

- Các bộ dữ liệu JSON chuẩn hóa trong `data/*.json` đóng vai trò là nguồn dữ liệu gốc duy nhất.
- Các lớp GeoJSON chuẩn RFC 7946 trong `data/geo/*.geojson` mã hóa nghiêm ngặt tọa độ theo định dạng `[lng, lat]`.
- `scripts/validate_data.py` thực thi kiểm tra tính hợp lệ của tọa độ, tính toàn vẹn tham chiếu và độ đầy đủ khóa của 30 ngôn ngữ trong CI trước mỗi lần build GitHub Pages.
- `scripts/sync_web_assets.py` đóng gói `data/`, `i18n/`, `docs/` và `docs/visuals/*.png` vào `web/public/content/`.

## 3. Trải nghiệm bản đồ kép và i18n 30 ngôn ngữ

- **Quả địa cầu 3D Atlas (MapLibre GL JS v5)**: Tô màu bản đồ phân cấp kiểu Google Trends, 128 trung tâm đô thị đang hoạt động, thẻ thông tin chi tiết khi di chuột, viền khí quyển và hình ảnh robot.
- **Bản đồ Lục giác Civilization 4X (HTML5 Canvas)**: Lấy cảm hứng từ `karpathy.ai/usaciv`, ánh xạ các chỉ số thực tế về nghiên cứu, phần cứng, nguồn vốn và mã nguồn mở lên các quần xã sinh vật, đường biên giới lãnh thổ, hành lang thương mại, phân khu và kỳ quan.
- **Bản địa hóa 30 ngôn ngữ**: Từ điển giao diện hoàn chỉnh trong `i18n/ui-messages-30lang.json`, tên quốc gia được bản địa hóa qua `Intl.DisplayNames` và các ấn bản nghiên cứu đa ngôn ngữ (`ko`, `en`, `ja`, `zh-Hans`).
