import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "vn-excel-cleaner",
  name: "Làm sạch Excel và sửa lỗi font VNI, TCVN3",
  shortDesc:
    "Đổi font VNI, TCVN3 sang Unicode, chuẩn hóa họ tên và làm sạch dữ liệu Excel hoặc CSV. Tải bảng đã xử lý dưới dạng Excel hoặc CSV UTF-8.",
  category: "office",
  keywords: ["sửa lỗi font Excel", "đổi TCVN3 sang Unicode", "đổi VNI sang Unicode", "chuẩn hóa Excel", "tách họ tên tiếng Việt", "dọn dữ liệu CSV"],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Tải tệp Excel/CSV lên hoặc dán bảng từ Excel vào ô dữ liệu; có thể bấm Dùng dữ liệu mẫu để thử.",
    "Chọn bảng mã, bật các cách dọn dữ liệu và chọn cột họ tên nếu cần tách họ tên.",
    "Xem trước kết quả rồi tải tệp XLSX hoặc CSV UTF-8 để dùng trong công việc.",
  ],
  formulaNote:
    "Công cụ xử lý văn bản trong từng ô, bỏ hàng trống hoàn toàn, thu gọn khoảng trắng và có thể tách họ tên theo từ cuối cùng làm tên chính. Tách tên là quy tắc thực dụng vì một số tên Việt có nhiều cách phân định; hãy kiểm tra cột xem trước trước khi sử dụng.",
  seoSections: [
    {
      heading: "Dọn dữ liệu Excel và CSV tiếng Việt trong vài bước",
      content:
        "Bảng tính nhận từ nhiều nguồn thường có hàng trắng xen kẽ, khoảng trắng thừa, tên viết hoa không thống nhất hoặc lỗi hiển thị do dùng bảng mã cũ. Công cụ chuẩn hóa Excel/CSV giúp xử lý các việc này trong một lượt: bạn có thể mở tệp XLSX, XLS, CSV hoặc dán trực tiếp vùng ô đã sao chép từ Excel. Dữ liệu được trình bày thành bảng xem trước để đối chiếu bản gốc và bản sau khi dọn, kèm số dòng đã loại bỏ. Các lựa chọn làm sạch gồm xóa khoảng trắng ở đầu cuối, gom nhiều dấu cách giữa các từ, bỏ hàng trống và chuẩn hóa chữ hoa đầu từ. Nhờ vậy, danh sách khách hàng, bảng chấm công, danh sách nhân sự hay dữ liệu kế toán có thể thống nhất trước khi lọc, gửi mail trộn hoặc nhập vào phần mềm khác. Tệp được xử lý ngay trong trình duyệt, phù hợp với bảng dữ liệu nội bộ cần thao tác nhanh. Hãy kiểm tra phần xem trước, nhất là các cột mã và số liệu, trước khi tải kết quả về máy tính."
    },
    {
      heading: "Chuyển font TCVN3, VNI sang Unicode và tách họ tên",
      content:
        "Nhiều tài liệu cũ dùng font .VnTime của bảng mã TCVN3 hoặc font VNI-Windows nên chữ tiếng Việt có thể thành ký tự lạ khi mở trên máy mới. Chế độ chuyển mã hỗ trợ nhận diện gợi ý hoặc chọn bảng mã thủ công để áp dụng ánh xạ ký tự sang Unicode. Chuyển mã văn bản phụ thuộc đúng bảng mã nguồn; vì thế nên thử chế độ tự nhận diện, so sánh hàng mẫu và đổi sang lựa chọn thủ công nếu kết quả chưa hợp lý. Công cụ cũng có thể tách một cột họ tên thành Họ, Tên đệm và Tên. Quy tắc mặc định lấy từ đầu làm họ, từ cuối làm tên chính, giữ phần ở giữa làm tên đệm nên xử lý được các tên dài như Nguyễn Thị Minh Anh hay Tôn Nữ Công Tằng theo cách thực dụng. Có thể kết hợp viết hoa đầu mỗi từ để thống nhất danh sách. Sau khi kiểm tra, tải bảng sạch dưới dạng XLSX hoặc CSV có BOM UTF-8 để Excel nhận đúng dấu tiếng Việt. CSV UTF-8 BOM hữu ích khi trao đổi dữ liệu bằng tệp văn bản, còn XLSX phù hợp khi cần tiếp tục định dạng và làm việc bằng bảng tính."
    },
  ],
  faq: [
    { q: "Dữ liệu của tôi có được tải lên máy chủ không?", a: "Không. Tệp được đọc và xử lý trực tiếp trong trình duyệt trên thiết bị của bạn." },
    { q: "Tại sao cần chọn đúng TCVN3 hoặc VNI?", a: "Mỗi bảng mã gán ký tự cũ theo cách khác nhau. Nếu tự nhận diện chưa chính xác, hãy chọn đúng bảng mã của font nguồn và kiểm tra bản xem trước." },
    { q: "Tách họ tên có luôn chính xác không?", a: "Tên Việt có quy ước đa dạng; công cụ mặc định lấy từ đầu làm họ và từ cuối làm tên chính. Bạn nên rà soát những trường hợp đặc biệt trước khi dùng." },
  ],
};
