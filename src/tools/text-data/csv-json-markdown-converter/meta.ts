import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "csv-json-markdown-converter",
  name: "Chuyển đổi JSON, CSV, Excel và Markdown",
  shortDesc:
    "Chuyển dữ liệu giữa JSON, CSV và Excel. Đổi Markdown sang HTML, xem trước và in thành PDF ngay trên trình duyệt.",
  category: "text-data",
  relatedSlugs: ["json-formatter", "vn-excel-cleaner"],
  keywords: [
    "chuyển JSON sang CSV",
    "CSV sang JSON",
    "chuyển Excel sang JSON",
    "JSON Excel",
    "Markdown sang HTML",
    "in Markdown thành PDF",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn tab dữ liệu hoặc Markdown, rồi dán nội dung hay tải tệp lên.",
    "Xem bảng dữ liệu hoặc bản xem trước HTML; sửa nội dung nếu cần.",
    "Sao chép HTML, in PDF hoặc tải dữ liệu về JSON, CSV hay Excel.",
  ],
  formulaNote:
    "CSV được phân tích và tạo theo quy tắc dấu phân cách, dấu nháy kép và xuống dòng; tệp CSV tải về có tiền tố UTF-8 BOM. Excel được đọc và ghi bằng SheetJS ngay trên trình duyệt. HTML sinh từ Markdown chỉ chuyển các cú pháp định dạng phổ biến và mã hóa nội dung người dùng, không thực thi HTML được dán.",
  seoSections: [
    {
      heading: "Chuyển đổi JSON, CSV và Excel thuận tiện",
      content:
        "Công cụ chuyển đổi JSON sang CSV giúp bạn đưa dữ liệu giữa các ứng dụng, bảng tính và API mà không cần viết đoạn mã chuyển định dạng riêng. Dán một mảng JSON gồm các đối tượng có cùng nhóm trường để xem dữ liệu dưới dạng bảng, hoặc dán CSV để chuyển thành JSON dễ đọc. Bạn cũng có thể tải lên tệp JSON, CSV và Excel định dạng XLSX. Bảng xem trước giúp kiểm tra tên cột, số dòng và nội dung trước khi xuất. Các định dạng JSON, CSV và XLSX đều có nút tải riêng, nên bạn có thể chọn đầu ra phù hợp với hệ thống đang dùng. Tệp CSV có BOM UTF-8 để các ứng dụng bảng tính nhận diện tiếng Việt tốt hơn. Công cụ chạy trong trình duyệt và xử lý tệp ở thiết bị của bạn, phù hợp khi cần chuyển nhanh dữ liệu nội bộ mà không muốn gửi tệp lên dịch vụ chuyển đổi trực tuyến.",
    },
    {
      heading: "Làm việc với CSV tiếng Việt và bảng Excel",
      content:
        "CSV là định dạng văn bản gọn, thường dùng để trao đổi danh sách giữa phần mềm, cơ sở dữ liệu và bảng tính. Khi ô chứa dấu phẩy, dấu nháy hoặc xuống dòng, dấu nháy kép cần được xử lý đúng để dữ liệu không bị tách nhầm cột. Công cụ dùng thư viện SheetJS để đọc và ghi CSV, đồng thời hỗ trợ workbook XLSX ngay phía trình duyệt. Bạn có thể mở tệp Excel, kiểm tra sheet đầu tiên trong bảng xem trước rồi tải dữ liệu thành JSON hoặc CSV. JSON phù hợp với cấu trúc ứng dụng và API; CSV tiện nhập vào nhiều hệ thống; XLSX giữ lại trải nghiệm bảng tính quen thuộc. Hãy kiểm tra các ô ngày, số và dữ liệu nhiều kiểu sau khi chuyển đổi vì mỗi định dạng có cách biểu diễn giá trị riêng. Với JSON, đầu vào cần là một mảng đối tượng để tạo các cột từ tên thuộc tính.",
    },
    {
      heading: "Xem Markdown dưới dạng HTML và in PDF",
      content:
        "Tab Markdown hỗ trợ soạn hoặc dán nội dung rồi xem ngay kết quả HTML có tiêu đề, đoạn văn, danh sách, liên kết, trích dẫn và khối mã. Có thể sao chép mã HTML để đưa vào CMS, tài liệu hoặc dự án web. Bản xem trước hiển thị nội dung định dạng để bạn rà soát trước khi chia sẻ. Nút in mở hộp thoại in của trình duyệt; tại đó, chọn máy in hoặc lưu thành PDF. Cách này không yêu cầu cài thêm chương trình hay tải tệp Markdown lên máy chủ. Bộ chuyển đổi tập trung vào cú pháp Markdown phổ biến, phù hợp cho ghi chú, hướng dẫn và tài liệu ngắn. Trước khi sử dụng HTML trong hệ thống khác, bạn vẫn nên kiểm tra kiểu trình bày theo giao diện đích. Dữ liệu được giữ trong phiên làm việc hiện tại của trình duyệt và có thể thay bằng nội dung mẫu chỉ với một lần bấm.",
    },
  ],
  faq: [
    {
      q: "Công cụ nhận những loại tệp nào?",
      a: "Tab dữ liệu nhận JSON, CSV và Excel XLSX. Tệp Excel nhiều sheet sẽ dùng sheet đầu tiên để xem và chuyển đổi.",
    },
    {
      q: "CSV tải về có giữ tiếng Việt không?",
      a: "Có. Tệp CSV được thêm BOM UTF-8 để tăng khả năng nhận diện tiếng Việt trong các ứng dụng bảng tính.",
    },
    {
      q: "Làm sao lưu Markdown thành PDF?",
      a: "Chọn In thành PDF để mở hộp thoại in của trình duyệt, sau đó chọn Lưu thành PDF làm đích in.",
    },
  ],
};
