import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "currency-converter",
  name: "Quy đổi ngoại tệ",
  shortDesc:
    "Đổi nhanh VND, USD, EUR, JPY, KRW, CNY và nhiều ngoại tệ phổ biến theo tỷ giá tham khảo mới nhất hoặc tỷ giá tự nhập.",
  category: "finance",
  keywords: [
    "quy đổi ngoại tệ",
    "đổi tiền usd sang vnd",
    "tỷ giá ngoại tệ hôm nay",
    "chuyển đổi tiền tệ",
    "đổi yên nhật sang tiền việt",
  ],
  badge: "Phổ biến",
  clientOnly: true,
  howTo: [
    "Nhập số tiền cần quy đổi hoặc chọn nhanh các mốc gợi ý.",
    "Chọn loại tiền nguồn và tiền đích (nhấn nút đảo chiều để đổi nhanh 2 chiều).",
    "Nếu muốn tính sát theo ngân hàng hoặc tiệm vàng, bật mục Tự nhập tỷ giá.",
  ],
  faq: [
    {
      q: "Tỷ giá được lấy từ đâu?",
      a: "Công cụ tự tải tỷ giá quốc tế tham khảo theo thời gian thực khi mở trang, kèm tỷ giá dự phòng nếu mất mạng. Bạn có thể tự sửa tỷ giá theo ngân hàng đang giao dịch.",
    },
    {
      q: "Dữ liệu nhập có bị lưu lại không?",
      a: "Không. Toàn bộ phép tính chạy ngay trên trình duyệt của bạn.",
    },
  ],
};
