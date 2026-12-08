import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "number-to-words-vn",
  name: "Đọc số tiền thành chữ",
  shortDesc:
    "Chuyển số nguyên và số thập phân lớn thành chữ tiếng Việt hoặc tiếng Anh, tiện điền hợp đồng và hóa đơn.",
  category: "text-data",
  keywords: ["đọc số thành chữ", "số tiền thành chữ", "number to words", "đọc số tiếng Anh", "viết số tiền"],
  clientOnly: true,
  howTo: [
    "Nhập số nguyên hoặc số thập phân, hoặc chọn một số mẫu.",
    "Chọn cách đọc tiếng Việt và đơn vị tiền tệ nếu cần.",
    "Sao chép kết quả tiếng Việt hoặc tiếng Anh để sử dụng.",
  ],
  faq: [
    {
      q: "Công cụ hỗ trợ số lớn đến đâu?",
      a: "Công cụ đọc chính xác số nguyên đến hàng triệu tỷ và phần thập phân mà không làm tròn.",
    },
    {
      q: "Số tôi nhập có được gửi lên máy chủ không?",
      a: "Không. Việc chuyển đổi được thực hiện ngay trên trình duyệt của bạn.",
    },
  ],
};
