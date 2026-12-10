import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "days-between-dates",
  name: "Đếm số ngày giữa hai ngày và tính ngày làm việc",
  shortDesc: "Tính số ngày, tuần, tháng và ngày làm việc giữa hai mốc. Cộng hoặc trừ ngày theo lịch hay theo lịch làm việc từ thứ Hai đến thứ Sáu.",
  category: "calendar",
  keywords: [
    "đếm số ngày giữa hai ngày",
    "tính ngày làm việc",
    "cộng trừ ngày",
    "tính khoảng cách ngày"
  ],
  badge: "Mới",
  clientOnly: true,
  relatedSlugs: [
    "lunar-solar-converter",
    "pomodoro-white-noise"
  ],
  howTo: [
    "Chọn ngày bắt đầu và ngày kết thúc.",
    "Bấm Tính khoảng cách để xem ngày lịch, ngày làm việc, tuần và tháng.",
    "Dùng phần Cộng hoặc trừ ngày để tìm một mốc mới."
  ],
  formulaNote: "Khoảng cách tính từ mốc sớm hơn đến mốc muộn hơn theo lịch Gregorian, bỏ qua ngày đầu. Ngày làm việc được đếm từ thứ Hai đến thứ Sáu. Khi mốc tương ứng trong tháng đích không tồn tại, công cụ lấy ngày cuối tháng.",
  seoSections: [
    {
      heading: "Đếm ngày để lên lịch và kiểm tra thời hạn",
      content: "Bạn có thể dùng công cụ để tính số ngày còn lại đến một sự kiện, thời gian giữa hai lần thanh toán hoặc số ngày cần chuẩn bị cho một dự án. Kết quả theo tuần gồm số tuần trọn vẹn và số ngày lẻ. Kết quả theo tháng dùng các mốc của lịch nên phản ánh độ dài khác nhau giữa các tháng."
    },
    {
      heading: "Cộng trừ ngày có tính cuối tuần không?",
      content: "Chế độ ngày lịch đếm cả thứ Bảy và Chủ nhật. Chế độ ngày làm việc bỏ qua hai ngày cuối tuần. Ví dụ, cộng một ngày làm việc từ thứ Sáu sẽ ra thứ Hai kế tiếp. Cả hai chế độ bắt đầu đếm từ ngày liền sau hoặc liền trước mốc bạn chọn."
    }
  ],
  faq: [
    {
      q: "Công cụ có tự loại ngày lễ Việt Nam không?",
      a: "Ngày làm việc ở đây là thứ Hai đến thứ Sáu. Ngày lễ rơi vào các ngày đó vẫn được tính."
    },
    {
      q: "Hai mốc cùng ngày cho kết quả gì?",
      a: "Khoảng cách là 0 ngày. Bạn có thể cộng 1 vào tổng số ngày lịch nếu cần đếm cả hai đầu mốc của một khoảng ngày."
    }
  ]
};
