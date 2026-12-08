import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "bmi-tdee-calculator",
  name: "Tính BMI, BMR & Calo TDEE",
  shortDesc:
    "Tính chỉ số BMI, mức chuyển hóa cơ bản BMR, calo duy trì TDEE và lượng calo gợi ý theo mục tiêu.",
  category: "life",
  keywords: [
    "tính BMI",
    "tính BMR",
    "tính TDEE",
    "calo giảm cân",
    "cân nặng lý tưởng",
    "chia macro",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn giới tính, nhập tuổi, chiều cao và cân nặng.",
    "Chọn mức độ vận động hằng ngày của bạn.",
    "Xem BMI, calo duy trì và bảng calo theo mục tiêu.",
  ],
  faq: [
    {
      q: "BMI được phân loại theo ngưỡng nào?",
      a: "Công cụ hiển thị phân loại Châu Á và WHO. Ngưỡng Châu Á dùng BMI 23 và 25; WHO dùng 25 và 30 để đánh dấu thừa cân và béo phì.",
    },
    {
      q: "Macro được tính như thế nào?",
      a: "Lượng calo mục tiêu được chia tham khảo theo tỷ lệ 30% protein, 45% carbohydrate và 25% chất béo. Đây là ước tính chung, không thay thế tư vấn dinh dưỡng cá nhân.",
    },
  ],
};
