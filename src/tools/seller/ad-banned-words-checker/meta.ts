import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "ad-banned-words-checker",
  name: "Kiểm tra Từ cấm Quảng cáo Facebook & TikTok",
  shortDesc:
    "Rà soát caption và kịch bản bán hàng, đánh dấu cụm từ rủi ro, gợi ý cách diễn đạt thận trọng hơn trước khi đăng quảng cáo.",
  category: "seller",
  keywords: [
    "kiểm tra từ cấm quảng cáo Facebook",
    "từ vi phạm TikTok Ads",
    "quét từ nhạy cảm quảng cáo",
    "kiểm tra caption bán hàng",
    "gợi ý sửa nội dung quảng cáo",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn Facebook Ads, TikTok Ads / TikTok Shop hoặc Tất cả nền tảng.",
    "Dán caption, nội dung quảng cáo hoặc kịch bản bán hàng; có thể bấm Dữ liệu mẫu để thử.",
    "Xem các cụm từ được tô màu, thay từng cụm bằng gợi ý hoặc sao chép bản đã sửa.",
  ],
  formulaNote:
    "Điểm an toàn là chỉ số tham khảo do công cụ tự tính dựa trên số cụm từ nhận diện được và mức rủi ro của chúng. Đây không phải điểm chấm chính thức hay bảo đảm quảng cáo được duyệt; chính sách nền tảng và ngữ cảnh luôn có thể thay đổi kết quả.",
  seoSections: [
    {
      heading: "Rà soát nội dung quảng cáo trước khi đăng",
      content:
        "Công cụ kiểm tra từ cấm quảng cáo Facebook và TikTok giúp người bán rà lại caption, nội dung trang đích được trích dẫn, lời thoại video hoặc kịch bản livestream trước khi đưa vào chiến dịch. Chọn nền tảng phù hợp để giới hạn các gợi ý theo ngữ cảnh, hoặc chọn Tất cả khi nội dung sẽ được tái sử dụng ở nhiều kênh. Bộ từ khóa được chia thành hai mức: đỏ dành cho tuyên bố tuyệt đối, phóng đại hoặc nội dung nhạy cảm có thể làm tăng rủi ro; vàng dành cho lời kêu gọi, chuyển hướng hay cách diễn đạt cần cân nhắc. Các cụm bị nhận diện được tô ngay trong bản xem trước để bạn nhanh chóng hiểu chúng xuất hiện ở đâu. Công cụ chạy trên trình duyệt, không yêu cầu tải nội dung lên dịch vụ xử lý bên ngoài.\n\nViệc phát hiện từ khóa không thay thế quy trình xét duyệt của Facebook, TikTok hay TikTok Shop. Một từ có thể hợp lệ trong bài viết mang tính thông tin nhưng lại gây hiểu nhầm trong quảng cáo sản phẩm; ngược lại, nội dung không có từ nào trong danh sách vẫn có thể vi phạm do hình ảnh, đối tượng nhắm mục tiêu, tuyên bố ngụ ý, trang đích hoặc các yếu tố khác. Vì vậy, hãy xem kết quả như danh sách điểm cần biên tập, đọc lại toàn bộ thông điệp và đối chiếu chính sách đang áp dụng cho ngành hàng của bạn. Đặc biệt thận trọng với tuyên bố về sức khỏe, mỹ phẩm, giảm cân, tài chính, thu nhập và cam kết kết quả.\n\nMỗi kết quả có mức rủi ro và gợi ý diễn đạt thay thế theo hướng mô tả tính năng, trải nghiệm hoặc thông tin có thể kiểm chứng. Bạn có thể thay từng cụm ngay trong nội dung rồi xem bản đã chỉnh sửa, hoặc sao chép toàn bộ để tiếp tục làm việc trong trình quản lý quảng cáo. Gợi ý chỉ là điểm khởi đầu: hãy bảo đảm câu mới chính xác, có căn cứ, phù hợp sản phẩm và không tạo ra một lời hứa tương tự bằng từ ngữ khác. Điểm an toàn từ 0 đến 100 được tính nội bộ theo số lượng và mức rủi ro của cụm từ tìm thấy; điểm cao không đồng nghĩa nội dung chắc chắn được duyệt. Hãy kiểm tra phiên bản chính sách hiện hành và xin tư vấn chuyên môn khi quảng cáo thuộc lĩnh vực được quản lý.\n\nĐể có bản rà soát tốt, hãy dán đoạn văn hoàn chỉnh, giữ nguyên dấu câu và chọn đúng nền tảng. Bấm dữ liệu mẫu để làm quen cách tô màu, sau đó thay bằng nội dung thật và xem lại cả các câu liền kề quanh mỗi cụm. Từ điển được thiết kế để hỗ trợ tiếng Việt và một số cách viết phổ biến, nhưng không thể bao quát mọi biến thể, tiếng lóng, hình ảnh chữ hoặc ngôn ngữ khác. Hãy dùng kết quả như một bước kiểm tra biên tập nhanh trước khi xuất bản, kết hợp với thông tin sản phẩm minh bạch và quy trình duyệt nội bộ của doanh nghiệp.",
    },
  ],
  faq: [
    {
      q: "Điểm an toàn có đảm bảo quảng cáo được duyệt không?",
      a: "Không. Điểm chỉ phản ánh các cụm từ công cụ nhận diện được; quyết định duyệt còn phụ thuộc ngữ cảnh, hình ảnh, trang đích, đối tượng và chính sách hiện hành.",
    },
    {
      q: "Nội dung của tôi có được tải lên máy chủ không?",
      a: "Không. Việc dò từ khóa và tạo bản xem trước diễn ra ngay trên trình duyệt của bạn.",
    },
    {
      q: "Vì sao có từ bị đánh dấu dù tôi dùng theo nghĩa thông tin?",
      a: "Công cụ tìm cụm từ theo danh sách nên chưa hiểu đầy đủ ngữ cảnh. Hãy đọc câu xung quanh và tự quyết định cách biên tập phù hợp.",
    },
  ],
};
