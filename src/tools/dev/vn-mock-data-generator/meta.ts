import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "vn-mock-data-generator",
  name: "Tạo dữ liệu giả lập Việt Nam",
  shortDesc:
    "Tạo tối đa 1.000 dòng dữ liệu mẫu Việt Nam để thử API, giao diện hoặc cơ sở dữ liệu. Xuất họ tên và các trường đã chọn sang JSON, CSV hoặc SQL.",
  category: "dev",
  relatedSlugs: ["csv-json-markdown-converter", "vn-excel-cleaner"],
  keywords: ["mock data Việt Nam", "tạo dữ liệu giả lập", "dữ liệu test", "sinh dữ liệu JSON", "số điện thoại Việt Nam giả", "tạo dữ liệu CSV", "CCCD mẫu"],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn các trường muốn tạo và sửa tên cột nếu cần khớp với schema của bạn.",
    "Nhập số dòng từ 5 đến 1.000 hoặc chọn một mốc nhanh, sau đó chọn định dạng.",
    "Bấm Tạo lại dữ liệu để xem kết quả, rồi sao chép hoặc tải tệp về máy.",
  ],
  formulaNote: "Dữ liệu được tạo ngẫu nhiên trên trình duyệt. CCCD mẫu ghép mã tỉnh, mã thế kỷ và giới tính, hai chữ số năm sinh cùng sáu chữ số ngẫu nhiên; số điện thoại dùng các đầu số di động phổ biến. Đây là dữ liệu tổng hợp để kiểm thử, không đại diện danh tính thật và không dùng thay dữ liệu xác thực.",
  seoSections: [
    {
      heading: "Tạo mock data Việt Nam nhanh cho lập trình và kiểm thử",
      content: "Công cụ tạo dữ liệu giả lập Việt Nam giúp lập trình viên, tester, sinh viên và nhóm sản phẩm chuẩn bị bộ dữ liệu có hình thức gần với dữ liệu địa phương để thử nghiệm. Bạn có thể sinh từ 5 đến 1.000 bản ghi với họ tên người Việt, số điện thoại, email không dấu, địa chỉ, tỉnh thành, ngày sinh, CCCD mẫu, mức lương và tên công ty. Các trường có thể bật tắt độc lập, đồng thời đổi tên cột để tương thích với API, biểu mẫu hoặc cấu trúc bảng đang sử dụng. Danh sách tỉnh thành bao quát 63 tỉnh và thành phố theo bộ dữ liệu địa giới dùng cho mục đích mẫu. Họ tên được ghép từ nhiều thành phần phổ biến để tạo sự đa dạng trong bộ dữ liệu, phù hợp cho việc kiểm tra hiển thị tiếng Việt, tìm kiếm, phân trang và nhập liệu hàng loạt.",
    },
    {
      heading: "Xuất JSON, CSV UTF-8, SQL hoặc xem trước bảng",
      content: "Sau khi tạo dữ liệu, chọn JSON để kiểm tra cấu trúc đối tượng hoặc tích hợp vào quy trình phát triển. CSV được xuất với dấu phẩy và tiền tố UTF-8 BOM để Excel nhận diện tiếng Việt dễ hơn; các ô chứa dấu phẩy, dấu nháy hoặc xuống dòng được đặt trong dấu nháy đúng quy tắc. Định dạng SQL tạo các câu INSERT INTO users để dùng làm dữ liệu khởi tạo trong môi trường thử nghiệm, còn chế độ bảng giúp rà soát nhanh các dòng ngay trên trang. Bạn có thể sao chép nội dung hoặc tải tệp với phần mở rộng phù hợp. Tất cả thao tác tạo và chuyển định dạng diễn ra ngay trong trình duyệt, không cần gửi dữ liệu lên máy chủ, nên thuận tiện khi cần làm mẫu nhanh hoặc làm việc ngoại tuyến sau khi tải trang.",
    },
    {
      heading: "Dùng dữ liệu tổng hợp an toàn trong môi trường test",
      content: "Mock data hữu ích để kiểm tra giao diện với tên dài ngắn khác nhau, định dạng số điện thoại, email, lọc theo tỉnh, sắp xếp ngày sinh và hiển thị mức lương. CCCD và số liên hệ được tạo theo hình thức có cấu trúc nhưng vẫn là dữ liệu tổng hợp ngẫu nhiên, không xác minh và có thể trùng với dữ liệu tồn tại ngoài đời. Vì vậy, hãy dùng chúng cho môi trường phát triển, demo nội bộ hoặc kiểm thử tự động; không dùng để xác thực danh tính, liên hệ người dùng hay tạo hồ sơ thật. Để có bộ dữ liệu lặp lại chính xác giữa các lần chạy, bạn có thể lưu bản JSON hoặc CSV đã tạo cùng mã kiểm thử. Việc chỉnh tên cột ngay tại công cụ cũng giúp giảm bước đổi schema bằng tay trước khi nạp dữ liệu vào ứng dụng.",
    },
  ],
  faq: [
    { q: "Dữ liệu tạo ra có phải thông tin người thật không?", a: "Không. Dữ liệu được ghép ngẫu nhiên để kiểm thử. Dù một giá trị tình cờ trùng dữ liệu thực tế vẫn có thể xảy ra, không dùng kết quả để xác minh hay liên hệ cá nhân." },
    { q: "CSV có mở đúng tiếng Việt trong Excel không?", a: "Tệp CSV được thêm UTF-8 BOM và đặt dấu nháy cho ô cần thiết để Excel nhận diện tiếng Việt và nội dung có dấu phẩy tốt hơn." },
    { q: "Có thể đổi tên cột và tải SQL không?", a: "Có. Bạn có thể đặt nhãn riêng cho từng trường đã chọn; định dạng SQL sinh các câu INSERT INTO users phù hợp với những cột đó." },
  ],
};
