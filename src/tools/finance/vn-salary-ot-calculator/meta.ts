import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "vn-salary-ot-calculator",
  name: "Tính lương Gross Net, OT và trợ cấp",
  shortDesc:
    "Ước tính lương thực nhận từ lương gross, bảo hiểm và thuế TNCN. Có bảng tính tiền OT, thai sản và trợ cấp thất nghiệp.",
  category: "finance",
  relatedSlugs: ["number-to-words-vn"],
  keywords: ["tính lương gross net", "công cụ tính thuế tncn", "tính tiền tăng ca OT", "trợ cấp thai sản", "bảo hiểm thất nghiệp"],
  badge: "Phổ biến",
  clientOnly: true,
  howTo: [
    "Chọn tab Gross ↔ Net, OT hoặc Thai sản & BHTN.",
    "Nhập mức lương, số người phụ thuộc và thông tin liên quan; dùng Dữ liệu mẫu để thử nhanh.",
    "Xem bảng phân tích kết quả và điều chỉnh giả định để so sánh các phương án.",
  ],
  formulaNote: "Ước tính Gross–Net dùng phần người lao động đóng BHXH 8%, BHYT 1,5%, BHTN 1%, giảm trừ bản thân 11 triệu đồng/tháng, người phụ thuộc 4,4 triệu đồng/tháng và biểu thuế lũy tiến 7 bậc theo yêu cầu công cụ. OT áp dụng hệ số 150%/200%/300%; phần chênh cao hơn tiền lương giờ ngày thường được ước tính miễn thuế. Thai sản minh họa 6 tháng bình quân tiền lương đóng BHXH cộng 2 tháng lương cơ sở. Các giả định có thể khác quy định tại thời điểm chi trả; hãy đối chiếu cơ quan BHXH/thuế hoặc chuyên gia trước khi quyết toán.",
  seoSections: [
    { heading: "Cách tính lương Gross sang Net", content: "Lương Gross là mức lương trước khi trừ các khoản bảo hiểm và thuế thu nhập cá nhân; lương Net là số tiền người lao động thực nhận sau các khoản khấu trừ. Công cụ ước tính phần người lao động đóng BHXH 8%, BHYT 1,5% và BHTN 1% trên mức lương làm căn cứ đóng do bạn chọn. Mức đóng thực tế có thể chịu giới hạn, phụ thuộc loại hợp đồng, đối tượng tham gia, tiền lương đóng bảo hiểm và quy định đang có hiệu lực. Sau khi trừ bảo hiểm bắt buộc, giảm trừ gia cảnh 11 triệu đồng cho bản thân và 4,4 triệu đồng cho mỗi người phụ thuộc, phần còn lại là thu nhập tính thuế nếu lớn hơn 0. Thuế được tính theo từng phần của bảy bậc lũy tiến, thay vì áp một tỷ lệ duy nhất lên toàn bộ thu nhập. Khi chọn Net sang Gross, bộ tính tìm mức Gross sao cho Net ước tính khớp số tiền mong muốn. Phần đóng của doanh nghiệp được trình bày riêng để giúp hình dung tổng chi phí lao động, không bị trừ vào Net của nhân viên. Kết quả không thay thế bảng lương chính thức hay quyết toán thuế cuối năm." },
    { heading: "Tính tiền làm thêm giờ và phần miễn thuế", content: "Tiền làm thêm được ước tính từ lương tháng chia cho số ngày công chuẩn rồi chia tiếp cho 8 giờ mỗi ngày. Giờ làm ngày thường nhân 150%, ngày nghỉ hằng tuần nhân 200%, còn ngày lễ hoặc Tết nhân 300%. Ca đêm có thể được cộng thêm ít nhất 30% theo giả định đơn giản của công cụ; thực tế tiền lương làm đêm, làm thêm vào ban đêm và ngày nghỉ cần xác định đúng căn cứ lương, lịch làm việc và quy định lao động. Theo cách tính thuế tiền lương thông dụng, khoản trả cao hơn tiền lương của ngày làm việc bình thường cho phần giờ làm thêm có thể được miễn thuế TNCN. Vì vậy kết quả tách tổng tiền OT và phần chênh lệch ước tính được miễn thuế để tham khảo, không tự động xác định khoản miễn thuế trên phiếu lương. Người lao động nên kiểm tra bảng chấm công, mức lương giờ thực tế và cách doanh nghiệp phân tách phần trả thêm." },
    { heading: "Ước tính thai sản và bảo hiểm thất nghiệp", content: "Trợ cấp thai sản trong trường hợp sinh con được minh họa bằng sáu tháng mức bình quân tiền lương đóng BHXH trước khi nghỉ và khoản trợ cấp một lần tương đương hai tháng lương cơ sở cho mỗi con. Quyền hưởng và mức hưởng thật còn tùy điều kiện đóng bảo hiểm, thời điểm nghỉ, số con, hồ sơ và nhóm đối tượng. Trợ cấp thất nghiệp được ước tính ở mức 60% bình quân tiền lương đóng BHTN của sáu tháng liền kề trước khi thất nghiệp, có áp dụng trần theo vùng lương tối thiểu tháng. Số tháng hưởng được minh họa theo thời gian đóng: đủ 12 đến 36 tháng hưởng 3 tháng, sau đó mỗi 12 tháng đóng thêm được thêm 1 tháng, tối đa 12 tháng. Cơ quan dịch vụ việc làm xác định quyền hưởng sau khi tiếp nhận hồ sơ và kiểm tra các điều kiện như thời hạn nộp hồ sơ, tình trạng việc làm và thời gian bảo lưu. Các mức vùng, lương cơ sở và chính sách có thể thay đổi; hãy cập nhật số liệu phù hợp kỳ tính của bạn." },
  ],
  faq: [
    { q: "Kết quả Gross và Net có chính xác như bảng lương không?", a: "Đây là ước tính theo các tỷ lệ và mức giảm trừ hiển thị. Mức lương đóng bảo hiểm, giới hạn đóng, khoản miễn thuế và tình trạng cá nhân có thể làm kết quả thực tế khác đi." },
    { q: "Phần OT miễn thuế được tính thế nào?", a: "Công cụ ước tính phần tiền OT cao hơn tiền lương giờ ngày thường là phần có thể được miễn thuế. Cách áp dụng thực tế cần căn cứ cách tính và chứng từ trả lương của doanh nghiệp." },
    { q: "Trợ cấp thai sản và thất nghiệp là số tiền được duyệt chắc chắn?", a: "Không. Đây là mô phỏng tham khảo; cơ quan bảo hiểm và dịch vụ việc làm xét điều kiện, hồ sơ và mức đóng thực tế." },
  ],
};

