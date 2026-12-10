import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "signature-pad-generator",
  name: "Tạo ảnh chữ ký PNG nền trong suốt",
  shortDesc:
    "Vẽ chữ ký bằng chuột hoặc cảm ứng, hoặc tạo mẫu chữ ký theo tên. Chọn màu mực và tải ảnh PNG nền trong suốt để chèn vào tài liệu.",
  category: "image",
  keywords: [
    "tạo chữ ký điện tử",
    "chữ ký online",
    "vẽ chữ ký",
    "chữ ký png nền trong suốt",
    "tạo chữ ký theo tên",
    "tạo chữ ký online miễn phí", "chữ ký điện tử png", "tạo ảnh chữ ký nền trong suốt", "vẽ chữ ký trên điện thoại", "tạo chữ ký đẹp theo tên", "ký tên online", "vextor", "tạo chữ ký Vextor",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn Vẽ tay để tự ký hoặc Tạo theo tên để tạo chữ ký nhanh.",
    "Chọn màu mực, độ dày nét hoặc phong cách chữ ký theo ý bạn.",
    "Tải PNG nền trong suốt để chèn vào tài liệu.",
  ],
  formulaNote: "Nét vẽ được ghi nhận từ thao tác chuột hoặc cảm ứng trên vùng canvas, sau đó xuất thành ảnh PNG có nền trong suốt; chế độ theo tên dùng phông chữ hiển thị để dựng hình chữ ký. Ảnh tạo ra là hình ảnh, không phải chữ ký số có chứng thư hay xác minh danh tính. Dữ liệu được xử lý trong trình duyệt.",
  seoSections: [
    { heading: "Tạo ảnh chữ ký điện tử nhanh chóng", content: "Khi cần chèn hình chữ ký vào bản nháp, biểu mẫu nội bộ hoặc tài liệu chưa yêu cầu ký số, bạn có thể tạo ảnh chữ ký ngay trên trình duyệt. Công cụ Vextor hỗ trợ vẽ tay bằng chuột hoặc màn hình cảm ứng, đồng thời có tùy chọn dựng chữ ký từ tên để thử một phong cách nhanh. Điều chỉnh màu mực và độ dày nét cho phù hợp nền tài liệu, rồi tải ảnh PNG xuống. PNG nền trong suốt giúp đặt chữ ký lên trang trắng mà không có ô nền che nội dung. Hãy xem trước tỷ lệ và khoảng trắng quanh nét trước khi chèn vào tài liệu. Hình chữ ký có thể trông tự nhiên hơn nếu vẽ trên màn hình cảm ứng hoặc bảng vẽ, nhưng công cụ không chứng nhận người ký là ai. Chỉ sử dụng hình ảnh chữ ký khi người nhận chấp thuận hình thức này và quy trình tài liệu cho phép." },
    { heading: "Chữ ký dạng ảnh khác chữ ký số", content: "Ảnh chữ ký là hình đồ họa có thể được sao chép, chỉnh kích thước hoặc chèn vào tài liệu, nên không tự chứng minh danh tính người ký và cũng không bảo đảm tài liệu chưa bị thay đổi. Chữ ký số dùng chứng thư số và cơ chế mật mã để xác minh người ký cùng tính toàn vẹn của tệp; nhiều thủ tục yêu cầu loại chữ ký đó. Vì vậy, công cụ tạo chữ ký Vextor phù hợp tạo hình ảnh minh họa, ký nháy nội bộ hoặc chuẩn bị mẫu, chứ không thay thế nền tảng ký điện tử được tổ chức chấp nhận. Trước khi gửi hợp đồng, hồ sơ tài chính hoặc giấy tờ pháp lý, hãy hỏi bên nhận về phương thức ký hợp lệ. Không nên đăng công khai ảnh chữ ký thật vì người khác có thể sao chép và sử dụng sai mục đích. Với tài liệu quan trọng, tuân thủ quy trình ký và lưu trữ chính thức của cơ quan hoặc doanh nghiệp." },
    { heading: "Tải PNG và bảo vệ quyền riêng tư", content: "Việc vẽ và xuất ảnh diễn ra ngay trong trình duyệt, không cần tải chữ ký lên máy chủ. Sau khi tải xuống, lưu tệp ở vị trí an toàn và chỉ chèn vào tài liệu phù hợp. Nếu tạo chữ ký theo tên, hãy nhớ đây là kiểu chữ đồ họa chứ không phải chữ ký cá nhân có tính xác thực. Kiểm tra ảnh PNG trên nền sáng và nền màu để chắc phần trong suốt hiển thị như mong muốn; một số ứng dụng xem trước có thể thay nền hiển thị nhưng vẫn giữ alpha trong tệp. Khi chữ ký bị mờ, thử tăng độ dày nét hoặc vẽ ở vùng rộng hơn rồi thu nhỏ trong tài liệu. Vextor giúp chuẩn bị ảnh nhanh trên máy tính và điện thoại; chất lượng cuối còn phụ thuộc độ phân giải, thao tác vẽ và phần mềm bạn dùng để chèn ảnh." },
  ],
  faq: [
    {
      q: "Ảnh chữ ký tải xuống có nền trong suốt không?",
      a: "Có. Ảnh PNG giữ nền trong suốt và được tự cắt gọn quanh nét chữ ký.",
    },
    {
      q: "Chữ ký có được tải lên máy chủ không?",
      a: "Không. Chữ ký được tạo và xử lý ngay trên trình duyệt của bạn.",
    },
  ],
};
