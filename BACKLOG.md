# Chiến lược & Danh sách Công cụ VietTools (Hub & Spoke)

Website được tổ chức theo kiến trúc **Hub & Spoke** cho thị trường Việt Nam: mỗi nhóm là một Hub (`/nhom/<category>`), mỗi công cụ là một URL chuẩn SEO (`/tools/<slug>`) xử lý **100% Client-side**, kèm công thức, hướng dẫn 3 bước và FAQ.

## 5 Trụ cột Traffic & Doanh thu

1. **Văn phòng & Kế toán (`office`) — Retention cao, dùng hằng ngày**
   - `vn-excel-cleaner`: Chuẩn hóa Excel/CSV, đổi VNI/TCVN3 → Unicode, xóa dòng trống, tách Họ/Đệm/Tên VN
   - `vietqr-batch-generator`: Tạo hàng loạt ảnh QR chuyển khoản VietQR từ danh sách / Excel + tải ZIP
   - `vn-payment-request-doc`: Tạo Giấy đề nghị thanh toán / Biên bản bàn giao chuẩn A4 in PDF
   - *(Đã có)* `text-data/number-to-words-vn`: Đọc số tiền thành chữ (Việt & Anh)

2. **Tài chính & Đời sống thực tế (`finance`) — CPC Google AdSense cao**
   - `vn-salary-ot-calculator`: Tính Lương Gross ↔ Net, tăng ca OT, BHTN & Thai sản
   - `home-car-loan-comparison`: Tính lãi vay mua nhà/xe (so sánh lãi suất cố định vs thả nổi)
   - `vn-car-ownership-cost`: Tính giá lăn bánh & chi phí nuôi xe ô tô theo tỉnh thành
   - *(Đã có)* `finance/currency-converter`: Quy đổi ngoại tệ

3. **Nhà bán hàng Online & Creator (`seller`, `image`) — Dễ viral & chia sẻ**
   - `ecommerce-price-calculator`: Tính giá bán tối thiểu & lãi ròng Shopee / TikTok Shop / Lazada
   - `ad-banned-words-checker`: Kiểm tra & tô đỏ từ cấm chạy quảng cáo Facebook / TikTok + gợi ý thay thế
   - `social-grid-splitter`: Cắt ảnh lưới 3x3, 3x1 đăng Facebook / Instagram + tải ZIP
   - `batch-image-watermark`: Chèn khung & watermark hàng loạt cho ảnh sản phẩm
   - *(Đã có)* `seller/tiktok-roas`, `image/batch-image-compress`, `image/signature-pad-generator`

4. **Kỹ thuật & Xử lý Dữ liệu (`dev`, `text-data`, `pdf`) — 100% Client-side, 0đ server**
   - `vn-mock-data-generator`: Tạo 1.000 dòng Mock Data chuẩn Việt Nam (tên Việt, SĐT, 63 tỉnh thành) ra JSON/CSV/SQL
   - `csv-json-markdown-converter`: Chuyển đổi đa năng JSON ↔ CSV/Excel & Markdown ↔ HTML/PDF
   - `diff-text-checker`: So sánh khác biệt 2 đoạn văn bản / code
   - `svg-png-base64`, `regex-tester`, `password-generator`, `rotate-delete-pdf`, `images-to-pdf`
   - *(Đã có)* `dev/json-formatter`, `text-data/remove-vn-accents`, `text-data/qr-code-generator`, `pdf/merge-pdf`, `pdf/split-pdf`

5. **Tương tác, Tập trung & Đời sống (`life`, `calendar`) — Dễ lên top tìm kiếm**
   - `lucky-wheel-team-picker`: Vòng quay may mắn (âm thanh + tỷ lệ) & Chia đội ngẫu nhiên
   - `pomodoro-white-noise`: Đồng hồ Pomodoro kết hợp trộn tiếng ồn trắng (mưa, quán cà phê, gõ phím)
   - `complex-split-bill`: Chia tiền nhóm phức tạp (người uống bia/không uống) & xuất link chia sẻ
   - `gpa-grade-calc`, `sleep-cycle-calc`
   - *(Đã có)* `calendar/lunar-solar-converter`, `life/bmi-tdee-calculator`
