import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { TOOL_METAS } from "@/lib/registry.generated";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>
            <strong className="font-semibold text-slate-700">{SITE_CONFIG.name}</strong> ·{" "}
            {TOOL_METAS.length} công cụ miễn phí, xử lý trực tiếp trên trình duyệt — bảo mật dữ liệu
            người dùng.
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/" className="hover:text-slate-800">
            Trang chủ
          </Link>
          <Link href="/nhom/office" className="hover:text-slate-800">
            Văn phòng
          </Link>
          <Link href="/nhom/finance" className="hover:text-slate-800">
            Tài chính
          </Link>
          <Link href="/nhom/seller" className="hover:text-slate-800">
            Bán hàng
          </Link>
          <Link href="/nhom/pdf" className="hover:text-slate-800">
            PDF & Ảnh
          </Link>
        </div>
      </div>
    </footer>
  );
}
