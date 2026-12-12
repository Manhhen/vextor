import Link from "next/link";
import { AnalyticsPreferences } from "@/components/AnalyticsPreferences";
import { SITE_CONFIG, supportMailto } from "@/lib/site-config";
import { TOOL_CATEGORIES } from "@/lib/tool-types";

const contactLinkClass = "inline-flex min-h-11 items-center break-all text-[#a4371c] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c]";

export function SiteFooter() {
  const contactHref = supportMailto("[Vextor] Liên hệ");
  const suggestionHref = supportMailto(
    "[Vextor] Đề xuất công cụ mới",
    "Tên công cụ đề xuất: \r\nViệc bạn muốn thực hiện: \r\nKết quả bạn mong muốn: ",
  );

  return (
    <footer className="mt-auto border-t border-[#d9d4c9] bg-[#f2efe7]">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 px-5 py-7 sm:px-8 lg:flex-row lg:justify-between lg:gap-8 lg:px-12">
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
        <section aria-labelledby="footer-contact" className="text-sm text-[#565349] lg:shrink-0">
          <h2 id="footer-contact" className="font-semibold text-[#26241f]">Liên hệ</h2>
          <div className="flex flex-col items-start">
            <a href={contactHref} className={contactLinkClass}>{SITE_CONFIG.supportEmail}</a>
            <a href={suggestionHref} className={contactLinkClass}>Đề xuất công cụ mới</a>
          </div>
        </section>
        <AnalyticsPreferences />
      </div>
    </footer>
  );
}
