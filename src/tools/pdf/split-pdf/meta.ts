import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "split-pdf",
  name: "Tách & trích xuất trang PDF",
  shortDesc:
    "Trích xuất một khoảng trang thành PDF mới hoặc tách từng trang thành các file riêng trong ZIP ngay trên trình duyệt.",
  category: "pdf",
  keywords: [
    "tách pdf",
    "trích xuất trang pdf",
    "chia file pdf",
    "pdf sang nhiều file",
    "tách trang pdf thành zip",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn hoặc kéo thả file PDF vào khu vực tải lên.",
    "Chọn trích xuất khoảng trang hoặc tách từng trang riêng lẻ.",
    "Tải PDF mới hoặc file ZIP về thiết bị của bạn.",
  ],
  faq: [
    {
      q: "File PDF có được tải lên máy chủ không?",
      a: "Không. Việc đọc, tách trang và tạo file đều diễn ra ngay trên trình duyệt của bạn.",
    },
    {
      q: "Có thể nhập những khoảng trang nào?",
      a: "Bạn có thể nhập trang đơn hoặc nhiều khoảng, ví dụ 1-3, 5, 8-10. Các trang được ghép theo thứ tự tăng dần.",
    },
  ],
};
