export const SITE_CONFIG = {
  name: "Tiện Ích Việt",
  shortName: "VietTools",
  tagline: "Kho công cụ trực tuyến miễn phí — nhanh, gọn, bảo mật ngay trên trình duyệt",
  description:
    "Tổng hợp hàng chục công cụ trực tuyến hữu ích: quy đổi ngoại tệ, đổi ngày âm dương, xử lý ảnh, PDF, văn bản tiếng Việt, tính lãi bán hàng và nhiều tiện ích khác.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  locale: "vi_VN",
};
