import type { ComponentType } from "react";

export type ToolCategoryId =
  | "finance"
  | "calendar"
  | "image"
  | "pdf"
  | "text-data"
  | "seller"
  | "dev"
  | "life";

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  shortName: string;
  description: string;
  accentClass: string;
  badgeClass: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: "finance",
    name: "Tài chính & Tiền tệ",
    shortName: "Tài chính",
    description: "Quy đổi ngoại tệ, tính lãi suất, trả góp, thuế thu nhập",
    accentClass: "text-emerald-700 bg-emerald-50 border-emerald-200",
    badgeClass: "bg-emerald-100 text-emerald-800",
  },
  {
    id: "calendar",
    name: "Lịch & Thời gian",
    shortName: "Lịch & Ngày",
    description: "Đổi ngày âm dương, đếm ngược, tính tuổi, múi giờ",
    accentClass: "text-amber-700 bg-amber-50 border-amber-200",
    badgeClass: "bg-amber-100 text-amber-800",
  },
  {
    id: "image",
    name: "Ảnh & Đồ họa",
    shortName: "Ảnh",
    description: "Nén ảnh hàng loạt, đổi WebP, cắt ảnh vuông, tạo ảnh nền",
    accentClass: "text-sky-700 bg-sky-50 border-sky-200",
    badgeClass: "bg-sky-100 text-sky-800",
  },
  {
    id: "pdf",
    name: "PDF & Tài liệu",
    shortName: "PDF",
    description: "Ghép file, tách trang, xoay trang, xóa trang ngay trên máy",
    accentClass: "text-rose-700 bg-rose-50 border-rose-200",
    badgeClass: "bg-rose-100 text-rose-800",
  },
  {
    id: "text-data",
    name: "Văn bản & Dữ liệu",
    shortName: "Văn bản & Dữ liệu",
    description: "Bỏ dấu tiếng Việt, CSV ↔ JSON, lọc trùng, tạo mã QR",
    accentClass: "text-indigo-700 bg-indigo-50 border-indigo-200",
    badgeClass: "bg-indigo-100 text-indigo-800",
  },
  {
    id: "seller",
    name: "Bán hàng & Marketing",
    shortName: "Bán hàng",
    description: "Tính ROAS hòa vốn, lãi đơn TikTok Shop, Shopee, tạo UTM",
    accentClass: "text-orange-700 bg-orange-50 border-orange-200",
    badgeClass: "bg-orange-100 text-orange-800",
  },
  {
    id: "dev",
    name: "Lập trình & Bảo mật",
    shortName: "Dev & Bảo mật",
    description: "Định dạng JSON, Base64, tạo mật khẩu, kiểm tra Regex",
    accentClass: "text-slate-700 bg-slate-100 border-slate-300",
    badgeClass: "bg-slate-200 text-slate-800",
  },
  {
    id: "life",
    name: "Đời sống & Sức khỏe",
    shortName: "Đời sống",
    description: "Tính BMI, TDEE, đổi đơn vị đo lường, chia tiền nhóm",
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

export interface ToolMeta {
  slug: string;
  name: string;
  shortDesc: string;
  category: ToolCategoryId;
  keywords: string[];
  badge?: "Mới" | "Phổ biến" | "Nổi bật";
  clientOnly?: boolean;
  howTo?: string[];
  faq?: ToolFaq[];
}

export interface ToolProps {
  slug: string;
  onStart: () => void;
  onComplete: () => void;
}

export type ToolComponent = ComponentType<ToolProps>;
