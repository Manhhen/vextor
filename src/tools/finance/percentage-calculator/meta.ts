import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "percentage-calculator",
  name: "Tính phần trăm, tăng giảm và giảm giá",
  shortDesc: "Tính phần trăm của một số, tỷ lệ hai số, phần trăm tăng giảm hoặc giá sau chiết khấu. Có giá trị mẫu và công thức đi kèm.",
  category: "finance",
  keywords: [
    "tính phần trăm",
    "tính %",
    "tính phần trăm tăng giảm",
    "tính phần trăm giảm giá",
    "tính chiết khấu"
  ],
  badge: "Mới",
  clientOnly: true,
  relatedSlugs: [
    "compound-interest-calculator",
    "ecommerce-price-calculator"
  ],
  howTo: [
    "Chọn phép tính phần trăm bạn cần.",
    "Nhập hai giá trị hoặc thử các số có sẵn.",
    "Bấm Tính phần trăm để xem kết quả và công thức."
  ],
  formulaNote: "Phần trăm của một số = số × tỷ lệ ÷ 100. Tỷ lệ = phần ÷ tổng × 100. Mức thay đổi dùng trị tuyệt đối của giá trị ban đầu làm mốc; giá giảm bằng giá gốc nhân với một trừ tỷ lệ chiết khấu.",
  seoSections: [
    {
      heading: "Tính tỷ lệ phần trăm trong công việc hằng ngày",
      content: "Nếu 42 trong 60 người trả lời khảo sát chọn một phương án, lấy 42 chia 60 rồi nhân 100 để được 70%. Nếu cần biết 15% của 240 là bao nhiêu, chọn phép tính phần trăm của một số để nhận kết quả 36."
    },
    {
      heading: "Tính giá giảm và mức thay đổi",
      content: "Với sản phẩm giá 500.000 đồng giảm 20%, số tiền giảm là 100.000 đồng và giá còn lại là 400.000 đồng. Để so sánh số liệu hai kỳ, dùng phép tính tăng giảm. Mức giảm 20% rồi tăng 20% từ số mới sẽ đưa giá trị về 96% mốc ban đầu vì hai phép tính dùng hai mốc khác nhau."
    }
  ],
  faq: [
    {
      q: "Có tính được phần trăm khi giá trị gốc bằng 0 không?",
      a: "Phép tính tỷ lệ và tăng giảm không xác định khi mẫu số bằng 0. Công cụ sẽ báo để bạn nhập một mốc khác."
    },
    {
      q: "Làm tròn kết quả như thế nào?",
      a: "Kết quả hiển thị tối đa sáu chữ số thập phân. Công cụ tính với giá trị nhập trước khi làm tròn để hiển thị."
    }
  ]
};
