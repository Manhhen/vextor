import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "vietqr-batch-generator",
  name: "Tạo mã VietQR hàng loạt từ Excel hoặc CSV",
  shortDesc:
    "Tạo nhiều mã QR chuyển khoản từ Excel, CSV hoặc danh sách nhập tay. Tải ảnh dưới dạng ZIP hoặc in phiếu thu cho từng khoản thanh toán.",
  category: "office",
  relatedSlugs: ["qr-code-generator", "number-to-words-vn"],
  keywords: [
    "tạo vietqr hàng loạt",
    "tạo mã qr chuyển khoản từ excel",
    "vietqr danh sách",
    "qr thu tiền",
    "in phiếu thu qr",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn ngân hàng nhận tiền, nhập số tài khoản và tên chủ tài khoản.",
    "Dán danh sách theo dạng Tên hoặc mã đơn | Số tiền | Nội dung, hoặc tải Excel/CSV.",
    "Kiểm tra các thẻ QR rồi tải ảnh PNG thành ZIP hoặc chọn In phiếu thu QR.",
  ],
  formulaNote:
    "Mỗi mã QR dùng mẫu ảnh VietQR compact2 với mã ngân hàng, số tài khoản, số tiền, nội dung chuyển khoản và tên người nhận. Số tiền được làm tròn về đồng nguyên; nội dung và tên được mã hóa an toàn trong URL.",
  seoSections: [
    {
      heading: "Tạo mã VietQR hàng loạt từ Excel và danh sách",
      content:
        "Khi cần thu nhiều khoản cùng lúc, việc tạo từng mã QR riêng lẻ rất dễ nhầm tên, số tiền hoặc nội dung chuyển khoản. Công cụ tạo QR chuyển khoản VietQR hàng loạt giúp bạn chuẩn bị các mã thanh toán theo một danh sách thống nhất. Chỉ cần chọn ngân hàng nhận chung, nhập số tài khoản và tên chủ tài khoản; sau đó dán các dòng dữ liệu theo cấu trúc tên người hoặc mã đơn, số tiền, nội dung chuyển khoản. Bạn cũng có thể nhập dữ liệu từ tệp Excel hoặc CSV để xử lý danh sách đã có sẵn. Mỗi dòng hợp lệ được hiển thị thành một thẻ riêng, kèm thông tin để đối chiếu trước khi gửi cho khách hàng, phụ huynh, học viên hoặc người tham gia sự kiện. Nút dữ liệu mẫu giúp bạn xem nhanh cách viết đúng mà không cần chuẩn bị tệp trước.",
    },
    {
      heading: "Tải ảnh QR ZIP và in phiếu thu",
      content:
        "Sau khi kiểm tra danh sách, bạn có thể tải toàn bộ ảnh QR PNG trong một tệp ZIP để lưu trữ hoặc gửi qua các kênh hỗ trợ. Ảnh được lấy từ dịch vụ VietQR theo thông tin ngân hàng, tài khoản, số tiền, nội dung và tên người nhận đã nhập. Nếu một ảnh không tải được do kết nối mạng hoặc hạn chế truy cập từ trình duyệt, gói ZIP vẫn lưu đường dẫn QR tương ứng để bạn mở và tải thủ công. Chế độ in được tối ưu để sắp xếp nhiều phiếu trên trang giấy, mỗi phiếu có mã QR lớn, tên hoặc mã đơn, số tiền và nội dung chuyển khoản rõ ràng. Nhờ vậy, cửa hàng, lớp học, nhóm tổ chức sự kiện hoặc bộ phận kế toán có thể phát phiếu thu nhanh mà không phải thiết kế từng mã riêng. Hãy rà soát thông tin tài khoản và số tiền trước khi in hoặc chia sẻ.",
    },
    {
      heading: "Xử lý dữ liệu ngay trên trình duyệt",
      content:
        "Việc đọc bảng tính và tạo danh sách mã QR diễn ra ngay trong trình duyệt trên thiết bị của bạn. Công cụ hỗ trợ tệp Excel phổ biến và CSV; các cột có thể được đọc theo thứ tự tên hoặc mã đơn, số tiền, nội dung. Với dữ liệu dán trực tiếp, dấu gạch đứng phân tách ba trường giúp việc kiểm tra trở nên trực quan. Hàng tiêu đề trong bảng tính có thể được bỏ qua nếu không chứa số tiền hợp lệ. Những dòng thiếu tên hoặc có số tiền không hợp lệ sẽ không tạo thành thẻ, giúp giảm lỗi khi thao tác với danh sách dài. VietQR là hình ảnh hỗ trợ khởi tạo giao dịch; người chuyển khoản vẫn cần kiểm tra thông tin trên ứng dụng ngân hàng trước khi xác nhận. Công cụ không tự thực hiện thanh toán, không xác nhận giao dịch thành công và không thay thế việc đối soát sao kê. Đây là tiện ích thực hành cho quy trình thu tiền, còn đối chiếu cuối cùng vẫn dựa trên thông báo và lịch sử giao dịch của ngân hàng.",
    },
  ],
  faq: [
    {
      q: "Tệp Excel cần có những cột nào?",
      a: "Mỗi dòng nên có ba cột theo thứ tự: tên người hoặc mã đơn, số tiền, nội dung chuyển khoản. Tệp CSV cũng được hỗ trợ.",
    },
    {
      q: "Nếu một ảnh trong ZIP không tải được thì sao?",
      a: "Tệp ZIP sẽ kèm liên kết VietQR của ảnh đó để bạn mở trên trình duyệt và tải riêng.",
    },
    {
      q: "Dùng QR này có xác nhận đã nhận tiền không?",
      a: "Không. QR chỉ điền sẵn thông tin chuyển khoản; hãy kiểm tra ứng dụng ngân hàng và đối soát giao dịch để xác nhận tiền đã đến.",
    },
  ],
};
