import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "ecommerce-price-calculator",
  name: "Tính giá bán sau phí sàn Shopee, TikTok, Lazada",
  shortDesc:
    "Tính giá hòa vốn và giá bán có lãi trên Shopee, TikTok Shop hoặc Lazada theo giá vốn, phí sàn, thuế và tỷ lệ hoàn đơn.",
  category: "seller",
  keywords: ["tính giá bán Shopee", "phí sàn thương mại điện tử", "giá bán hòa vốn", "tính lãi bán hàng online"],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn sàn để điền mức phí tham khảo, rồi kiểm tra và chỉnh theo tài khoản của bạn.",
    "Nhập giá vốn, chi phí đóng gói và lợi nhuận mục tiêu theo số tiền hoặc phần trăm giá vốn.",
    "Xem giá bán tối thiểu, các khoản khấu trừ và tham khảo giá niêm yết trước mã giảm giá.",
  ],
  formulaNote:
    "Giá bán tối thiểu = (giá vốn + đóng gói/nhân công + lợi nhuận mục tiêu) ÷ (1 − tổng tỷ lệ phí). Công cụ coi phí sàn, thanh toán, chương trình, affiliate, thuế và dự phòng hoàn đơn là các tỷ lệ tính trên giá bán; đây là mô hình ước tính, hãy đối chiếu biểu phí và cách tính thực tế của từng sàn.",
  seoSections: [
    {
      heading: "Vì sao doanh thu cao vẫn có thể lỗ?",
      content:
        "Khi bán trên Shopee, TikTok Shop hay Lazada, giá khách nhìn thấy không phải số tiền người bán giữ lại. Từ khoản thanh toán có thể bị trừ phí cố định theo ngành hàng, phí xử lý thanh toán, phí tham gia chương trình vận chuyển hoặc voucher, hoa hồng affiliate và nghĩa vụ thuế. Ngoài ra còn có giá nhập, vật liệu đóng gói, công chuẩn bị đơn, quảng cáo và tổn thất khi khách đổi ý hoặc hoàn hàng. Nếu chỉ cộng một khoản lãi vào giá vốn rồi đăng bán, tổng các khoản trừ theo phần trăm trên giá bán có thể ăn hết phần lãi đó. Điều này thường bị bỏ sót vì các mức phí được hiển thị ở nhiều nơi và có thể thay đổi theo chương trình, ngành hàng hoặc trạng thái shop.",
    },
    {
      heading: "Cách tính ngược giá bán tối thiểu",
      content:
        "Để đặt giá có căn cứ, trước tiên cộng giá vốn, chi phí đóng gói/nhân công và lợi nhuận mong muốn. Sau đó chia tổng này cho phần giá còn lại sau phí: một trừ tổng tỷ lệ phí. Ví dụ, nếu tổng chi phí và lãi mục tiêu là 100.000 đồng, tổng tỷ lệ khấu trừ 15%, giá cần thu xấp xỉ 117.647 đồng, vì 15% của giá bán sẽ bị khấu trừ. Cộng thêm phí vào 100.000 đồng sẽ cho kết quả thấp hơn và không đạt lãi mục tiêu. Người bán có thể đặt mục tiêu lợi nhuận thành số tiền cụ thể hoặc phần trăm của giá vốn. Công cụ này tính thuế hộ kinh doanh mặc định 1,5% và cho phép chỉnh từng khoản, kể cả tỷ lệ hoàn đơn dự kiến, để mô phỏng hoạt động của shop.",
    },
    {
      heading: "Dùng giá đề xuất để tránh lỗ ngầm",
      content:
        "Giá đề xuất là mức tối thiểu trước khi tạo mã giảm giá, chưa tính ngân sách quảng cáo, chi phí thuê kho, thất thoát tồn kho hay chi phí cố định khác trừ khi bạn đã đưa chúng vào phần đóng gói/nhân công. Bảng phân tích giúp nhìn thấy số tiền ước tính bị trừ ở từng khoản và phần lãi ròng còn lại. Nên kiểm tra biểu phí mới nhất trong kênh người bán, chọn đúng mức phí áp dụng cho sản phẩm và cập nhật lại khi tham gia thêm chương trình. Tỷ lệ hoàn đơn được đưa vào như một khoản dự phòng phần trăm trên doanh thu để việc lập giá thận trọng hơn; chi phí thực tế của đơn hoàn có thể khác tùy tình huống. Sau khi có giá sàn, hãy cân nhắc giá niêm yết cao hơn để có chỗ cho mã giảm giá, nhưng vẫn so sánh với giá thị trường và sức mua của khách.",
    },
  ],
  faq: [
    { q: "Các mức phí mặc định có phải biểu phí chính thức không?", a: "Không. Đây là mức tham khảo để bắt đầu tính; biểu phí thay đổi theo ngành hàng, chương trình và chính sách từng sàn. Hãy kiểm tra trong kênh người bán và tự chỉnh các tỷ lệ." },
    { q: "Lợi nhuận theo % được tính trên cơ sở nào?", a: "Phần trăm lợi nhuận được tính trên giá vốn, sau đó cộng vào giá vốn và chi phí đóng gói trước khi giải ngược giá bán." },
    { q: "Giá niêm yết gợi ý đã gồm mã giảm giá chưa?", a: "Chưa. Giá niêm yết gợi ý tạo khoảng đệm 10% phía trên giá tối thiểu để tham khảo trước mã giảm giá; bạn có thể đổi mức đệm." },
  ],
};
