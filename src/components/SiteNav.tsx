"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search } from "lucide-react";

const NAV_ITEMS = [
  { href: "/#thu-vien", label: "Thư viện" },
  { href: "/nhom/office", label: "Văn phòng" },
  { href: "/nhom/finance", label: "Tài chính" },
  { href: "/nhom/seller", label: "Bán hàng" },
  { href: "/nhom/pdf", label: "PDF" },
  { href: "/nhom/image", label: "Ảnh" },
];

export function SiteNav() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (pathname === "/" && window.location.hash === "#tool-search") {
      document.getElementById("tool-search")?.focus({ preventScroll: true });
    }
  }, [pathname]);

  const links = NAV_ITEMS.map(({ href, label }) => {
    const active = href === "/#thu-vien" ? pathname === "/" : pathname === href;

    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        onClick={() => {
          if (menuRef.current) menuRef.current.open = false;
        }}
        className={`inline-flex min-h-11 items-center px-3 text-sm font-medium transition-colors hover:text-[#a4371c] focus-visible:outline-2 focus-visible:outline-[#a4371c] md:min-h-16 md:px-0 ${active ? "text-[#a4371c] md:underline md:decoration-2 md:underline-offset-8" : "text-[#49473f]"}`}
      >
        {label}
      </Link>
    );
  });

  return (
    <nav aria-label="Điều hướng chính" className="flex items-center gap-1.5 md:gap-5 lg:gap-8">
      <div className="hidden items-center gap-4 md:flex lg:gap-7">{links}</div>
      <Link
        href="/#tool-search"
        aria-label="Tìm công cụ"
        onNavigate={() => {
          document.getElementById("tool-search")?.focus({ preventScroll: true });
        }}
        className="flex size-11 items-center justify-center rounded-full text-[#302e27] transition-colors hover:bg-[#eeebe2] hover:text-[#a4371c] focus-visible:outline-2 focus-visible:outline-[#a4371c] md:size-9 md:border md:border-[#c9c4b8]"
      >
        <Search aria-hidden="true" className="size-[18px]" strokeWidth={1.7} />
      </Link>
      <details
        ref={menuRef}
        className="relative md:hidden"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-[#a4371c] [&::-webkit-details-marker]:hidden">
          <Menu aria-hidden="true" className="size-[21px]" strokeWidth={1.7} />
          <span className="sr-only">Danh mục công cụ</span>
        </summary>
        <div className="absolute right-0 top-full z-10 mt-1 flex w-48 flex-col border border-[#d5cfc3] bg-[#faf8f3] p-1 shadow-[0_6px_18px_#30241314]">
          {links}
        </div>
      </details>
    </nav>
  );
}
