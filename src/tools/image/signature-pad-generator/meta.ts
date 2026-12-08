import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "signature-pad-generator",
  name: "Tạo chữ ký điện tử online",
  shortDesc:
    "Vẽ chữ ký hoặc tạo chữ ký theo tên, tùy chỉnh màu mực và tải ảnh PNG nền trong suốt.",
  category: "image",
  keywords: [
    "tạo chữ ký điện tử",
    "chữ ký online",
    "vẽ chữ ký",
    "chữ ký png nền trong suốt",
    "tạo chữ ký theo tên",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn Vẽ tay để tự ký hoặc Tạo theo tên để tạo chữ ký nhanh.",
    "Chọn màu mực, độ dày nét hoặc phong cách chữ ký theo ý bạn.",
    "Tải PNG nền trong suốt để chèn vào tài liệu.",
  ],
  faq: [
    {
      q: "Ảnh chữ ký tải xuống có nền trong suốt không?",
      a: "Có. Ảnh PNG giữ nền trong suốt và được tự cắt gọn quanh nét chữ ký.",
    },
    {
      q: "Chữ ký có được tải lên máy chủ không?",
      a: "Không. Chữ ký được tạo và xử lý ngay trên trình duyệt của bạn.",
    },
  ],
};
