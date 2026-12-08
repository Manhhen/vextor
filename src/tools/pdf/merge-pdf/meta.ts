import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "merge-pdf",
  name: "Ghép nhiều file PDF",
  shortDesc:
    "Ghép nhiều tài liệu PDF thành một file theo thứ tự bạn chọn, ngay trên trình duyệt.",
  category: "pdf",
  keywords: ["ghép pdf", "nối file pdf", "gộp tài liệu pdf", "merge pdf"],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn hoặc kéo thả các file PDF cần ghép.",
    "Sắp xếp thứ tự bằng nút Lên và Xuống, rồi đặt tên file kết quả.",
    "Nhấn Ghép file PDF để tải tài liệu đã gộp về máy.",
  ],
  faq: [
    {
      q: "File PDF của tôi có được tải lên máy chủ không?",
      a: "Không. Việc đọc và ghép PDF được thực hiện trực tiếp trong trình duyệt trên thiết bị của bạn.",
    },
  ],
};
