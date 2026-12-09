import Link from "next/link";
import { Grid2x2, Layers, Wrench } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { TOOL_METAS } from "@/lib/registry.generated";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#fbfaf7]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-6">
        <Link
          href="/"
          className="flex w-fit items-center gap-3 rounded-md text-stone-950 transition hover:text-[#874b35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#874b35]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8f4b35] text-[#fffaf4]">
            <Wrench className="h-[18px] w-[18px]" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight">
                {SITE_CONFIG.name}
              </span>
              <span className="rounded-full border border-[#e9d8cb] bg-[#f5ede6] px-2 py-0.5 text-[11px] font-semibold text-[#784832]">
                {TOOL_METAS.length} công cụ
              </span>
            </div>
            <p className="mt-0.5 hidden text-xs text-stone-500 sm:block">
              Nhanh · Miễn phí · Xử lý tại trình duyệt
            </p>
          </div>
        </Link>

        <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 md:overflow-visible">
          <nav
            aria-label="Điều hướng chính"
            className="flex min-w-max items-center gap-1 text-sm font-medium"
          >
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-stone-800 transition hover:bg-[#f1ece5] hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#874b35]"
            >
              <Grid2x2 className="h-4 w-4 text-[#8f4b35]" />
              <span>Tất cả công cụ</span>
            </Link>
            <Link
              href="/nhom/office"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-stone-800 transition hover:bg-[#f1ece5] hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#874b35]"
            >
              <Layers className="h-4 w-4 text-[#8f4b35]" />
              <span>Văn phòng</span>
            </Link>
            <Link
              href="/nhom/finance"
              className="inline-flex shrink-0 items-center rounded-lg px-3 py-2 text-stone-800 transition hover:bg-[#f1ece5] hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#874b35]"
            >
              Tài chính
            </Link>
            <Link
              href="/nhom/seller"
              className="inline-flex shrink-0 items-center rounded-lg px-3 py-2 text-stone-800 transition hover:bg-[#f1ece5] hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#874b35]"
            >
              Bán hàng
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
