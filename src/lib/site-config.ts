import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "Vextor",
  shortName: "Vextor",
  brandTagline: "Vextor Tools — Kho Công Cụ Trực Tuyến Miễn Phí",
  tagline: "Kho công cụ trực tuyến miễn phí — nhanh, gọn, bảo mật ngay trên trình duyệt",
  description:
    "Dùng miễn phí các công cụ trực tuyến của Vextor để ghép PDF, nén ảnh, tạo mã VietQR, đổi ngày âm dương và tính lương Gross Net.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://vextor.site").replace(/\/$/, ""),
  locale: "vi_VN",
};

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = title + " | " + SITE_CONFIG.name;
  const url = new URL(path, SITE_CONFIG.url).href;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: SITE_CONFIG.locale,
      siteName: SITE_CONFIG.name,
      url,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
