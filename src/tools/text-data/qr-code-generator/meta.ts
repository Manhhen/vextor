import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "qr-code-generator",
  name: "Tạo mã QR & VietQR chuyển khoản",
  shortDesc:
    "Tạo mã QR từ đường dẫn, văn bản, Wi-Fi hoặc thông tin chuyển khoản VietQR; tùy chỉnh và tải ảnh nhanh chóng.",
  category: "text-data",
  keywords: [
    "tạo mã qr",
    "qr code",
    "vietqr",
    "qr chuyển khoản",
    "qr wifi",
    "tạo qr từ link",
  ],
  badge: "Phổ biến",
  clientOnly: true,
  howTo: [
    "Chọn Link / Văn bản, Wi-Fi hoặc VietQR Ngân hàng.",
    "Nhập nội dung hoặc thông tin cần mã hóa; chỉnh màu và kích thước nếu muốn.",
    "Tải mã QR về máy dưới dạng PNG hoặc SVG.",
  ],
  faq: [
    {
      q: "Thông tin có được gửi lên máy chủ không?",
      a: "Mã QR văn bản và Wi-Fi được tạo ngay trên trình duyệt. Ảnh VietQR được tải từ dịch vụ VietQR theo thông tin bạn nhập.",
    },
    {
      q: "Tôi có thể tải mã QR ở định dạng nào?",
      a: "Link / Văn bản và Wi-Fi hỗ trợ tải PNG hoặc SVG. VietQR hỗ trợ tải ảnh PNG từ dịch vụ VietQR.",
    },
  ],
};
