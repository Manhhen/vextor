import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "batch-image-compress",
  name: "Nén & Đổi kích thước ảnh hàng loạt",
  shortDesc:
    "Nén nhiều ảnh JPG, PNG, WebP cùng lúc, thu nhỏ chiều rộng và tải từng ảnh hoặc gói ZIP ngay trên trình duyệt.",
  category: "image",
  keywords: [
    "nén ảnh hàng loạt",
    "giảm dung lượng ảnh",
    "đổi kích thước ảnh",
    "chuyển ảnh webp",
    "compress image",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Thả hoặc chọn các ảnh JPG, PNG, WebP cần xử lý.",
    "Chọn chất lượng, định dạng và chiều rộng tối đa mong muốn.",
    "Bấm Nén ảnh, rồi tải riêng từng ảnh hoặc tải tất cả dạng ZIP.",
  ],
  faq: [
    {
      q: "Ảnh của tôi có được tải lên máy chủ không?",
      a: "Không. Ảnh được xử lý hoàn toàn trong trình duyệt bằng Canvas API.",
    },
    {
      q: "Chất lượng có ảnh hưởng đến mọi định dạng không?",
      a: "Mức chất lượng áp dụng cho JPEG và WebP. PNG là định dạng không mất dữ liệu nên trình duyệt không dùng mức chất lượng khi xuất PNG.",
    },
  ],
};
