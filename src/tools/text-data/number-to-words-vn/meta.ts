import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "number-to-words-vn",
  name: "Đọc số tiền thành chữ",
  shortDesc:
    "Chuyển số tiền và số thập phân thành chữ tiếng Việt hoặc tiếng Anh. Sao chép cách đọc để điền hóa đơn, hợp đồng hoặc chứng từ.",
  category: "text-data",
  relatedSlugs: ["vn-payment-request-doc", "vietqr-batch-generator"],
  keywords: ["đọc số thành chữ", "số tiền thành chữ", "number to words", "đọc số tiếng Anh", "viết số tiền", "đọc số tiền bằng chữ", "chuyển số thành chữ tiếng Việt", "viết tiền bằng chữ trên hóa đơn", "đọc số thập phân", "vextor", "công cụ đọc số thành chữ Vextor"],
  clientOnly: true,
  howTo: [
    "Nhập số nguyên hoặc số thập phân, hoặc chọn một số mẫu.",
    "Chọn cách đọc tiếng Việt và đơn vị tiền tệ nếu cần.",
    "Sao chép kết quả tiếng Việt hoặc tiếng Anh để sử dụng.",
  ],
  formulaNote: "Số được tách theo từng nhóm ba chữ số từ phải sang trái, gắn tên hàng nghìn, triệu, tỷ... rồi đọc từng nhóm theo quy tắc tiếng Việt. Phần thập phân được xử lý riêng thay vì làm tròn; cách đọc có thể tùy chọn theo vùng hoặc đơn vị tiền. Việc chuyển đổi chạy ngay trong trình duyệt.",
  seoSections: [
    { heading: "Chuyển số tiền thành chữ để dùng trong chứng từ", content: "Viết số tiền bằng chữ là bước thường gặp khi lập phiếu thu, hóa đơn, hợp đồng, giấy biên nhận hoặc hồ sơ thanh toán. Công cụ Vextor giúp đổi nhanh một con số thành cách đọc tiếng Việt để bạn kiểm tra và sao chép vào tài liệu. Chỉ cần nhập số, chọn ngôn ngữ hoặc đơn vị tiền nếu cần, rồi đối chiếu kết quả với con số dạng số trước khi sử dụng. Việc đọc thành chữ giảm thao tác lặp lại và hỗ trợ hạn chế lỗi gõ nhầm khi soạn chứng từ. Công cụ có thể xử lý số lớn theo từng nhóm hàng, cũng như phần thập phân theo cách đọc được hỗ trợ. Cách viết tiền tệ trên biểu mẫu có thể do đơn vị, kế toán hoặc quy định nội bộ quyết định, vì vậy hãy xem kết quả như bản nháp tiện lợi. Người lập chứng từ vẫn cần kiểm tra đúng số tiền, loại tiền và cách ghi trước khi ký hoặc gửi cho đối tác." },
    { heading: "Quy tắc đọc số và phần thập phân", content: "Một số nguyên thường được chia thành các cụm ba chữ số tính từ phải sang trái, chẳng hạn đơn vị, nghìn, triệu và tỷ. Mỗi cụm được đọc theo hàng trăm, hàng chục và hàng đơn vị, có một số biến thể như lăm, tư hoặc mốt tùy vị trí. Cách dùng từ có thể khác giữa vùng miền và mục đích giao tiếp; công cụ chuẩn hóa một lựa chọn đọc để tạo kết quả nhất quán. Với số thập phân, phần sau dấu thập phân được giữ riêng để đọc, không tự làm tròn thành số nguyên. Hãy nhập dấu phân cách đúng theo định dạng mà ô nhập hướng dẫn và kiểm tra kết quả nếu số có nhiều chữ số. Công cụ đọc số thành chữ Vextor hỗ trợ cả tiếng Việt và tiếng Anh theo tùy chọn, phù hợp khi chuẩn bị tài liệu song ngữ hoặc kiểm tra nhanh dữ liệu. Nếu tài liệu có yêu cầu định dạng cố định, hãy theo mẫu của cơ quan hoặc doanh nghiệp." },
    { heading: "Sao chép chính xác và giữ riêng dữ liệu gốc", content: "Sau khi tạo kết quả, hãy so sánh lại chữ số đầu vào với chữ đọc được, đặc biệt với khoản tiền lớn có nhiều nhóm hàng. Một lỗi dấu phẩy, dấu chấm hoặc số 0 ở cuối có thể làm thay đổi ý nghĩa. Nếu nhập số tiền có đơn vị, xác nhận đơn vị đó được thể hiện đúng trong kết quả; công cụ không biết loại tiền nếu bạn không chọn. Dữ liệu được xử lý trên trình duyệt để chuyển đổi, không cần tải bảng lương hay nội dung chứng từ lên máy chủ. Vextor giúp làm nhanh phần diễn đạt bằng chữ, còn trách nhiệm phê duyệt số tiền thuộc về người lập và người kiểm tra tài liệu. Nên lưu số dạng số trong dữ liệu kế toán và chỉ dùng phần chữ ở vị trí biểu mẫu yêu cầu. Khi sao chép, kiểm tra khoảng trắng và dấu câu để nội dung liền mạch với câu văn xung quanh." },
  ],
  faq: [
    {
      q: "Công cụ hỗ trợ số lớn đến đâu?",
      a: "Công cụ đọc chính xác số nguyên đến hàng triệu tỷ và phần thập phân mà không làm tròn.",
    },
    {
      q: "Số tôi nhập có được gửi lên máy chủ không?",
      a: "Không. Việc chuyển đổi được thực hiện ngay trên trình duyệt của bạn.",
    },
    { q: "Công cụ có tự làm tròn phần thập phân không?", a: "Không, phần thập phân được xử lý riêng theo cách đọc của công cụ. Hãy kiểm tra lại định dạng đầu vào và kết quả trước khi đưa vào chứng từ." },
  ],
};
