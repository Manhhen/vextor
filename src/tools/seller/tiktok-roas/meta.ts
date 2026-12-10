import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "tiktok-roas",
  name: "Tính ROAS hòa vốn và lãi đơn TikTok Shop",
  shortDesc:
    "Tính ROAS hòa vốn, lợi nhuận mỗi đơn TikTok Shop và chi phí quảng cáo tối đa dựa trên giá vốn, phí sàn và tỷ lệ hoàn đơn.",
  category: "seller",
  relatedSlugs: ["batch-image-watermark", "social-grid-splitter"],
  keywords: [
    "tính roas hòa vốn",
    "tính lãi tiktok shop",
    "công cụ bán hàng tiktok",
    "tính phí sàn tiktok shop",
    "roas bao nhiêu thì hòa vốn", "cách tính roas tiktok ads", "tính lợi nhuận bán hàng tiktok", "chi phí quảng cáo tiktok shop", "tính lãi sau phí sàn", "vextor", "công cụ tính ROAS Vextor",
  ],
  badge: "Nổi bật",
  clientOnly: true,
  howTo: [
    "Nhập giá bán thực tế cho khách, giá nhập hàng và chi phí đóng gói.",
    "Điều chỉnh % phí sàn, phí thanh toán, hoa hồng Affiliate, thuế và tỷ lệ hoàn đơn.",
    "Xem ngay ROAS hòa vốn và CPA tối đa để đặt ngưỡng chạy quảng cáo an toàn.",
  ],
  formulaNote: "Doanh thu ròng mỗi đơn được ước tính sau giá vốn, chi phí vận hành, phí nền tảng, hoa hồng tiếp thị liên kết, thuế và phần hoàn/hủy bạn nhập. ROAS hòa vốn = doanh thu quảng cáo cần đạt / chi phí quảng cáo; CPA tối đa là mức chi quảng cáo không vượt phần lợi nhuận còn lại. Phí sàn thay đổi theo ngành hàng và chương trình, nên hãy nhập số liệu thực tế.",
  seoSections: [
    { heading: "Tính lợi nhuận thật của đơn TikTok Shop", content: "Doanh thu hiển thị trên đơn hàng không đồng nghĩa với lợi nhuận người bán nhận được. Giá vốn, đóng gói, phí nền tảng, thanh toán, hoa hồng Affiliate, thuế, khuyến mãi và đơn hoàn đều có thể làm biên lợi nhuận thay đổi. Công cụ Vextor cho phép nhập các khoản chi phí này để ước tính lãi ròng trên mỗi đơn TikTok Shop. Hãy bắt đầu bằng giá bán khách thực trả và giá vốn, sau đó thêm các tỷ lệ phí áp dụng cho cửa hàng hoặc sản phẩm. Nếu đang chạy mã giảm giá do shop tài trợ, hãy tính phần giảm vào chi phí thay vì giả định doanh thu niêm yết sẽ về đầy đủ. Tỷ lệ hoàn hàng cũng cần được cân nhắc vì một số chi phí vận chuyển, đóng gói hoặc quảng cáo có thể phát sinh dù đơn không hoàn tất. Kết quả giúp so sánh sản phẩm và đặt giới hạn chi phí, nhưng chỉ chính xác khi các đầu vào gần với báo cáo thực tế." },
    { heading: "ROAS hòa vốn và ngân sách quảng cáo", content: "ROAS là tỷ lệ doanh thu được quy cho quảng cáo trên số tiền đã chi cho quảng cáo. ROAS hòa vốn biểu thị mức doanh thu quảng cáo cần tạo ra để bù phần chi phí và lợi nhuận mục tiêu đã xác định. Nếu biên lợi nhuận trước quảng cáo thấp, ngưỡng ROAS cần thiết thường cao hơn; do đó không nên dùng một con số chung cho mọi ngành hàng. Bộ tính Vextor ước lượng CPA tối đa từ khoản lợi nhuận có thể dùng để thu hút một đơn hàng, rồi giúp đối chiếu với chi phí quảng cáo đang chạy. Khi thiết lập chiến dịch, hãy dùng số liệu theo cùng khoảng thời gian và cùng cách ghi nhận doanh thu để so sánh công bằng. ROAS nền tảng có thể tính doanh thu theo cửa sổ quy kết và khác doanh thu đối soát thực nhận. Hãy theo dõi cả lợi nhuận sau hoàn đơn, biên lãi và dòng tiền, thay vì tăng ngân sách chỉ vì một chiến dịch có ROAS bề mặt cao." },
    { heading: "Cập nhật phí và dùng kết quả có trách nhiệm", content: "Mức phí TikTok Shop có thể thay đổi theo loại sản phẩm, chương trình, chính sách và thời điểm. Hãy lấy tỷ lệ từ trang quản trị người bán hoặc sao kê mới nhất, đồng thời phân biệt phí do sàn thu với khoản hỗ trợ từ nền tảng. Nếu có nhiều mức hoa hồng Affiliate, tính riêng từng kịch bản để thấy sản phẩm còn lãi bao nhiêu. Có thể thử thay đổi giá bán, giá vốn hoặc tỷ lệ hoàn để xem biên an toàn trước khi nhập hàng hay chạy quảng cáo. Vextor cung cấp phép tính tham khảo ngay trên trình duyệt; công cụ không kết nối tài khoản TikTok và không thay thế báo cáo tài chính, hóa đơn hoặc tư vấn thuế. Lưu lại giả định sử dụng sẽ giúp nhóm bán hàng hiểu vì sao ngưỡng ROAS được đặt ở một mức cụ thể. Sau chiến dịch, hãy so sánh với dữ liệu đơn đã giao thành công và điều chỉnh mô hình." },
  ],
  faq: [
    { q: "ROAS hòa vốn càng cao có tốt hơn không?", a: "Không. ROAS hòa vốn cao nghĩa là bạn cần doanh thu quảng cáo lớn hơn để bù chi phí; hãy so sánh ROAS thực tế với ngưỡng này." },
    { q: "Phí TikTok Shop trong kết quả có tự cập nhật không?", a: "Bạn cần nhập các tỷ lệ phù hợp với cửa hàng và thời điểm. Hãy kiểm tra biểu phí, hoa hồng và thuế trong trang quản trị người bán." },
  ],
};
