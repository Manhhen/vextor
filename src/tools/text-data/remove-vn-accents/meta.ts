import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "remove-vn-accents",
  name: "Bỏ dấu tiếng Việt & Đổi kiểu chữ",
  shortDesc:
    "Xóa dấu tiếng Việt (kể cả chữ đ/Đ), chuyển sang URL slug SEO, IN HOA, chữ thường, viết hoa đầu từ và đếm số từ tức thì.",
  category: "text-data",
  keywords: [
    "bỏ dấu tiếng việt",
    "xóa dấu tiếng việt online",
    "tạo slug tiếng việt",
    "đổi chữ hoa chữ thường",
    "đếm số từ tiếng việt",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Dán đoạn văn bản tiếng Việt vào ô bên trái (hoặc bấm Dùng dữ liệu mẫu).",
    "Chọn chế độ chuyển đổi: Bỏ dấu, Tạo URL Slug, IN HOA, Viết Hoa Đầu Từ...",
    "Nhấn Sao chép kết quả để dùng ngay.",
  ],
};
