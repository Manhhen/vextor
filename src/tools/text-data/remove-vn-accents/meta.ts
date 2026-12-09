import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "remove-vn-accents",
  name: "Bỏ dấu tiếng Việt & Đổi kiểu chữ",
  shortDesc:
    "Xóa dấu tiếng Việt (kể cả chữ đ/Đ), chuyển sang URL slug SEO, IN HOA, chữ thường, viết hoa đầu từ và đếm số từ tức thì.",
  category: "text-data",
  keywords: [
    "bỏ dấu tiếng việt",
    "xóa dấu tiếng việt online",
    "tạo slug tiếng việt",
    "đổi chữ hoa chữ thường",
    "đếm số từ tiếng việt",
    "bỏ dấu văn bản online", "chuyển tiếng việt không dấu", "chuyển chữ có dấu thành không dấu", "tạo slug url", "chuyển tên thành slug", "vextor", "công cụ bỏ dấu Vextor",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Dán đoạn văn bản tiếng Việt vào ô bên trái (hoặc bấm Dùng dữ liệu mẫu).",
    "Chọn chế độ chuyển đổi: Bỏ dấu, Tạo URL Slug, IN HOA, Viết Hoa Đầu Từ...",
    "Nhấn Sao chép kết quả để dùng ngay.",
  ],
  formulaNote: "Công cụ chuẩn hóa ký tự Unicode tiếng Việt rồi ánh xạ các chữ có dấu về chữ Latin cơ bản; riêng đ/Đ được chuyển thành d/D. Chế độ slug còn thay khoảng trắng và dấu câu bằng dấu gạch nối, thường chuyển về chữ thường. Nội dung được xử lý trong trình duyệt.",
  seoSections: [
    { heading: "Bỏ dấu tiếng Việt và tạo văn bản dễ dùng", content: "Chuyển tiếng Việt có dấu thành không dấu thường cần thiết khi tạo tên tệp, mã định danh, đường dẫn website hoặc dữ liệu nhập vào hệ thống chỉ hỗ trợ ký tự Latin cơ bản. Công cụ Vextor nhận văn bản bạn dán vào và tạo bản chuyển đổi tức thì, giữ nguyên nội dung gốc để bạn đối chiếu. Công cụ xử lý cả chữ đ và Đ, vốn không được chuyển đổi bằng cách bỏ dấu Unicode thông thường. Bạn có thể chọn bỏ dấu đơn thuần, đổi chữ hoa/thường hoặc viết hoa đầu từ tùy mục đích. Với danh sách tên hoặc tiêu đề, hãy thử một đoạn mẫu trước để chắc rằng kết quả phù hợp quy ước nội bộ. Việc bỏ dấu không phải mã hóa và không thể khôi phục chính xác bản gốc trong mọi trường hợp, bởi nhiều ký tự khác nhau có thể trở thành cùng một chữ không dấu. Vì vậy, nên giữ lại dữ liệu gốc nếu cần lưu hồ sơ hoặc trao đổi chính thức." },
    { heading: "Tạo slug URL thân thiện", content: "Slug là phần chữ dễ đọc trong địa chỉ trang, thường lấy từ tiêu đề và nối các từ bằng dấu gạch ngang. Ví dụ, một tiêu đề tiếng Việt có thể được chuyển thành chuỗi chữ thường không dấu, bỏ ký tự đặc biệt và thay khoảng trắng bằng gạch nối. Cách viết gọn giúp người đọc nhận biết chủ đề liên kết và thuận tiện khi chia sẻ. Công cụ tạo slug Vextor hỗ trợ xử lý nhanh từng tiêu đề hoặc đoạn văn bản, nhưng bạn vẫn nên rà soát độ dài, từ trùng lặp và quy tắc của hệ quản trị nội dung trước khi xuất bản. Nếu URL đã được lập chỉ mục, thay đổi slug có thể làm hỏng liên kết cũ; hãy thiết lập chuyển hướng phù hợp. Một slug dễ hiểu nên mô tả chính xác nội dung, tránh nhồi lặp từ khóa hoặc giữ những cụm từ không cần thiết. Công cụ không tự quyết định cấu trúc SEO của website, mà giúp bạn chuẩn bị chuỗi văn bản sạch để dùng tiếp." },
    { heading: "Đếm từ và bảo vệ nội dung nhập", content: "Ngoài chuyển đổi ký tự, tiện ích có thể giúp bạn quan sát số từ sau khi biên tập văn bản ngắn. Cách đếm dựa trên khoảng trắng có thể khác cách các nền tảng phân tích tiếng Việt xử lý từ ghép, nên hãy xem con số như ước lượng khi giới hạn ký tự được tính theo quy tắc riêng. Nội dung được xử lý trực tiếp trên trình duyệt và không cần tải tệp lên máy chủ. Điều này phù hợp khi bạn cần chuyển nhanh tên sản phẩm, tiêu đề hoặc nội dung nháp. Tuy nhiên, đừng xem bản không dấu là dạng thay thế cho văn bản chuẩn trong hợp đồng, hồ sơ hay nội dung hiển thị cho khách hàng. Hãy sao chép kết quả, kiểm tra dấu câu và xem lại các ký tự đặc biệt trước khi sử dụng. Bộ công cụ văn bản Vextor hoạt động ngay trên trình duyệt để bạn chuyển đổi nhiều kiểu chữ trong cùng một nơi." },
  ],
  faq: [
    { q: "Công cụ có xử lý chữ đ và Đ không?", a: "Có. Chữ đ thường được chuyển thành d và chữ Đ thành D, bên cạnh việc bỏ dấu các nguyên âm tiếng Việt." },
    { q: "Slug tạo ra có tự động cải thiện thứ hạng Google không?", a: "Không. Slug gọn, mô tả đúng trang giúp URL dễ đọc, nhưng thứ hạng còn phụ thuộc nội dung, trải nghiệm và nhiều yếu tố khác." },
  ],
};
