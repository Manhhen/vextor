import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "home-car-loan-comparison",
  name: "Tính lãi vay mua nhà và mua xe",
  shortDesc:
    "Ước tính tiền gốc, lãi và khoản trả hằng tháng khi vay mua nhà hoặc mua xe. So sánh lịch trả nợ của hai phương án vay.",
  category: "finance",
  keywords: [
    "tính lãi vay mua nhà",
    "tính khoản vay mua xe",
    "lịch trả nợ ngân hàng",
    "dư nợ giảm dần",
    "lãi suất thả nổi",
    "so sánh lãi vay",
  ],
  badge: "Nổi bật",
  clientOnly: true,
  howTo: [
    "Nhập số tiền muốn vay hoặc giá tài sản và tỷ lệ trả trước, rồi chọn thời hạn và cách trả nợ.",
    "Điền lãi suất cho hai phương án; có thể đặt thời gian ưu đãi và lãi suất sau ưu đãi riêng.",
    "So sánh khoản trả theo tháng, tổng lãi và lịch trả nợ; tải CSV nếu cần lưu hoặc phân tích thêm.",
  ],
  formulaNote:
    "Dư nợ giảm dần: gốc mỗi kỳ bằng số tiền vay chia số kỳ; lãi kỳ bằng dư nợ đầu kỳ nhân lãi suất năm chia 12. Trả góp đều: khoản trả được tính theo công thức niên kim PMT = P × r / (1 − (1+r)^−n); gốc là khoản trả trừ lãi kỳ. Khi lãi suất đổi sau ưu đãi, khoản trả góp đều được tính lại trên dư nợ còn lại và số kỳ còn lại. Lịch là ước tính theo tháng, chưa gồm phí, bảo hiểm, ngày tính lãi thực tế hoặc điều khoản riêng của ngân hàng.",
  seoSections: [
    {
      heading: "Cách đọc lịch trả nợ vay mua nhà và mua xe",
      content:
        "Khi vay mua nhà hoặc mua xe, con số lãi suất quảng cáo không cho biết đầy đủ dòng tiền hàng tháng. Công cụ này dựng lịch trả nợ theo số tiền vay, thời hạn, phương thức thanh toán và hai kịch bản lãi suất để bạn nhìn được cả khoản trả đầu kỳ, mức cao nhất, khoản cuối kỳ và tổng lãi ước tính. Bạn có thể nhập thẳng số tiền vay, hoặc nhập giá tài sản và phần trăm trả trước để xác định khoản vay cần thiết. Hai phương án có thể đại diện cho hai ngân hàng, một gói vay cố định và một gói ưu đãi, hoặc một giả định lãi suất tham chiếu khác. Thanh tỷ lệ gốc và lãi giúp thấy tổng số tiền phải trả được cấu thành như thế nào; bảng tháng cho biết dư nợ giảm ra sao theo thời gian. Tải CSV để mở lịch trong bảng tính, lọc các tháng có khoản trả cao hoặc trao đổi với nhân viên tín dụng. Kết quả nên được xem là mô phỏng để lập ngân sách và so sánh, không phải cam kết cấp tín dụng hay báo giá chính thức. Hãy đối chiếu lịch thanh toán do ngân hàng cung cấp trước khi ký hợp đồng. Những khoản phí hồ sơ, định giá, bảo hiểm khoản vay, phí quản lý và phí tất toán có thể làm tổng chi phí thực tế cao hơn con số lãi trong mô phỏng.",
    },
    {
      heading: "Dư nợ giảm dần và trả góp đều khác nhau thế nào?",
      content:
        "Với dư nợ giảm dần theo nghĩa trả gốc đều, mỗi tháng bạn thanh toán một phần gốc cố định. Lãi được tính trên dư nợ đầu tháng, vì vậy giảm dần cùng số dư khoản vay. Tổng tiền phải trả thường cao hơn ở những tháng đầu rồi hạ dần. Cách này giúp nhìn rõ tốc độ giảm nợ, nhưng cần khả năng chịu khoản thanh toán ban đầu lớn hơn. Trả góp đều hàng tháng thường giữ tổng khoản thanh toán ổn định trong một giai đoạn có lãi suất không đổi. Ở đầu kỳ, phần lãi chiếm tỷ trọng cao và phần gốc nhỏ; về sau, gốc tăng lên khi dư nợ giảm. Nếu lãi suất thay đổi, ngân hàng có thể tính lại khoản trả trên số dư và thời hạn còn lại, khiến số tiền hàng tháng thay đổi. Vì vậy, hãy so sánh cùng một phương thức, số tiền vay và thời hạn khi cân nhắc hai gói. Một khoản trả tháng đầu thấp không đồng nghĩa với tổng chi phí thấp hơn, đặc biệt nếu kỳ ưu đãi dài ngắn khác nhau hoặc phần gốc được trả chậm. Bảng chi tiết và tổng tiền lãi giúp bạn đánh giá cả khả năng thanh toán lẫn chi phí xuyên suốt kỳ vay, thay vì chỉ nhìn mức lãi suất ban đầu.",
    },
    {
      heading: "Lưu ý với lãi suất ưu đãi và thả nổi",
      content:
        "Gói vay mua nhà, mua xe thường áp dụng lãi suất ưu đãi trong một số tháng đầu, sau đó chuyển sang lãi suất thả nổi. Lãi suất sau ưu đãi có thể được xác định bằng lãi tham chiếu cộng biên độ, và lãi tham chiếu có thể điều chỉnh theo kỳ. Do đó, mức ưu đãi ban đầu không phải mức lãi cố định cho toàn bộ thời hạn. Khi so sánh, hãy nhập số tháng ưu đãi và một mức lãi sau ưu đãi đủ thận trọng để kiểm tra kịch bản dòng tiền. Có thể thử nhiều mức khác nhau để xem tháng cao nhất và tổng lãi thay đổi ra sao. Hỏi ngân hàng cách xác định lãi tham chiếu, thời điểm điều chỉnh, biên độ, mức sàn hoặc trần (nếu có), và phí trả nợ trước hạn. Công cụ giữ mức lãi sau ưu đãi không đổi trong phần còn lại của mô phỏng; đây là giả định đơn giản, không dự báo được các lần điều chỉnh trong tương lai. Nếu hợp đồng cho phép thay đổi lãi nhiều lần, hãy lập thêm các kịch bản riêng và yêu cầu ngân hàng cung cấp bảng minh họa chính thức. Cũng nên dự phòng thu nhập giảm, chi phí gia đình tăng hoặc khoản vay khác phát sinh. Một kế hoạch an toàn thường đánh giá được khả năng trả nợ khi lãi tăng, thay vì chỉ vừa khít với ngân sách ở giai đoạn khuyến mại.",
    },
  ],
  faq: [
    {
      q: "Lãi sau ưu đãi được mô phỏng như thế nào?",
      a: "Bạn nhập số tháng ưu đãi và mức lãi sau ưu đãi. Công cụ giữ mức sau ưu đãi cố định cho phần kỳ hạn còn lại; lãi thả nổi thực tế có thể điều chỉnh nhiều lần theo hợp đồng.",
    },
    {
      q: "Dư nợ giảm dần có phải khoản trả mỗi tháng bằng nhau không?",
      a: "Không nhất thiết. Ở phương thức gốc đều, tiền gốc cố định còn tiền lãi giảm dần, nên tổng khoản trả thường giảm theo thời gian. Trả góp đều mới giữ khoản thanh toán ổn định khi lãi suất không đổi.",
    },
    {
      q: "Kết quả đã gồm phí và bảo hiểm chưa?",
      a: "Chưa. Đây là mô phỏng gốc và lãi theo tháng, chưa gồm phí hồ sơ, bảo hiểm, phí trả nợ trước hạn, cách đếm ngày thực tế hoặc các điều khoản riêng của bên cho vay.",
    },
  ],
};
