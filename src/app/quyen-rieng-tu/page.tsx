import { SITE_CONFIG } from "@/lib/site-config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quyền riêng tư",
  description: "Cách Vextor sử dụng dữ liệu đo lường và các lựa chọn của bạn.",
  alternates: { canonical: new URL("/quyen-rieng-tu", SITE_CONFIG.url).href },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 px-5 py-12 text-[#565349] sm:px-8">
      <h1 className="text-3xl font-semibold text-[#26241f]">Quyền riêng tư trên Vextor</h1>
      <h2 className="pt-3 text-xl font-semibold text-[#26241f]">Đo lường lượt truy cập</h2>
      <p>Khi bạn bật đo lường, Vextor dùng Google Analytics để thống kê lượt xem, nguồn truy cập và mức sử dụng các trang. Google Analytics dùng cookie để phân biệt trình duyệt và phiên truy cập. Vextor không gửi trường nhập liệu hoặc tệp của công cụ trong các sự kiện đo lường.</p>
      <p>Bạn có thể bật hoặc tắt bất cứ lúc nào bằng nút <strong>Tùy chọn đo lường</strong> ở cuối trang. Trình duyệt lưu lựa chọn này trên thiết bị.</p>
      <p><a className="text-[#a4371c] underline" href="https://policies.google.com/technologies/partner-sites?hl=vi">Cách Google xử lý dữ liệu từ các trang dùng dịch vụ của Google</a></p>
      <h2 className="pt-3 text-xl font-semibold text-[#26241f]">Thống kê sử dụng công cụ</h2>
      <p>Vextor có bộ đếm riêng để tổng hợp số lần mở, bắt đầu và hoàn thành từng công cụ. Sự kiện này gồm tên công cụ và loại thao tác.</p>
    </article>
  );
}
