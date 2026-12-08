# Danh sách ý tưởng công cụ mở rộng (58+ Micro-Tools)

Danh sách này được tổng hợp theo nhu cầu tìm kiếm phổ biến tại Việt Nam và các trang tiện ích lớn (`10015.io`, `OmniTools`, `TinyWow`, `Smallpdf/iLovePDF`, `VuiZ.Net`, `AmLichVietnam`), ưu tiên **xử lý 100% trên trình duyệt**.

> File dữ liệu chuẩn cho automation nằm ở `backlog.json` (**42 công cụ sẵn sàng chạy thẳng qua `.\scripts\orca-batch.ps1`**).

## Đã có sẵn (4 công cụ mẫu)
1. `finance/currency-converter` — Quy đổi ngoại tệ (VND, USD, EUR, JPY, KRW...)
2. `calendar/lunar-solar-converter` — Đổi ngày Âm Dương & Can Chi (UTC+7)
3. `text-data/remove-vn-accents` — Bỏ dấu tiếng Việt, tạo Slug, đổi kiểu chữ
4. `seller/tiktok-roas` — Tính ROAS hòa vốn & Lãi đơn TikTok Shop

---

## Nhóm 1: Tài chính & Tiền tệ (`finance`)
- `loan-emi-calculator` — Tính trả góp & lịch trả nợ vay ngân hàng (dư nợ giảm dần / đều)
- `compound-interest` — Tính lãi suất kép tiết kiệm & đầu tư theo tháng/năm
- `vn-pit-tax` — Tính thuế Thu nhập cá nhân (TNCN) & lương Gross ↔ Net Việt Nam
- `discount-vat-calc` — Tính nhanh giá sau giảm giá (%) và tách/cộng thuế VAT 8% / 10%
- `saving-goal-calc` — Tính số tiền cần tiết kiệm mỗi tháng để đạt mục tiêu tài chính
- `gold-profit-calc` — Tính lãi/lỗ mua bán vàng & chênh lệch giá mua-bán

## Nhóm 2: Lịch & Thời gian (`calendar`)
- `days-between-dates` — Đếm số ngày giữa 2 mốc thời gian & cộng/trừ ngày làm việc
- `age-zodiac-calc` — Tính tuổi chính xác, cung hoàng đạo & con giáp theo ngày sinh
- `countdown-timer` — Đồng hồ đếm ngược sự kiện / thi cử / Tết (hỗ trợ toàn màn hình + âm báo)
- `pomodoro-focus` — Đồng hồ tập trung Pomodoro + âm thanh thông báo nhẹ
- `world-time-converter` — Quy đổi múi giờ quốc tế (Việt Nam, Nhật, Hàn, Mỹ, Châu Âu)
- `lunar-anniversary-finder` — Tìm ngày giỗ/lễ Âm lịch rơi vào ngày Dương nào trong các năm tới

## Nhóm 3: Ảnh & Đồ họa (`image`)
- `batch-image-compress` — Nén & đổi kích thước ảnh hàng loạt (tải từng ảnh hoặc file ZIP bằng `jszip`)
- `image-to-webp` — Chuyển đổi ảnh JPG/PNG sang WebP hàng loạt siêu nhẹ + tải ZIP
- `square-crop-avatar` — Cắt ảnh vuông / bo tròn avatar / thêm viền trắng đăng mạng xã hội
- `signature-pad-generator` — Tạo chữ ký điện tử online (vẽ tay hoặc theo tên) tải PNG nền trong suốt
- `batch-image-watermark` — Đóng dấu chữ/logo bản quyền hàng loạt cho ảnh sản phẩm + tải ZIP
- `color-picker-palette` — Lấy mã màu từ ảnh (HEX, RGB, HSL) & phối bảng màu hài hòa
- `svg-png-base64` — Chuyển SVG sang PNG đa kích thước & đổi ảnh ↔ Base64
- `code-snippet-image` — Chụp ảnh đoạn code đẹp có nền gradient (giống Carbon / 10015.io)

## Nhóm 4: PDF & Tài liệu (`pdf`) — dùng sẵn `pdf-lib`
- `merge-pdf` — Ghép nhiều file PDF thành 1 file (kéo/sắp xếp thứ tự)
- `split-pdf` — Tách trang PDF hoặc trích xuất khoảng trang tùy chọn
- `rotate-delete-pdf` — Xoay ngang/dọc và xóa trang thừa trong PDF
- `images-to-pdf` — Gộp nhiều ảnh JPG/PNG thành 1 tài liệu PDF chuẩn A4
- `pdf-metadata-cleaner` — Xem và xóa metadata ẩn (tác giả, phần mềm tạo) trong file PDF

## Nhóm 5: Văn bản & Dữ liệu (`text-data`)
- `number-to-words-vn` — Đọc số tiền thành chữ tiếng Việt & tiếng Anh (viết hóa đơn, hợp đồng)
- `qr-code-generator` — Tạo mã QR (Link, Wi-Fi, VietQR chuyển khoản ngân hàng) bằng `qrcode`
- `csv-json-converter` — Chuyển đổi CSV ↔ JSON & xem trước dạng bảng
- `remove-duplicate-lines` — Lọc bỏ dòng trùng lặp, sắp xếp A-Z và so sánh 2 danh sách
- `word-counter-readability` — Đếm từ, ký tự, thời gian đọc & mật độ từ khóa SEO
- `diff-text-checker` — So sánh khác biệt giữa 2 đoạn văn bản (tô màu dòng thêm/xóa)
- `html-markdown-converter` — Chuyển đổi qua lại giữa Markdown ↔ HTML & xem trước trực tiếp
- `random-picker-wheel` — Vòng quay may mắn / Chia nhóm ngẫu nhiên từ danh sách tên

## Nhóm 6: Bán hàng & Marketing (`seller`)
- `shopee-profit-calc` — Tính phí sàn & lợi nhuận ròng đơn hàng Shopee (Mall / Thường / Freeship Xtra)
- `utm-builder` — Tạo link gắn thẻ UTM chuẩn Google Analytics
- `ads-cpm-cpc-calc` — Tính nhanh CPM, CPC, CTR, CPA cho chạy quảng cáo Facebook/TikTok
- `seo-og-preview` — Xem trước giao diện bài viết trên Google Search & Facebook/Zalo (Meta/OG Preview)
- `pricing-markup-margin` — Tính giá bán theo % lợi nhuận (Markup vs Margin)

## Nhóm 7: Lập trình & Bảo mật (`dev`)
- `json-formatter` — Định dạng, thu gọn (minify) và kiểm tra lỗi cú pháp JSON
- `password-generator` — Tạo mật khẩu mạnh ngẫu nhiên & kiểm tra độ an toàn mật khẩu
- `base64-url-codec` — Mã hóa / giải mã Base64, URL Encode/Decode & UTF-8
- `jwt-decoder` — Giải mã nhanh JSON Web Token (Header & Payload) ngay trên trình duyệt
- `regex-tester` — Kiểm tra biểu thức chính quy (Regex) trực quan với highlight kết quả
- `uuid-hash-generator` — Tạo hàng loạt UUID v4 và băm chuỗi SHA-256 / SHA-512
- `css-gradient-glass-generator` — Tạo CSS Gradient, Box Shadow & hiệu ứng Glassmorphism (copy CSS 1 click)
- `color-contrast-checker` — Kiểm tra độ tương phản màu chữ/nền theo chuẩn WCAG AA/AAA

## Nhóm 8: Đời sống & Sức khỏe (`life`)
- `bmi-tdee-calculator` — Tính chỉ số BMI, BMR và lượng calo TDEE giữ cân/giảm cân
- `gpa-grade-calc` — Tính điểm trung bình học kỳ & tích lũy GPA (hệ 4 & hệ 10) cho sinh viên
- `sleep-cycle-calc` — Tính chu kỳ giấc ngủ (nên ngủ / thức dậy lúc mấy giờ để tỉnh táo)
- `unit-converter` — Quy đổi đơn vị đo lường (chiều dài, cân nặng, diện tích, nhiệt độ, dung tích)
- `split-bill-group` — Chia tiền ăn uống/du lịch cho nhóm (tối ưu số lần chuyển khoản)
- `electricity-bill-calc` — Ước tính tiền điện sinh hoạt theo 6 bậc thang EVN
- `fuel-trip-cost` — Tính chi phí xăng xe cho chuyến đi theo quãng đường & mức tiêu hao
