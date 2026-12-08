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
  ],
  badge: "Phổ biến",
  clientOnly: true,
  howTo: [
    "Chọn chế độ Dương lịch → Âm lịch hoặc Âm lịch → Dương lịch.",
    "Chọn ngày, tháng, năm cần tra cứu (nhấn Hôm nay để xem ngay hôm nay).",
    "Xem kết quả kèm Can Chi năm/tháng/ngày, thứ trong tuần và số ngày chênh lệch.",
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
  ],
};
