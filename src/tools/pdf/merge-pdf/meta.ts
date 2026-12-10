import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "merge-pdf",
  name: "Ghép file PDF online",
  shortDesc:
    "Gộp nhiều file PDF thành một tài liệu theo thứ tự bạn chọn. Ghép và tải PDF ngay trên trình duyệt, không cần tải tài liệu lên máy chủ.",
  category: "pdf",
  relatedSlugs: ["vn-payment-request-doc", "signature-pad-generator", "batch-image-compress"],
  keywords: ["ghép pdf", "nối file pdf", "gộp tài liệu pdf", "merge pdf", "ghép nhiều file pdf thành một", "gộp pdf online miễn phí", "ghép file pdf không cần phần mềm", "nối trang pdf", "vextor", "ghép PDF Vextor"],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn hoặc kéo thả các file PDF cần ghép.",
    "Sắp xếp thứ tự bằng nút Lên và Xuống, rồi đặt tên file kết quả.",
    "Nhấn Ghép file PDF để tải tài liệu đã gộp về máy.",
  ],
  formulaNote: "Công cụ đọc cấu trúc từng PDF, lần lượt sao chép các trang theo thứ tự bạn sắp xếp vào một tài liệu mới rồi xuất thành tệp PDF. Quá trình dùng bộ xử lý trong trình duyệt trên thiết bị; tệp không cần tải lên máy chủ. PDF đặt mật khẩu hoặc bị lỗi có thể không xử lý được.",
  seoSections: [
    { heading: "Gộp nhiều PDF thành một tài liệu", content: "Khi cần gửi hồ sơ, báo cáo hoặc tài liệu học tập, nhiều tệp PDF rời thường khó quản lý và dễ bị thiếu trang. Công cụ ghép PDF Vextor giúp kết hợp các tệp đã chọn thành một tài liệu duy nhất theo thứ tự bạn sắp xếp. Chọn hoặc kéo thả các PDF, dùng nút di chuyển để đặt tài liệu đầu tiên, phần phụ lục và trang ký đúng vị trí, sau đó bắt đầu ghép và tải kết quả. Việc sắp xếp trước rất quan trọng vì nội dung thường được nối tuần tự từ tệp này sang tệp kế tiếp. Trước khi gửi, hãy mở tệp kết quả để xem số trang, hướng giấy và nội dung có hiển thị đầy đủ không. Công cụ hữu ích khi chuẩn bị hồ sơ xin việc, tài liệu họp, hợp đồng nhiều phần hoặc bài tập cần nộp theo một tệp. Hãy bảo đảm bạn có quyền sử dụng và chia sẻ các tài liệu được ghép." },
    { heading: "Sắp xếp tệp và kiểm tra kết quả", content: "Tên tệp trong danh sách giúp phân biệt tài liệu, nhưng không đảm bảo nội dung của chúng đã đúng thứ tự. Hãy dựa vào mục lục, ngày tháng hoặc tên hồ sơ để sắp xếp trước khi ghép. Nếu PDF có trang xoay ngang, biểu mẫu hoặc phụ lục, kiểm tra kỹ sau khi tạo để tránh gửi thiếu trang hoặc đảo thứ tự. Một số tệp có cấu trúc đặc biệt, mã hóa, chữ ký số hoặc giới hạn quyền chỉnh sửa có thể không được xử lý như dự kiến. Nếu gặp lỗi, thử mở file bằng trình đọc PDF và xuất lại bản không bị hỏng, đồng thời giữ bản gốc làm đối chiếu. Vextor thực hiện thao tác nối trang chứ không chỉnh sửa nội dung văn bản, không kiểm tra tính pháp lý và không xác thực chữ ký. Khi tài liệu cần bảo toàn chữ ký số, hãy hỏi đơn vị nhận trước vì việc tạo lại PDF có thể làm mất hiệu lực xác thực." },
    { heading: "Xử lý PDF riêng tư ngay trên trình duyệt", content: "Các tài liệu PDF có thể chứa thông tin cá nhân, hợp đồng hoặc dữ liệu nội bộ. Công cụ này đọc và ghép tệp cục bộ trong trình duyệt, không cần tải nội dung PDF lên máy chủ Vextor. Điều đó giúp giảm bước gửi tài liệu ra ngoài và thuận tiện khi làm việc trên máy cá nhân, dù bạn vẫn nên dùng thiết bị đáng tin cậy và xóa bản tải xuống khi không còn cần. Kích thước tệp lớn hoặc nhiều trang có thể tiêu tốn bộ nhớ thiết bị, đặc biệt trên điện thoại; hãy xử lý theo từng nhóm nếu máy chạy chậm. Sau khi ghép, đặt tên tệp rõ ràng và kiểm tra lại bản cuối. Tính năng không nén tài liệu hoặc xóa thông tin nhạy cảm; nếu cần giảm dung lượng, hãy sử dụng công cụ tối ưu phù hợp và xác nhận chất lượng sau đó." },
  ],
  faq: [
    {
      q: "File PDF của tôi có được tải lên máy chủ không?",
      a: "Không. Việc đọc và ghép PDF được thực hiện trực tiếp trong trình duyệt trên thiết bị của bạn.",
    },
    { q: "Tôi có thể ghép PDF có mật khẩu không?", a: "PDF mã hóa hoặc bị giới hạn quyền có thể không ghép được. Hãy dùng bản hợp lệ mà bạn có quyền truy cập và kiểm tra kết quả sau khi xử lý." },
  ],
};
