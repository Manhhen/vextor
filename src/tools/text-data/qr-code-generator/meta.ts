import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "qr-code-generator",
  name: "Tạo mã QR cho link, Wi-Fi và chuyển khoản",
  shortDesc:
    "Tạo mã QR cho đường dẫn, văn bản hoặc Wi-Fi. Dùng VietQR để tạo mã chuyển khoản ngân hàng, tùy chỉnh và tải ảnh về.",
  category: "text-data",
  relatedSlugs: ["vietqr-batch-generator", "vn-excel-cleaner"],
  keywords: [
    "tạo mã qr",
    "qr code",
    "vietqr",
    "qr chuyển khoản",
    "qr wifi",
    "tạo qr từ link",
    "tạo mã qr miễn phí", "tạo qr chuyển khoản ngân hàng", "tạo mã qr wifi miễn phí", "tạo qr code online", "tạo mã qr thanh toán", "vextor", "tạo QR Vextor",
  ],
  badge: "Phổ biến",
  clientOnly: true,
  howTo: [
    "Chọn Link / Văn bản, Wi-Fi hoặc VietQR Ngân hàng.",
    "Nhập nội dung hoặc thông tin cần mã hóa; chỉnh màu và kích thước nếu muốn.",
    "Tải mã QR về máy dưới dạng PNG hoặc SVG.",
  ],
  formulaNote: "Mã QR là ma trận điểm ảnh mã hóa dữ liệu văn bản hoặc đường dẫn theo chuẩn QR, có vùng định vị để máy quét nhận biết hướng. VietQR tạo nội dung thanh toán theo thông tin ngân hàng và giao dịch đã nhập; cần kiểm tra đúng tài khoản trước khi chia sẻ. QR văn bản được tạo trên trình duyệt; VietQR có thể tải ảnh từ dịch vụ ngoài.",
  seoSections: [
    { heading: "Tạo mã QR cho liên kết, văn bản và Wi-Fi", content: "Mã QR giúp người khác mở nhanh một liên kết, đọc nội dung ngắn hoặc kết nối Wi-Fi bằng cách quét bằng camera điện thoại. Công cụ Vextor cho phép chọn loại dữ liệu cần mã hóa, nhập nội dung rồi tạo ảnh QR để tải về. Với Wi-Fi, bạn có thể nhập tên mạng và mật khẩu để khách quét thay vì gõ thủ công; chỉ chia sẻ ảnh với người được phép truy cập mạng. Với liên kết, hãy kiểm tra địa chỉ trước khi tạo và quét thử mã bằng một thiết bị khác để chắc rằng trang đích chính xác. Bạn có thể tùy chỉnh màu sắc và kích thước để phù hợp với tài liệu hoặc bảng hướng dẫn, nhưng cần giữ độ tương phản đủ cao để camera đọc được. Không nên đặt logo lớn hoặc trang trí lấn vùng mã nếu công cụ không kiểm tra khả năng quét. QR code Vextor phù hợp cho quán ăn, cửa hàng, sự kiện, tài liệu hướng dẫn và chia sẻ nhanh thông tin." },
    { heading: "Tạo QR chuyển khoản VietQR", content: "VietQR giúp mã hóa thông tin chuyển khoản như ngân hàng, số tài khoản, tên người nhận và số tiền hoặc nội dung thanh toán. Người chuyển có thể quét mã trong ứng dụng ngân hàng tương thích để điền trước thông tin, nhưng vẫn phải xác nhận người nhận và số tiền trên màn hình ngân hàng trước khi gửi. Hãy nhập chính xác ngân hàng và số tài khoản; chỉ một ký tự sai có thể dẫn tới giao dịch nhầm. Nếu đặt sẵn số tiền hoặc nội dung, cân nhắc tạo mã riêng cho từng đơn để tránh dùng nhầm thông tin. Hình VietQR có thể được lấy từ dịch vụ tạo mã tương ứng, vì vậy loại QR này có thể cần kết nối mạng; không nên xem như dữ liệu hoàn toàn ngoại tuyến. Vextor hỗ trợ chuẩn bị mã thuận tiện, còn ngân hàng mới là nơi xác nhận trạng thái giao dịch và tài khoản nhận tiền. Luôn thử mã bằng ứng dụng đáng tin cậy trước khi in số lượng lớn." },
    { heading: "Chọn định dạng ảnh và kiểm tra trước khi in", content: "PNG phù hợp để dùng nhanh trên website, tin nhắn hoặc tài liệu văn phòng; SVG có thể giữ nét sắc khi phóng to trong các phần mềm hỗ trợ đồ họa. Chọn kích thước xuất đủ lớn cho khoảng cách quét dự kiến, đặc biệt khi in bảng treo tường hoặc poster. Mã đặt trên nền có họa tiết, bị mờ, cắt mất viền trắng hoặc in quá nhỏ sẽ khó quét. Hãy kiểm tra cả điện thoại Android và iPhone nếu mã dùng cho nhiều khách hàng. QR văn bản và Wi-Fi được tạo trực tiếp trong trình duyệt; dữ liệu VietQR có thể được gửi tới dịch vụ bên ngoài để tạo ảnh, nên chỉ nhập thông tin cần thiết và đọc lưu ý trên trang. Công cụ tạo QR Vextor giúp tạo tài nguyên nhanh nhưng không xử lý thanh toán thay ngân hàng." },
  ],
  faq: [
    {
      q: "Thông tin có được gửi lên máy chủ không?",
      a: "Mã QR văn bản và Wi-Fi được tạo ngay trên trình duyệt. Ảnh VietQR được tải từ dịch vụ VietQR theo thông tin bạn nhập.",
    },
    {
      q: "Tôi có thể tải mã QR ở định dạng nào?",
      a: "Link / Văn bản và Wi-Fi hỗ trợ tải PNG hoặc SVG. VietQR hỗ trợ tải ảnh PNG từ dịch vụ VietQR.",
    },
    { q: "Quét mã VietQR có tự động chuyển tiền không?", a: "Không. Mã chỉ điền thông tin vào ứng dụng ngân hàng. Người dùng cần tự kiểm tra tên người nhận, số tài khoản và số tiền trước khi xác nhận." },
  ],
};
