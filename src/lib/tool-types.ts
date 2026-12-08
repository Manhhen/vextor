import type { ComponentType } from "react";

export type ToolCategoryId =
  | "office"
  | "finance"
  | "seller"
  | "image"
  | "pdf"
  | "text-data"
  | "dev"
  | "calendar"
  | "life";

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  shortName: string;
  description: string;
  seoIntro: string;
  accentClass: string;
  badgeClass: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: "office",
    name: "Văn phòng & Kế toán",
    shortName: "Văn phòng",
    description: "Chuẩn hóa Excel VNI/TCVN3, tách họ tên, VietQR hàng loạt, đọc số thành chữ",
    seoIntro:
      "Bộ công cụ chuyên biệt cho dân văn phòng, hành chính nhân sự và kế toán Việt Nam: xử lý dữ liệu Excel/CSV lỗi font, tách họ tên chuẩn tiếng Việt, xuất mã chuyển khoản VietQR hàng loạt và tạo chứng từ nhanh ngay trên trình duyệt.",
    accentClass: "text-blue-700 bg-blue-50 border-blue-200",
    badgeClass: "bg-blue-100 text-blue-800",
  },
  {
    id: "finance",
    name: "Tài chính & Lương thuế",
    shortName: "Tài chính",
    description: "Quy đổi ngoại tệ, tính lương Gross-Net & OT, lãi vay mua nhà/xe, lãi kép",
    seoIntro:
      "Các công cụ tính toán tài chính cá nhân theo quy định và bối cảnh Việt Nam: quy đổi tỷ giá ngoại tệ, tính lương Gross ↔ Net, tiền làm thêm giờ (OT), bảo hiểm, thuế TNCN và bảng dòng tiền trả góp mua nhà, mua xe.",
    accentClass: "text-emerald-700 bg-emerald-50 border-emerald-200",
    badgeClass: "bg-emerald-100 text-emerald-800",
  },
  {
    id: "seller",
    name: "Bán hàng & Creator",
    shortName: "Bán hàng",
    description: "Tính giá bán Shopee/TikTok/Lazada, ROAS hòa vốn, kiểm tra từ cấm Ads",
    seoIntro:
      "Trợ lý đắc lực cho nhà bán hàng online và nhà sáng tạo nội dung: tính giá bán tối thiểu sau phí sàn Shopee/TikTok Shop/Lazada, tính ROAS hòa vốn và quét từ ngữ vi phạm chính sách quảng cáo trước khi chạy Ads.",
    accentClass: "text-orange-700 bg-orange-50 border-orange-200",
    badgeClass: "bg-orange-100 text-orange-800",
  },
  {
    id: "image",
    name: "Ảnh & Đồ họa",
    shortName: "Ảnh",
    description: "Nén ảnh hàng loạt, cắt lưới 3x3, đóng dấu watermark, tạo chữ ký PNG",
    seoIntro:
      "Xử lý ảnh tốc độ cao ngay trên trình duyệt bằng Canvas API: nén dung lượng giữ nét, chuyển sang WebP, cắt ảnh lưới đăng Facebook/Instagram, tạo chữ ký điện tử nền trong suốt và đóng dấu bản quyền hàng loạt.",
    accentClass: "text-sky-700 bg-sky-50 border-sky-200",
    badgeClass: "bg-sky-100 text-sky-800",
  },
  {
    id: "pdf",
    name: "PDF & Tài liệu",
    shortName: "PDF",
    description: "Ghép file, tách trang, xoay/xóa trang, ảnh sang PDF bảo mật trên máy",
    seoIntro:
      "Các tiện ích xử lý PDF chạy hoàn toàn cục bộ trên trình duyệt của bạn, không tải tài liệu nhạy cảm lên máy chủ ngoài: ghép nhiều file, tách trang lẻ và tối ưu hồ sơ trực tuyến.",
    accentClass: "text-rose-700 bg-rose-50 border-rose-200",
    badgeClass: "bg-rose-100 text-rose-800",
  },
  {
    id: "text-data",
    name: "Văn bản & Dữ liệu",
    shortName: "Văn bản",
    description: "Bỏ dấu tiếng Việt, đọc số thành chữ, tạo QR, CSV ↔ JSON, so sánh văn bản",
    seoIntro:
      "Công cụ xử lý văn bản và dữ liệu đa năng hỗ trợ sâu tiếng Việt: bỏ dấu chuẩn chữ đ/Đ, đọc số tiền thành chữ cho hóa đơn hợp đồng, tạo mã QR/VietQR và chuyển đổi định dạng dữ liệu tức thì.",
    accentClass: "text-indigo-700 bg-indigo-50 border-indigo-200",
    badgeClass: "bg-indigo-100 text-indigo-800",
  },
  {
    id: "dev",
    name: "Kỹ thuật & Mock Data",
    shortName: "Kỹ thuật",
    description: "JSON formatter, Mock Data Việt Nam, Regex, Base64, JWT, mật khẩu",
    seoIntro:
      "Bộ đồ nghề gọn nhẹ cho lập trình viên và tester: làm đẹp/kiểm tra lỗi JSON, tạo hàng nghìn dòng dữ liệu giả lập chuẩn định dạng Việt Nam (SĐT, họ tên, 63 tỉnh thành), giải mã JWT và kiểm tra Regex.",
    accentClass: "text-slate-700 bg-slate-100 border-slate-300",
    badgeClass: "bg-slate-200 text-slate-800",
  },
  {
    id: "calendar",
    name: "Lịch & Tập trung",
    shortName: "Lịch & Giờ",
    description: "Đổi ngày âm dương, đếm ngày làm việc, Pomodoro & tiếng ồn trắng",
    seoIntro:
      "Tra cứu lịch âm dương chuẩn múi giờ Việt Nam (UTC+7), xem Can Chi, tính ngày làm việc và không gian làm việc tập trung với đồng hồ Pomodoro kết hợp trộn âm thanh tiếng ồn trắng.",
    accentClass: "text-amber-700 bg-amber-50 border-amber-200",
    badgeClass: "bg-amber-100 text-amber-800",
  },
  {
    id: "life",
    name: "Đời sống & Tương tác",
    shortName: "Đời sống",
    description: "Vòng quay may mắn, chia tiền nhóm, tính BMI/TDEE, điểm GPA, tiền điện",
    seoIntro:
      "Tiện ích thiết thực cho sinh hoạt hằng ngày, lớp học và hội nhóm: vòng quay may mắn livestream/teambuilding, chia tiền nhóm thông minh, tính BMI/TDEE, tính điểm GPA và chi phí sinh hoạt.",
    accentClass: "text-teal-700 bg-teal-50 border-teal-200",
    badgeClass: "bg-teal-100 text-teal-800",
  },
];

export const CATEGORY_MAP: Record<ToolCategoryId, ToolCategory> = Object.fromEntries(
  TOOL_CATEGORIES.map((cat) => [cat.id, cat])
) as Record<ToolCategoryId, ToolCategory>;

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolSeoSection {
  heading: string;
  content: string;
}

export interface ToolMeta {
  slug: string;
  name: string;
  shortDesc: string;
  category: ToolCategoryId;
  keywords: string[];
  badge?: "Mới" | "Phổ biến" | "Nổi bật";
  clientOnly?: boolean;
  howTo?: string[];
  formulaNote?: string;
  seoSections?: ToolSeoSection[];
  faq?: ToolFaq[];
}

export interface ToolProps {
  slug: string;
  onStart: () => void;
  onComplete: () => void;
}

export type ToolComponent = ComponentType<ToolProps>;
