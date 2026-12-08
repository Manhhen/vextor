import Link from "next/link";
import { BarChart3, Grid2x2, Map, Wrench } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { TOOL_METAS } from "@/lib/registry.generated";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-900 transition hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Wrench className="h-5 w-5" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight">
                {SITE_CONFIG.name}
              </span>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                {TOOL_METAS.length} công cụ
              </span>
            </div>
            <p className="hidden text-xs text-slate-500 sm:block">
              Nhanh · Miễn phí · Xử lý tại trình duyệt
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2 text-sm font-medium">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
          >
            <Grid2x2 className="h-4 w-4" />
            <span>Công cụ</span>
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
          >
            <BarChart3 className="h-4 w-4" />
            <span>Dashboard</span>
          </Link>
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
          >
            <Map className="h-4 w-4" />
            <span>Sitemap</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
