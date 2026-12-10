import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "json-formatter",
  name: "Định dạng và kiểm tra lỗi JSON",
  shortDesc:
    "Làm đẹp, thu gọn và kiểm tra cú pháp JSON trực tuyến. Chọn mức thụt lề, sắp xếp khóa và sao chép kết quả ngay trên trình duyệt.",
  category: "dev",
  relatedSlugs: ["csv-json-markdown-converter", "remove-vn-accents"],
  keywords: ["json formatter", "định dạng json", "kiểm tra lỗi json", "minify json", "sắp xếp key json", "format json online", "sửa lỗi cú pháp json", "làm đẹp json", "json beautifier tiếng Việt", "kiểm tra json hợp lệ", "vextor", "công cụ JSON Vextor"],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Dán JSON vào ô nhập liệu hoặc chọn Dữ liệu mẫu để thử nhanh.",
    "Chọn Làm đẹp, Thu gọn hoặc Sắp xếp key A-Z để xử lý JSON.",
    "Sao chép kết quả hoặc tải xuống tệp .json.",
  ],
  formulaNote: "Bộ định dạng dùng bộ phân tích JSON tiêu chuẩn của trình duyệt để kiểm tra cú pháp, sau đó tuần tự hóa lại dữ liệu với thụt lề hoặc dạng thu gọn. Sắp xếp khóa chỉ thay đổi thứ tự thuộc tính trong đầu ra. JSON nhập vào được xử lý cục bộ và không gửi lên máy chủ.",
  seoSections: [
    { heading: "Định dạng JSON dễ đọc và dễ gỡ lỗi", content: "JSON là định dạng trao đổi dữ liệu phổ biến trong API, cấu hình ứng dụng, log và tệp xuất từ nhiều hệ thống. Khi JSON bị dồn trên một dòng hoặc có khoảng trắng lộn xộn, việc tìm trường dữ liệu cần kiểm tra trở nên khó khăn. Công cụ Vextor giúp làm đẹp nội dung bằng cách thụt lề, thu gọn thành chuỗi một dòng hoặc sắp xếp khóa theo thứ tự chữ cái. Dán dữ liệu vào ô nhập, chọn thao tác và xem ngay kết quả; nếu cú pháp sai, thông báo lỗi có thể giúp bạn định vị vùng cần sửa. Bộ định dạng không tự đoán ý định để sửa mọi lỗi, nên hãy kiểm tra dấu ngoặc nhọn, dấu phẩy, dấu nháy kép và kiểu giá trị. JSON yêu cầu cú pháp nghiêm ngặt: tên khóa và chuỗi phải đặt trong dấu nháy kép, không hỗ trợ chú thích hay dấu phẩy thừa ở cuối. Sau khi định dạng, bạn có thể sao chép hoặc tải xuống tệp để tiếp tục làm việc." },
    { heading: "Thu gọn và sắp xếp khóa JSON", content: "Chế độ minify loại bỏ khoảng trắng không cần thiết để giảm kích thước văn bản, thường hữu ích khi truyền dữ liệu hoặc nhúng cấu hình. Nó không nén dữ liệu theo thuật toán nhị phân và không làm thay đổi ý nghĩa nếu JSON hợp lệ. Sắp xếp khóa giúp so sánh hai cấu trúc dễ hơn khi thứ tự thuộc tính không quan trọng đối với ứng dụng. Tuy nhiên, nếu một quy trình phụ thuộc thứ tự hiển thị hoặc cần giữ nguyên văn bản để đối chiếu chữ ký, không nên sắp xếp tùy tiện. Hãy giữ bản gốc trước khi biến đổi. Bộ kiểm tra JSON Vextor chạy trên trình duyệt và phù hợp cho lập trình viên, QA, sinh viên hoặc người cần xem tệp cấu hình. Kết quả vẫn cần được thử trong ứng dụng đích, bởi một JSON đúng cú pháp chưa chắc đúng schema hoặc đáp ứng logic nghiệp vụ." },
    { heading: "Bảo vệ dữ liệu và đọc lỗi cú pháp", content: "JSON có thể chứa token, dữ liệu khách hàng hoặc thông tin cấu hình nhạy cảm. Công cụ định dạng xử lý văn bản trực tiếp trên thiết bị, không yêu cầu tải tệp lên máy chủ Vextor. Dù vậy, hãy tránh chia sẻ ảnh chụp hoặc kết quả có chứa khóa bí mật trên nơi công cộng. Khi gặp báo lỗi, kiểm tra vị trí ký tự mà trình duyệt nêu, rồi xem các ký tự ngay trước đó; lỗi dấu phẩy hoặc dấu nháy thường khiến parser báo ở vị trí tiếp theo. Sau khi sửa, chạy lại để xác nhận JSON hợp lệ. Tải kết quả xuống tệp .json giúp lưu quy trình làm việc, nhưng nên đặt tên và lưu đúng thư mục dự án. Công cụ hỗ trợ thao tác định dạng cơ bản, không xác thực dữ liệu theo API hay tự phát hiện bí mật trong nội dung." },
  ],
  faq: [
    {
      q: "JSON của tôi có được gửi lên máy chủ không?",
      a: "Không. Công cụ xử lý dữ liệu trực tiếp trong trình duyệt của bạn.",
    },
    { q: "Công cụ có tự sửa mọi lỗi JSON không?", a: "Không. Công cụ kiểm tra cú pháp và báo lỗi để bạn chỉnh sửa; nó không thể tự đoán cấu trúc hoặc dữ liệu bạn muốn." },
  ],
};
