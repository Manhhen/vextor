import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "lunar-solar-converter",
  name: "Đổi ngày Âm Dương & Can Chi",
  shortDesc:
    "Chuyển đổi chính xác 2 chiều giữa Dương lịch và Âm lịch Việt Nam (UTC+7), hỗ trợ tháng nhuận, xem Can Chi và đếm ngày đến Tết.",
  category: "calendar",
  keywords: [
    "đổi ngày âm dương",
    "lịch âm hôm nay",
    "đổi dương lịch sang âm lịch",
    "đổi âm lịch sang dương lịch",
    "xem can chi ngày",
    "hôm nay ngày âm bao nhiêu", "lịch âm dương 2026", "đổi ngày âm sang dương online", "ngày tốt âm lịch", "tra cứu ngày âm lịch", "công cụ lịch âm Vextor", "vextor",
  ],
  badge: "Phổ biến",
  clientOnly: true,
  howTo: [
    "Chọn chế độ Dương lịch → Âm lịch hoặc Âm lịch → Dương lịch.",
    "Chọn ngày, tháng, năm cần tra cứu (nhấn Hôm nay để xem ngay hôm nay).",
    "Xem kết quả kèm Can Chi năm/tháng/ngày, thứ trong tuần và số ngày chênh lệch.",
  ],
  formulaNote: "Lịch âm Việt Nam là âm dương lịch, có tháng nhuận để điều chỉnh chu kỳ tháng theo năm Mặt Trời. Công cụ chuyển đổi ngày dựa trên thuật toán lịch Việt Nam và múi giờ UTC+7; Can Chi được xác định theo chu kỳ 10 Thiên Can và 12 Địa Chi. Ngày âm không thể suy ra chỉ bằng cách cộng trừ số ngày cố định.",
  seoSections: [
    { heading: "Tra cứu ngày âm dương Việt Nam", content: "Nhiều dịp trong năm được gia đình và cộng đồng Việt Nam theo dõi theo lịch âm, như ngày giỗ, lễ Tết, rằm hay mùng một. Công cụ Vextor giúp đổi ngày dương sang ngày âm và tra chiều ngược lại để bạn đối chiếu lịch hẹn, ngày kỷ niệm hoặc kế hoạch cá nhân. Chọn ngày cần xem, hệ thống trả kết quả cùng thứ trong tuần và thông tin Can Chi theo lịch. Bạn cũng có thể dùng lựa chọn hôm nay để tra nhanh mà không cần tìm lịch giấy. Lịch âm Việt Nam là lịch âm dương, có các tháng 29 hoặc 30 ngày và có năm xuất hiện tháng nhuận. Vì thế, ngày âm tương ứng thay đổi theo từng năm; không nên dùng quy tắc cố định kiểu ngày dương trừ một số ngày. Công cụ chuyển đổi tự động giúp tiết kiệm thời gian khi cần tra nhiều mốc ngày, nhưng với nghi lễ quan trọng, bạn nên kiểm tra lại lịch gia đình hoặc nguồn lịch đáng tin cậy." },
    { heading: "Hiểu tháng nhuận và Can Chi", content: "Tháng nhuận được thêm vào một số năm để giữ các tháng âm lịch tương đối phù hợp với mùa trong năm dương lịch. Một ngày thuộc tháng nhuận cần được phân biệt với tháng cùng tên không nhuận; bỏ qua dấu hiệu này có thể dẫn tới quy đổi sai. Khi chuyển từ âm lịch sang dương lịch, hãy nhập đúng năm, tháng, ngày và bật lựa chọn tháng nhuận nếu ngày cần tìm thuộc tháng đó. Can Chi sử dụng vòng lặp Thiên Can và Địa Chi để gọi tên năm, tháng, ngày theo hệ thống truyền thống. Phần thông tin này hữu ích khi đọc lịch hoặc ghi chú ngày âm, nhưng không phải dự báo hay căn cứ khoa học để quyết định sự kiện. Lịch âm Vextor tính theo giờ Việt Nam UTC+7, nên người ở múi giờ khác có thể thấy ngày lịch thay đổi quanh thời điểm giao ngày. Hãy chọn múi giờ phù hợp với nơi diễn ra sự kiện nếu đang ở nước ngoài." },
    { heading: "Dùng kết quả cho kế hoạch thực tế", content: "Bạn có thể dùng bộ đổi lịch để kiểm tra ngày âm của một ngày sinh, tìm ngày dương tương ứng với lịch giỗ, hoặc đếm khoảng cách tới Tết và các mốc cá nhân. Kết quả được tạo ngay trong trình duyệt, không cần gửi thông tin ngày tháng lên máy chủ. Nếu nhập ngày không tồn tại trong tháng âm đã chọn, ví dụ ngày 30 ở tháng chỉ có 29 ngày, công cụ sẽ báo để bạn điều chỉnh. Hãy lưu cả ngày dương lẫn ngày âm trong lời mời hoặc lịch hẹn nhằm tránh nhầm lẫn, nhất là khi khách mời ở quốc gia khác. Vextor cung cấp cách tra cứu nhanh trên điện thoại và máy tính; thông tin mang tính tiện ích, không thay thế lịch pháp chính thức trong các thủ tục hoặc quy định có yêu cầu cụ thể. Với ngày lễ truyền thống quan trọng, đối chiếu thêm lịch in hoặc nguồn được gia đình sử dụng lâu nay là lựa chọn thận trọng." },
  ],
  faq: [
    {
      q: "Thuật toán đổi lịch có chuẩn múi giờ Việt Nam không?",
      a: "Có. Công cụ tính theo múi giờ UTC+7 của Việt Nam và xử lý đầy đủ cả các năm có tháng nhuận âm lịch.",
    },
    {
      q: "Khi đổi Âm lịch sang Dương lịch, nếu năm không có tháng nhuận thì sao?",
      a: "Nếu bạn tích chọn Tháng nhuận ở một tháng không nhuận trong năm đó, hệ thống sẽ báo để bạn bỏ tích và xem ngày đúng.",
    },
    { q: "Ngày âm có thay đổi theo múi giờ không?", a: "Có thể, nhất là quanh thời điểm chuyển ngày. Công cụ dùng múi giờ Việt Nam UTC+7; khi ở nước ngoài, hãy lưu ý ngày tại địa phương có thể khác." },
  ],
};
