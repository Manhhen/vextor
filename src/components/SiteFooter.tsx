import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { TOOL_METAS } from "@/lib/registry.generated";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-stone-200/80 bg-[#f5f2ec]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 text-sm sm:px-6 md:flex-row md:items-start md:justify-between md:gap-12 md:py-10">
        <div className="flex max-w-xl items-start gap-3 text-stone-600">
          <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#718064]" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-stone-900">{SITE_CONFIG.name}</strong> ·{" "}
            {TOOL_METAS.length} công cụ miễn phí, xử lý trực tiếp trên trình duyệt — bảo mật dữ liệu
            người dùng.
          </p>
        </div>
        <nav aria-label="Điều hướng chân trang" className="flex flex-wrap gap-x-5 gap-y-3 md:justify-end">
          <Link
            href="/"
            className="rounded-sm text-stone-600 transition hover:text-[#874b35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#874b35]"
          >
            Trang chủ
          </Link>
          <Link
            href="/nhom/office"
            className="rounded-sm text-stone-600 transition hover:text-[#874b35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#874b35]"
          >
            Văn phòng
          </Link>
          <Link
            href="/nhom/finance"
            className="rounded-sm text-stone-600 transition hover:text-[#874b35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#874b35]"
          >
            Tài chính
          </Link>
          <Link
            href="/nhom/seller"
            className="rounded-sm text-stone-600 transition hover:text-[#874b35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#874b35]"
          >
            Bán hàng
          </Link>
          <Link
            href="/nhom/pdf"
            className="rounded-sm text-stone-600 transition hover:text-[#874b35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#874b35]"
          >
            PDF &amp; Ảnh
          </Link>
        </nav>
      </div>
    </footer>
  );
}
