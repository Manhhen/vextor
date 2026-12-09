import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "batch-image-watermark",
  name: "Chèn Khung & Watermark ảnh sản phẩm hàng loạt",
  shortDesc:
    "Thêm watermark chữ và viền khung cho nhiều ảnh sản phẩm cùng lúc, xem trước và tải ảnh riêng hoặc gom thành ZIP ngay trên trình duyệt.",
  category: "image",
  keywords: [
    "chèn watermark ảnh hàng loạt",
    "đóng dấu ảnh sản phẩm",
    "thêm khung ảnh sản phẩm",
    "watermark ảnh online",
    "đóng dấu ảnh bán hàng",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Tải lên nhiều ảnh hoặc bấm Tạo ảnh mẫu để xem thử ngay.",
    "Nhập nội dung watermark, chọn màu, độ mờ, vị trí và viền khung theo ý bạn.",
    "Xem trước kết quả, tải từng ảnh hoặc xử lý tất cả rồi tải thành một tệp ZIP.",
  ],
  formulaNote:
    "Cỡ chữ được tính theo phần trăm chiều rộng ảnh gốc. Viền khung làm tăng kích thước canvas theo phần đệm đã chọn; watermark được vẽ sau ảnh và viền.",
  seoSections: [
    {
      heading: "Đóng dấu ảnh sản phẩm đồng nhất",
      content:
        "Khi đăng sản phẩm lên sàn thương mại điện tử, mạng xã hội hay website riêng, bộ ảnh nhất quán giúp cửa hàng dễ nhận diện và hạn chế việc hình ảnh bị sử dụng lại ngoài ý muốn. Công cụ Chèn Khung & Watermark ảnh sản phẩm hàng loạt cho phép bạn thêm tên shop, tài khoản mạng xã hội, số điện thoại hoặc dòng bản quyền lên nhiều ảnh trong cùng một lượt. Bạn chọn màu chữ, kích thước tương đối theo chiều rộng ảnh, độ trong suốt, góc xoay và cách đặt dấu. Vị trí góc dưới phải phù hợp với ảnh cần giữ phần trung tâm thông thoáng; vị trí giữa tạo dấu dễ thấy; còn chế độ lặp chéo phủ nhiều điểm trên ảnh để tăng mức độ nhận diện. Tùy chọn viền trắng hoặc màu tùy chỉnh giúp ảnh sản phẩm có khoảng đệm gọn gàng khi đăng lên các nền tảng có nền sáng. Hãy chọn màu và độ mờ đủ tương phản để watermark vẫn đọc được nhưng không che mất chi tiết quan trọng của món hàng.",
    },
    {
      heading: "Xử lý ảnh ngay trên trình duyệt",
      content:
        "Ảnh được mở và vẽ bằng HTML5 Canvas trực tiếp trên thiết bị của bạn. Sau khi thiết lập, bạn có thể xem trước ảnh đầu tiên, tải riêng một ảnh để kiểm tra hoặc tạo toàn bộ kết quả rồi tải về dưới dạng tệp ZIP. Nút tạo ảnh mẫu giúp thử các vị trí và kiểu chữ mà chưa cần chuẩn bị ảnh sản phẩm. Cỡ watermark tự điều chỉnh theo chiều rộng từng ảnh, nhờ vậy một thiết lập có thể dùng cho các ảnh có kích thước khác nhau. Công cụ hỗ trợ các định dạng ảnh phổ biến mà trình duyệt có thể đọc; ảnh xuất được lưu ở định dạng PNG để giữ chất lượng tốt và hỗ trợ màu khung. Việc xử lý cục bộ cũng thuận tiện khi bạn làm việc với ảnh chưa muốn tải lên dịch vụ bên ngoài. Với bộ ảnh lớn, thời gian tạo kết quả phụ thuộc vào độ phân giải và khả năng xử lý của thiết bị. Bạn nên kiểm tra ảnh xem trước, thử độ mờ và vị trí trước khi tải toàn bộ để bảo đảm watermark không che sản phẩm hoặc thông tin trên nhãn.",
    },
  ],
  faq: [
    {
      q: "Ảnh của tôi có được tải lên máy chủ không?",
      a: "Không. Ảnh được xử lý bằng Canvas ngay trong trình duyệt trên thiết bị của bạn.",
    },
    {
      q: "Tôi có thể dùng nhiều kiểu ảnh và tải từng ảnh riêng không?",
      a: "Có. Bạn có thể chọn nhiều ảnh cùng lúc, tải riêng từng ảnh hoặc đóng gói toàn bộ kết quả thành ZIP.",
    },
    {
      q: "Watermark có tự đổi kích thước theo ảnh không?",
      a: "Có. Cỡ chữ được tính theo phần trăm chiều rộng của từng ảnh để giữ tỷ lệ tương tự.",
    },
  ],
};
