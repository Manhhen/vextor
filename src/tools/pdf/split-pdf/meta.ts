import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "split-pdf",
  name: "Tách file PDF và trích xuất trang",
  shortDesc:
    "Chọn các trang cần trích xuất từ PDF hoặc tách từng trang thành file riêng. Tải PDF hoặc gói ZIP trực tiếp từ trình duyệt.",
  category: "pdf",
  relatedSlugs: ["vn-payment-request-doc", "signature-pad-generator"],
  keywords: [
    "tách pdf",
    "trích xuất trang pdf",
    "chia file pdf",
    "pdf sang nhiều file",
    "tách trang pdf thành zip",
    "tách file pdf online miễn phí", "cắt pdf theo trang", "trích xuất trang pdf online", "chia pdf thành từng trang", "lấy một số trang từ pdf", "vextor", "tách PDF Vextor",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn hoặc kéo thả file PDF vào khu vực tải lên.",
    "Chọn trích xuất khoảng trang hoặc tách từng trang riêng lẻ.",
    "Tải PDF mới hoặc file ZIP về thiết bị của bạn.",
  ],
  formulaNote: "Công cụ đọc danh sách trang của PDF, tạo tài liệu mới từ khoảng trang hoặc từng trang được chọn rồi đóng gói kết quả tải xuống. Thứ tự trang đầu ra theo lựa chọn tăng dần; chế độ tách từng trang có thể gom nhiều tệp vào ZIP. Xử lý thực hiện cục bộ trên trình duyệt.",
  seoSections: [
    { heading: "Tách PDF theo khoảng trang cần thiết", content: "Một tài liệu PDF dài có thể chứa nhiều phần nhưng bạn chỉ cần gửi một chương, vài trang biểu mẫu hoặc một biên bản cụ thể. Công cụ tách PDF Vextor giúp trích xuất khoảng trang thành tệp mới mà không cần cài phần mềm. Chọn tài liệu, nhập trang đơn hoặc khoảng liên tiếp theo hướng dẫn, rồi tạo và tải PDF kết quả. Trước khi xử lý, hãy mở tệp gốc để xác nhận số trang bạn muốn giữ, bởi trang hiển thị trong trình xem có thể bắt đầu từ 1 ngay cả khi tài liệu có số trang in khác. Tính năng hữu ích để chia tài liệu học tập, gửi riêng phụ lục hoặc giảm số trang cần chia sẻ. Bản PDF đầu ra không thay thế tài liệu gốc; hãy giữ bản ban đầu nếu sau này cần đối chiếu. Sau khi tải, mở kết quả để chắc chắn trang đúng, không bị xoay sai và nội dung quan trọng không bị thiếu." },
    { heading: "Tách mỗi trang thành tệp riêng", content: "Nếu cần lưu từng hóa đơn, phiếu hoặc biểu mẫu riêng, chế độ tách mỗi trang sẽ tạo nhiều tệp nhỏ và gom vào ZIP để tải một lần. Với PDF nhiều trang, kiểm tra dung lượng thiết bị và số lượng đầu ra trước khi bắt đầu; giải nén ZIP sau đó để xem tên tệp và thứ tự. Khi chỉ muốn lấy một vài trang, nhập các khoảng cụ thể thường gọn hơn việc tách toàn bộ tài liệu. Công cụ Vextor không tự đọc nội dung để phân loại hóa đơn hay đổi tên theo thông tin bên trong, vì thao tác chủ yếu dựa trên vị trí trang. Hãy đảm bảo bạn có quyền chia sẻ các trang trích xuất, nhất là tài liệu có thông tin cá nhân hoặc bí mật kinh doanh. Nếu PDF có mật khẩu, quyền hạn chế hoặc cấu trúc lỗi, quá trình có thể không thành công; thử với bản bạn được phép truy cập." },
    { heading: "Bảo mật tệp và kiểm tra bản đầu ra", content: "Tệp được xử lý trong trình duyệt trên thiết bị, không tải lên máy chủ Vextor. Điều này giúp thao tác thuận tiện với hồ sơ riêng tư, nhưng bạn vẫn nên dùng thiết bị đáng tin cậy và kiểm soát nơi lưu tệp tải xuống. Việc tách trang không xóa thông tin nhạy cảm khỏi các trang được giữ lại, cũng không làm mờ dữ liệu hoặc bảo vệ bằng mật khẩu. Nếu cần chia sẻ an toàn, hãy rà soát nội dung và áp dụng biện pháp bảo vệ phù hợp trước khi gửi. Một số tài liệu có chữ ký số hoặc biểu mẫu tương tác có thể bị ảnh hưởng khi tạo lại; kiểm tra tính toàn vẹn với phần mềm đọc PDF trước khi dùng chính thức. Công cụ chia PDF trực tuyến Vextor hỗ trợ chuẩn bị nhanh bản sao gọn hơn, nhưng không xác nhận tính pháp lý hay xác thực của tài liệu." },
  ],
  faq: [
    {
      q: "File PDF có được tải lên máy chủ không?",
      a: "Không. Việc đọc, tách trang và tạo file đều diễn ra ngay trên trình duyệt của bạn.",
    },
    {
      q: "Có thể nhập những khoảng trang nào?",
      a: "Bạn có thể nhập trang đơn hoặc nhiều khoảng, ví dụ 1-3, 5, 8-10. Các trang được ghép theo thứ tự tăng dần.",
    },
  ],
};
