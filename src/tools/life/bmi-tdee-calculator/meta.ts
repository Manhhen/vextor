import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "bmi-tdee-calculator",
  name: "Tính BMI, BMR và TDEE",
  shortDesc:
    "Tính chỉ số khối cơ thể BMI, mức chuyển hóa cơ bản BMR và calo duy trì TDEE theo chiều cao, cân nặng, tuổi và mức vận động.",
  category: "life",
  keywords: [
    "tính BMI",
    "tính BMR",
    "tính TDEE",
    "calo giảm cân",
    "cân nặng lý tưởng",
    "chia macro",
    "tính calo mỗi ngày", "calo duy trì cân nặng", "tính calo giảm cân", "cách tính BMI online", "TDEE là gì", "tính BMR nữ", "tính BMR nam", "vextor", "tính BMI TDEE Vextor",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn giới tính, nhập tuổi, chiều cao và cân nặng.",
    "Chọn mức độ vận động hằng ngày của bạn.",
    "Xem BMI, calo duy trì và bảng calo theo mục tiêu.",
  ],
  formulaNote: "BMI = cân nặng (kg) / chiều cao² (m²). BMR ước tính năng lượng cơ thể tiêu hao khi nghỉ bằng công thức dựa trên giới tính, tuổi, chiều cao và cân nặng; TDEE = BMR × hệ số hoạt động. Calo theo mục tiêu và macro là ước lượng tổng quát, không phải chẩn đoán hoặc tư vấn y tế cá nhân.",
  seoSections: [
    { heading: "Hiểu các chỉ số BMI, BMR và TDEE", content: "BMI, BMR và TDEE trả lời những câu hỏi khác nhau về cân nặng và năng lượng. BMI so sánh cân nặng với bình phương chiều cao để đưa ra chỉ số sàng lọc; nó không đo trực tiếp tỷ lệ mỡ và có thể không phù hợp với vận động viên, người đang mang thai hoặc một số nhóm tuổi. BMR ước tính lượng năng lượng cơ thể cần khi nghỉ ngơi, còn TDEE tính thêm mức vận động trong ngày. Công cụ Vextor nhận tuổi, giới tính, chiều cao, cân nặng và mức hoạt động để tạo các con số tham khảo nhanh. Nhập số đo nhất quán, chọn mức vận động sát với thói quen trung bình trong tuần và đọc kết quả như điểm bắt đầu để theo dõi. BMI có thể được đối chiếu theo ngưỡng WHO hoặc ngưỡng tham khảo cho người châu Á; phân loại không thể thay thế đánh giá sức khỏe tổng thể. Nếu cân nặng thay đổi nhanh hoặc có bệnh nền, hãy trao đổi với chuyên gia y tế." },
    { heading: "Ước tính calo duy trì và mục tiêu", content: "TDEE thường được ước tính bằng cách nhân BMR với hệ số hoạt động. Hệ số này mô tả mức vận động tổng quan, không đo chính xác từng buổi tập hay công việc hằng ngày. Từ mức calo duy trì, công cụ có thể minh họa lượng năng lượng thấp hoặc cao hơn cho mục tiêu giảm hay tăng cân. Đây chỉ là phép ước lượng: nhu cầu thật chịu ảnh hưởng bởi cơ địa, giấc ngủ, thành phần cơ thể, thuốc và lịch vận động. Hãy theo dõi cân nặng và cảm nhận trong vài tuần rồi điều chỉnh từ từ thay vì thay đổi đột ngột. Phân chia protein, carbohydrate và chất béo thành macro giúp lập kế hoạch bữa ăn, nhưng tỷ lệ phù hợp khác nhau theo sức khỏe và sở thích. Bộ tính BMI TDEE Vextor không kê thực đơn và không đưa ra điều trị; kết quả có ích nhất khi được kết hợp với thói quen ăn uống cân bằng và vận động đều đặn." },
    { heading: "Dùng kết quả an toàn và thực tế", content: "Bạn có thể dùng phép tính để so sánh các kịch bản, chẳng hạn mức hoạt động nhẹ và trung bình, hoặc lưu lại chỉ số theo thời gian. Đo chiều cao và cân nặng đúng đơn vị giúp tránh sai lệch lớn; nếu nhập cân nặng theo pound vào ô kilogram, kết quả sẽ không có ý nghĩa. BMI được tính từ cân nặng chia cho bình phương chiều cao tính bằng mét. BMR dùng công thức dựa trên đặc điểm cơ thể, còn TDEE nhân với hệ số hoạt động đã chọn. Công cụ Vextor tính ngay trong trình duyệt và không cần gửi thông tin sức khỏe lên máy chủ. Số liệu chỉ để tham khảo chung, không dùng để chẩn đoán suy dinh dưỡng, béo phì hay bệnh lý chuyển hóa. Trẻ em, người mang thai, người cao tuổi hoặc người có tiền sử rối loạn ăn uống nên tìm hướng dẫn chuyên môn thay vì áp dụng mục tiêu calo chung." },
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
