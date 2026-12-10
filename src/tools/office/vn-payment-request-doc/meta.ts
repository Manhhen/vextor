import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "vn-payment-request-doc",
  name: "Tạo giấy đề nghị thanh toán và biên bản bàn giao",
  shortDesc:
    "Điền mẫu giấy đề nghị thanh toán, biên bản bàn giao hoặc hợp đồng thuê nhà. Xem trước bản A4 rồi in hoặc lưu dưới dạng PDF.",
  category: "office",
  relatedSlugs: ["number-to-words-vn", "merge-pdf", "signature-pad-generator"],
  keywords: [
    "giấy đề nghị thanh toán",
    "biên bản bàn giao tài sản",
    "mẫu hợp đồng thuê nhà",
    "tạo biểu mẫu hành chính",
    "số tiền bằng chữ",
    "in biểu mẫu A4",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn loại biểu mẫu và bấm Điền dữ liệu mẫu để xem nhanh cách trình bày.",
    "Điền thông tin các bên, lý do, hạng mục hoặc điều khoản thuê vào biểu mẫu.",
    "Kiểm tra bản xem trước khổ A4, sau đó chọn In / Lưu thành PDF.",
  ],
  formulaNote:
    "Tổng đề nghị được cộng từ số lượng nhân đơn giá của từng hạng mục. Số tiền được đọc thành chữ theo nhóm ba chữ số và làm tròn đến đồng; hãy kiểm tra lại số liệu, thông tin và điều khoản trước khi ký.",
  seoSections: [
    {
      heading: "Soạn chứng từ hành chính nhanh, dễ kiểm tra",
      content:
        "Công cụ tạo nhanh giấy đề nghị thanh toán và biên bản bàn giao giúp nhân viên văn phòng, kế toán, hành chính chuẩn bị chứng từ thường dùng mà không phải căn chỉnh lại từ đầu. Chọn mẫu phù hợp, điền thông tin người đề nghị, bộ phận, lý do chi hoặc thông tin bên giao và bên nhận. Với giấy đề nghị thanh toán, bảng kê cho phép thêm nhiều hạng mục; số lượng và đơn giá được nhân tự động, tổng tiền cập nhật tức thì và hiển thị cả bằng số lẫn bằng chữ tiếng Việt. Biên bản bàn giao có danh sách tài sản hoặc hồ sơ, số lượng và tình trạng để hai bên cùng đối chiếu. Tất cả dữ liệu được xử lý tại trình duyệt trong phiên làm việc.",
    },
    {
      heading: "Xem trước và in biểu mẫu khổ A4",
      content:
        "Mỗi mẫu có phần xem trước được dàn trang theo khổ giấy A4, gồm Quốc hiệu, Tiêu ngữ, địa điểm và ngày tháng năm, tiêu đề văn bản cùng khu vực ký xác nhận. Khi chọn In / Lưu thành PDF, hộp thoại in của trình duyệt cho phép chọn máy in hoặc đích lưu PDF. Bản in chỉ giữ lại nội dung chứng từ, ẩn bảng nhập liệu và các nút điều khiển để trang in gọn, rõ. Bạn nên rà soát tên, số tiền, số lượng, địa chỉ và thời hạn trước khi in; biểu mẫu chỉ là bản hỗ trợ soạn thảo, không tự xác nhận tính phù hợp pháp lý cho từng giao dịch.",
    },
    {
      heading: "Thêm hợp đồng thuê nhà cơ bản",
      content:
        "Ngoài chứng từ nội bộ, công cụ có mẫu hợp đồng thuê phòng hoặc nhà ở cơ bản với thông tin bên A, bên B, địa chỉ tài sản, giá thuê, tiền đặt cọc và thời hạn thuê. Các trường này được đưa vào phần nội dung hợp đồng cùng cam kết chung và chữ ký hai bên để người dùng có bản nháp dễ đọc. Hợp đồng thuê thực tế có thể cần bổ sung điều khoản về thanh toán, điện nước, sửa chữa, chấm dứt, bàn giao và quy định địa phương. Vì vậy, hãy trao đổi rõ các thỏa thuận riêng, bổ sung nội dung cần thiết và kiểm tra văn bản trước khi ký. Công cụ giúp định dạng tài liệu, không thay thế tư vấn pháp lý hoặc quy trình phê duyệt của đơn vị.",
    },
  ],
  faq: [
    {
      q: "Tôi có thể lưu tài liệu thành PDF không?",
      a: "Có. Chọn In / Lưu thành PDF rồi chọn Save as PDF hoặc Lưu thành PDF trong hộp thoại in của trình duyệt.",
    },
    {
      q: "Số tiền bằng chữ được tính như thế nào?",
      a: "Công cụ cộng số lượng nhân đơn giá của từng dòng và đọc tổng tiền thành chữ tiếng Việt, làm tròn đến đồng.",
    },
    {
      q: "Thông tin tôi nhập có được tải lên không?",
      a: "Không. Việc soạn và xem trước diễn ra trực tiếp trong trình duyệt; dữ liệu không được gửi lên máy chủ bởi công cụ này.",
    },
  ],
};
