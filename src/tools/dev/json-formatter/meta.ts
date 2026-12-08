import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "json-formatter",
  name: "Định dạng & Kiểm tra lỗi JSON",
  shortDesc:
    "Làm đẹp, thu gọn, sắp xếp khóa và kiểm tra cú pháp JSON ngay trên trình duyệt.",
  category: "dev",
  keywords: ["json formatter", "định dạng json", "kiểm tra lỗi json", "minify json", "sắp xếp key json"],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Dán JSON vào ô nhập liệu hoặc chọn Dữ liệu mẫu để thử nhanh.",
    "Chọn Làm đẹp, Thu gọn hoặc Sắp xếp key A-Z để xử lý JSON.",
    "Sao chép kết quả hoặc tải xuống tệp .json.",
  ],
  faq: [
    {
      q: "JSON của tôi có được gửi lên máy chủ không?",
      a: "Không. Công cụ xử lý dữ liệu trực tiếp trong trình duyệt của bạn.",
    },
  ],
};
