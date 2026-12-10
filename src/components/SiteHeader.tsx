import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { SiteNav } from "./SiteNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#d9d4c9] bg-[#faf8f3]">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:min-h-[74px] lg:px-12">
        <Link
          href="/"
          aria-label={`${SITE_CONFIG.name} Tools · Trang chủ`}
          className="inline-flex shrink-0 items-center gap-2.5 text-[#26241f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a4371c]"
        >
          <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" className="size-8 text-[#a4371c]">
            <path fill="currentColor" d="M0 5h9l8 16-4.5 9zM22 5h10L20 29h-7z" />
          </svg>
          <span className="text-[23px] leading-none tracking-[-0.065em]">
            <strong>{SITE_CONFIG.name}</strong>{" "}Tools
          </span>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
