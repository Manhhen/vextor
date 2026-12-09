import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "social-grid-splitter",
  name: "Cắt ảnh lưới đăng Facebook / Instagram",
  shortDesc:
    "Chia ảnh thành lưới 3x3, 3x2, 3x1 hoặc 2x2, xem trước thứ tự đăng và tải từng ảnh hoặc gói ZIP ngay trên trình duyệt.",
  category: "image",
  keywords: [
    "cắt ảnh instagram 3x3",
    "chia ảnh đăng instagram",
    "cắt ảnh lưới facebook",
    "tách ảnh thành nhiều phần",
    "instagram grid splitter",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Tải ảnh lên hoặc bấm Tạo ảnh mẫu thử để xem cách hoạt động.",
    "Chọn bố cục 3x3, 3x2, 3x1 hoặc 2x2 và kiểm tra số thứ tự trên ảnh xem trước.",
    "Tải từng mảnh hoặc tải toàn bộ gói ZIP để đăng theo thứ tự gợi ý.",
  ],
  formulaNote:
    "Ảnh được chia thành các ô bằng nhau theo chiều rộng và chiều cao: mỗi ô có kích thước xấp xỉ chiều rộng ảnh chia số cột và chiều cao ảnh chia số hàng. Phần pixel dư được phân bổ vào các ô cuối để giữ nguyên toàn bộ ảnh. Số trên lưới là thứ tự nên đăng: từ góc dưới bên phải lần ngược lên góc trên bên trái.",
  seoSections: [
    {
      heading: "Tạo ảnh lưới Instagram và Facebook nhanh chóng",
      content:
        "Công cụ cắt ảnh lưới giúp biến một bức ảnh lớn thành nhiều phần liền nhau để bạn đăng thành bộ ảnh trên trang cá nhân hoặc Fanpage. Bạn có thể chọn lưới 3x3 gồm chín ô vuông, lưới 3x2 gồm sáu ảnh, dải ngang 3x1 gồm ba ảnh hoặc bố cục 2x2 gồm bốn ảnh. Hình xem trước hiển thị đường chia và số thứ tự trực tiếp trên từng ô, giúp bạn hình dung bức tranh hoàn chỉnh trước khi tải. Thứ tự được đánh dấu theo cách đăng ngược từ ô cuối ở góc dưới bên phải về ô đầu ở góc trên bên trái, phù hợp khi các bài mới xuất hiện trước trên hồ sơ. Sau khi chia, từng mảnh có thể được lưu riêng hoặc gom vào một tệp ZIP tiện quản lý.",
    },
    {
      heading: "Cắt ảnh trực tiếp, giữ nguyên tệp gốc",
      content:
        "Ảnh được xử lý bằng Canvas ngay trong trình duyệt. Công cụ không cần gửi ảnh lên máy chủ, vì vậy bạn có thể chuẩn bị hình cá nhân, ảnh sản phẩm hoặc nội dung chiến dịch ngay trên thiết bị của mình. Các phần ảnh được cắt theo tỷ lệ đồng đều, đồng thời xử lý phần pixel lẻ để không bỏ sót cạnh ảnh. Bạn nên chọn ảnh rõ nét, có chủ thể nằm gọn trong vùng bố cục và kiểm tra đường lưới để tránh cắt qua chữ, khuôn mặt hoặc chi tiết quan trọng. Nếu chưa có ảnh phù hợp, nút tạo ảnh mẫu thử dựng một hình nhiều màu bằng Canvas để bạn xem ngay cách chia và thứ tự đăng.",
    },
    {
      heading: "Chọn bố cục phù hợp với nội dung",
      content:
        "Lưới 3x3 phù hợp để tạo điểm nhấn lớn trên trang cá nhân Instagram; 3x1 tạo một dải ảnh ngang đơn giản; 3x2 và 2x2 cho phép chia nội dung thành các bộ nhỏ hơn. Hãy tải các mảnh theo số thứ tự hiển thị để hình tổng thể ghép lại đúng chiều. Tệp ZIP chứa từng ảnh với tên đánh số rõ ràng, thuận tiện giải nén trên điện thoại hoặc máy tính. Tùy giao diện và cách sắp xếp bài đăng của từng nền tảng, bạn nên kiểm tra thứ tự hiển thị trên trang trước khi đăng hàng loạt. Công cụ chỉ tạo các tệp ảnh thành phần, không tự đăng nội dung lên Facebook hay Instagram.",
    },
  ],
  faq: [
    {
      q: "Vì sao thứ tự đăng bắt đầu từ ô dưới bên phải?",
      a: "Các bài mới thường xuất hiện trước trên lưới hồ sơ. Đăng từ ô cuối về ô đầu giúp ảnh lớn ghép đúng vị trí sau khi đăng đủ các mảnh.",
    },
    {
      q: "Ảnh của tôi có được tải lên máy chủ không?",
      a: "Không. Ảnh được đọc và cắt bằng Canvas ngay trên trình duyệt của bạn.",
    },
    {
      q: "Tôi có thể tải toàn bộ ảnh đã cắt cùng lúc không?",
      a: "Có. Bấm Tải toàn bộ gói ZIP để tải một tệp chứa tất cả mảnh ảnh đã đánh số.",
    },
  ],
};
