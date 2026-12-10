import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "batch-image-compress",
  name: "Nén ảnh hàng loạt và đổi kích thước",
  shortDesc:
    "Nén nhiều ảnh JPG, PNG hoặc WebP cùng lúc, đặt chiều rộng tối đa và tải từng ảnh hoặc cả gói ZIP. Xử lý ảnh ngay trên trình duyệt.",
  category: "image",
  relatedSlugs: ["merge-pdf", "split-pdf"],
  keywords: [
    "nén ảnh hàng loạt",
    "giảm dung lượng ảnh",
    "đổi kích thước ảnh",
    "chuyển ảnh webp",
    "compress image",
    "nén ảnh online miễn phí", "giảm dung lượng ảnh jpg", "nén ảnh png không cần tải app", "resize ảnh hàng loạt", "đổi jpg sang webp online", "vextor", "nén ảnh Vextor",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Thả hoặc chọn các ảnh JPG, PNG, WebP cần xử lý.",
    "Chọn chất lượng, định dạng và chiều rộng tối đa mong muốn.",
    "Bấm Nén ảnh, rồi tải riêng từng ảnh hoặc tải tất cả dạng ZIP.",
  ],
  formulaNote: "Ảnh được giải mã vào Canvas, tùy chọn thu nhỏ theo chiều rộng tối đa rồi xuất lại theo định dạng và mức chất lượng đã chọn. JPEG/WebP dùng mức nén có mất dữ liệu; PNG thường giữ dữ liệu không mất mát nên tùy chọn chất lượng không áp dụng tương tự. Tất cả xử lý diễn ra trên trình duyệt.",
  seoSections: [
    { heading: "Nén nhiều ảnh để tải trang nhanh hơn", content: "Ảnh có dung lượng lớn làm trang web tải chậm, tốn dữ liệu di động và chiếm chỗ khi gửi qua email hoặc ứng dụng nhắn tin. Công cụ Vextor cho phép chọn nhiều ảnh JPG, PNG hoặc WebP rồi xử lý theo một cấu hình chung. Bạn có thể đặt chiều rộng tối đa, chọn định dạng đầu ra và điều chỉnh chất lượng để cân bằng giữa dung lượng với độ rõ. Khi thu nhỏ kích thước pixel, ảnh thường nhẹ hơn đáng kể, nhưng chi tiết cũng giảm nếu phóng to lại. Hãy giữ bản gốc trước khi nén, đặc biệt với ảnh sản phẩm hoặc tài liệu cần lưu trữ lâu dài. Xem trước kết quả ở kích thước sử dụng thực tế để nhận ra chữ nhỏ, đường viền hay vùng chuyển màu bị ảnh hưởng. Tính năng tải từng ảnh hoặc gói ZIP giúp tiết kiệm thao tác khi xử lý cả thư mục ảnh. Nén ảnh phù hợp cho website, bài đăng mạng xã hội và chia sẻ nhanh, nhưng không thay thế quy trình lưu trữ bản gốc chất lượng cao." },
    { heading: "Chọn định dạng và chất lượng phù hợp", content: "JPEG thường phù hợp với ảnh chụp có nhiều màu; WebP có thể giảm dung lượng tốt cho website hiện đại; PNG thường được chọn cho hình có nền trong suốt hoặc cạnh sắc nét. Khi chuyển PNG sang JPEG, vùng trong suốt có thể không còn như ban đầu. Thanh chất lượng chủ yếu ảnh hưởng tới JPEG và WebP, trong khi xuất PNG thường không dùng cùng cơ chế giảm chất lượng. Kết quả thực tế còn phụ thuộc nội dung ảnh và trình duyệt. Nếu cần hình cho website, hãy chọn chiều rộng gần với kích thước hiển thị thay vì giữ ảnh gốc quá lớn. Bộ nén ảnh Vextor hỗ trợ xử lý hàng loạt trên thiết bị, nhờ đó các tệp không cần gửi lên máy chủ. Trên máy cấu hình thấp, xử lý nhiều ảnh độ phân giải cao có thể tốn bộ nhớ; chia thành từng đợt nhỏ nếu trình duyệt phản hồi chậm." },
    { heading: "Tải ảnh và kiểm tra đầu ra", content: "Sau khi xử lý, so sánh dung lượng trước và sau để biết mức tiết kiệm, đồng thời mở một vài ảnh đại diện từ mỗi nhóm để kiểm tra màu sắc, tỷ lệ và phần nền. Tên tệp đầu ra được dùng để phân biệt phiên bản đã nén; hãy tránh ghi đè lên bản gốc nếu còn cần chỉnh sửa. Gói ZIP tiện cho tải nhiều tệp cùng lúc, còn tải riêng phù hợp khi chỉ cần một số ảnh. Công cụ xử lý hoàn toàn trong trình duyệt bằng Canvas, không tải ảnh lên dịch vụ bên ngoài. Điều đó hữu ích khi ảnh có nội dung cá nhân, nhưng bạn vẫn cần cân nhắc quyền chia sẻ trước khi đăng công khai. Vextor cung cấp thao tác nhanh mà không yêu cầu cài phần mềm; kết quả phụ thuộc khả năng giải mã và xuất ảnh của trình duyệt đang dùng." },
  ],
  faq: [
    {
      q: "Ảnh của tôi có được tải lên máy chủ không?",
      a: "Không. Ảnh được xử lý hoàn toàn trong trình duyệt bằng Canvas API.",
    },
    {
      q: "Chất lượng có ảnh hưởng đến mọi định dạng không?",
      a: "Mức chất lượng áp dụng cho JPEG và WebP. PNG là định dạng không mất dữ liệu nên trình duyệt không dùng mức chất lượng khi xuất PNG.",
    },
  ],
};
