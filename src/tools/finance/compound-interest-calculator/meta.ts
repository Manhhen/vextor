import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "compound-interest-calculator",
  name: "Tính lãi kép và tiền góp hằng tháng",
  shortDesc: "Ước tính số dư, tổng vốn góp và tiền lãi theo năm. Nhập vốn ban đầu, khoản góp hằng tháng, lãi suất năm và kỳ ghép lãi.",
  category: "finance",
  keywords: [
    "tính lãi kép",
    "công cụ tính lãi kép",
    "tính tiết kiệm góp hàng tháng",
    "lãi kép hàng tháng"
  ],
  badge: "Mới",
  clientOnly: true,
  relatedSlugs: [
    "percentage-calculator",
    "home-car-loan-comparison"
  ],
  howTo: [
    "Nhập vốn ban đầu và số tiền dự định góp mỗi tháng.",
    "Chọn thời gian, lãi suất năm và kỳ ghép lãi.",
    "Bấm Tính lãi kép để xem tổng vốn, tiền lãi và số dư từng năm."
  ],
  formulaNote: "Lãi suất danh nghĩa năm được quy về lãi suất tháng tương đương bằng (1 + r/k)^(k/12) − 1, với k là số kỳ ghép lãi mỗi năm. Công cụ tính lãi trên số dư đầu tháng rồi cộng khoản góp vào cuối tháng.",
  seoSections: [
    {
      heading: "Lãi kép hoạt động như thế nào?",
      content: "Khi phần lãi được giữ lại, số dư mới trở thành cơ sở tính lãi cho kỳ sau. Chẳng hạn, 10 triệu đồng với lãi suất 10% và ghép lãi theo năm, không có khoản góp thêm, sẽ thành 11 triệu đồng sau năm đầu và 12,1 triệu đồng sau năm thứ hai."
    },
    {
      heading: "Đọc bảng vốn góp và số dư theo năm",
      content: "Tổng vốn góp gồm vốn ban đầu và các khoản góp hằng tháng đã nhập. Tiền lãi là phần chênh giữa số dư và tổng vốn góp. Thử giữ nguyên thời gian rồi đổi khoản góp để so sánh hai kế hoạch. Công cụ giả định lãi suất cố định và chưa trừ thuế, phí hoặc lạm phát."
    }
  ],
  faq: [
    {
      q: "Nếu không góp thêm mỗi tháng thì sao?",
      a: "Nhập 0 đồng vào ô khoản góp. Số dư sẽ chỉ tăng theo vốn ban đầu, lãi suất và kỳ ghép lãi đã chọn."
    },
    {
      q: "Góp vào đầu tháng có cho cùng kết quả không?",
      a: "Góp đầu tháng có thể tạo thêm một tháng tiền lãi cho mỗi khoản góp. Công cụ này giả định góp vào cuối tháng."
    }
  ]
};
