import Link from "next/link";
import { AnalyticsPreferences } from "@/components/AnalyticsPreferences";
import { SITE_CONFIG } from "@/lib/site-config";
import { TOOL_CATEGORIES } from "@/lib/tool-types";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#d9d4c9] bg-[#f2efe7]">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 px-5 py-7 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-12">
        <Link
          href="/"
          aria-label={`${SITE_CONFIG.name} Tools · Trang chủ`}
          className="shrink-0 text-lg tracking-[-0.055em] text-[#26241f] hover:text-[#a4371c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a4371c]"
        >
          <strong>{SITE_CONFIG.name}</strong> Tools
        </Link>
        <nav aria-label="Các nhóm công cụ" className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#565349]">
          {TOOL_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/nhom/${category.id}`}
              className="inline-flex min-h-9 items-center hover:text-[#a4371c] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c]"
            >
              {category.shortName}
            </Link>
          ))}
        </nav>
        <AnalyticsPreferences />
      </div>
    </footer>
  );
}
