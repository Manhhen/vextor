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
  seoTitle: string;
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
    seoTitle: "Công cụ văn phòng và kế toán",
    seoIntro:
      "Làm sạch Excel và CSV, sửa lỗi font tiếng Việt, tạo VietQR hàng loạt và soạn mẫu giấy đề nghị thanh toán trên trình duyệt.",
    accentClass: "text-[#7b3f2b] bg-[#f6ebe5] border-[#e7cfc4]",
    badgeClass: "bg-[#f6ebe5] text-[#7b3f2b]",
  },
  {
    id: "finance",
    name: "Tài chính & Lương thuế",
    shortName: "Tài chính",
    description: "Quy đổi ngoại tệ, tính lương Gross-Net & OT, lãi vay mua nhà/xe, lãi kép",
    seoTitle: "Công cụ tính lương, lãi vay và tỷ giá",
    seoIntro:
      "Ước tính lương Gross Net và tiền OT, so sánh lãi vay mua nhà hoặc mua xe và quy đổi ngoại tệ theo tỷ giá tham khảo.",
    accentClass: "text-[#2c5e46] bg-[#ebf3ee] border-[#c8ded1]",
    badgeClass: "bg-[#ebf3ee] text-[#2c5e46]",
  },
  {
    id: "seller",
    name: "Bán hàng & Creator",
    shortName: "Bán hàng",
    description: "Tính giá bán Shopee/TikTok/Lazada, ROAS hòa vốn, kiểm tra từ cấm Ads",
    seoTitle: "Công cụ bán hàng Shopee và TikTok Shop",
    seoIntro:
      "Tính giá bán sau phí sàn Shopee, TikTok Shop hoặc Lazada, ước tính ROAS hòa vốn và rà soát từ ngữ có rủi ro trong quảng cáo.",
    accentClass: "text-[#8f491d] bg-[#faf0e6] border-[#ead3bb]",
    badgeClass: "bg-[#faf0e6] text-[#8f491d]",
  },
  {
    id: "image",
    name: "Ảnh & Đồ họa",
    shortName: "Ảnh",
    description: "Nén ảnh hàng loạt, cắt lưới 3x3, đóng dấu watermark, tạo chữ ký PNG",
    seoTitle: "Công cụ chỉnh sửa ảnh online",
    seoIntro:
      "Nén và đổi kích thước ảnh, chèn watermark hàng loạt, cắt ảnh lưới Facebook hoặc Instagram và tạo ảnh chữ ký PNG.",
    accentClass: "text-[#2d586e] bg-[#ecf3f7] border-[#c9dce6]",
    badgeClass: "bg-[#ecf3f7] text-[#2d586e]",
  },
  {
    id: "pdf",
    name: "PDF & Tài liệu",
    shortName: "PDF",
    description: "Ghép file, tách trang, xoay/xóa trang, ảnh sang PDF bảo mật trên máy",
    seoTitle: "Công cụ ghép và tách file PDF online",
    seoIntro:
      "Ghép nhiều tài liệu thành một file PDF hoặc trích xuất các trang cần dùng. Các tiện ích xử lý tài liệu ngay trên trình duyệt.",
    accentClass: "text-[#8a3434] bg-[#f9eceb] border-[#e8cac8]",
    badgeClass: "bg-[#f9eceb] text-[#8a3434]",
  },
  {
    id: "text-data",
    name: "Văn bản & Dữ liệu",
    shortName: "Văn bản",
    description: "Bỏ dấu tiếng Việt, đọc số thành chữ, tạo QR, CSV ↔ JSON, so sánh văn bản",
    seoTitle: "Công cụ xử lý văn bản và dữ liệu",
    seoIntro:
      "Bỏ dấu tiếng Việt, đọc số tiền thành chữ, tạo mã QR cho Wi-Fi hoặc chuyển khoản và chuyển đổi dữ liệu JSON, CSV, Excel.",
    accentClass: "text-[#4a4775] bg-[#efeff6] border-[#d4d3e6]",
    badgeClass: "bg-[#efeff6] text-[#4a4775]",
  },
  {
    id: "dev",
    name: "Kỹ thuật & Mock Data",
    shortName: "Kỹ thuật",
    description: "JSON formatter, Mock Data Việt Nam, Regex, Base64, JWT, mật khẩu",
    seoTitle: "Công cụ lập trình và dữ liệu giả lập",
    seoIntro:
      "Định dạng JSON, so sánh văn bản hoặc mã nguồn và tạo dữ liệu giả lập Việt Nam để kiểm thử API, giao diện và cơ sở dữ liệu.",
    accentClass: "text-[#3f3c38] bg-[#f0ede6] border-[#dad4c9]",
    badgeClass: "bg-[#f0ede6] text-[#3f3c38]",
  },
  {
    id: "calendar",
    name: "Lịch & Tập trung",
    shortName: "Lịch & Giờ",
    description: "Đổi ngày âm dương, đếm ngày làm việc, Pomodoro & tiếng ồn trắng",
    seoTitle: "Lịch âm dương và đồng hồ Pomodoro",
    seoIntro:
      "Đổi ngày âm dương theo lịch Việt Nam, tra Can Chi, đếm ngày đến Tết hoặc hẹn giờ tập trung với Pomodoro và tiếng ồn trắng.",
    accentClass: "text-[#805517] bg-[#f9f2e4] border-[#e7d6b5]",
    badgeClass: "bg-[#f9f2e4] text-[#805517]",
  },
  {
    id: "life",
    name: "Đời sống & Tương tác",
    shortName: "Đời sống",
    description: "Vòng quay may mắn, chia tiền nhóm, tính BMI/TDEE, điểm GPA, tiền điện",
    seoTitle: "Tiện ích đời sống và học tập online",
    seoIntro:
      "Tạo vòng quay may mắn, chia tiền nhóm, tính điểm GPA hoặc ước tính BMI và lượng calo duy trì theo mức vận động.",
    accentClass: "text-[#275e5a] bg-[#eaf4f2] border-[#c4dfdb]",
    badgeClass: "bg-[#eaf4f2] text-[#275e5a]",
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
  relatedSlugs?: string[];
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
