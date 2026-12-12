import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "Vextor",
  shortName: "Vextor",
  brandTagline: "Vextor Tools — Kho Công Cụ Trực Tuyến Miễn Phí",
  tagline: "Kho công cụ trực tuyến miễn phí — nhanh, gọn, bảo mật ngay trên trình duyệt",
  description:
    "Dùng miễn phí các công cụ trực tuyến của Vextor để ghép PDF, nén ảnh, tạo mã VietQR, đổi ngày âm dương và tính lương Gross Net.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://vextor.site").replace(/\/$/, ""),
  supportEmail: "manhdoi2k7@gmail.com",
  locale: "vi_VN",
  iconPath: "/vextor-icon.png",
  homeImagePath: "/hop-do-nghe.webp",
};

export function supportMailto(subject: string, body = "") {
  const mailto = `mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(subject)}`;
  return body ? `${mailto}&body=${encodeURIComponent(body)}` : mailto;
}

const shareImage = {
  url: new URL("/vextor-share.jpg", SITE_CONFIG.url).href,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Vextor Tools, công cụ trực tuyến miễn phí, cùng hình minh họa hộp đồ nghề.",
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
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    },
  };
}
