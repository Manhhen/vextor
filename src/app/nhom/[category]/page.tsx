import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { CategoryIcon } from "@/components/CategoryIcon";
import { TOOL_METAS } from "@/lib/registry.generated";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  CATEGORY_MAP,
  TOOL_CATEGORIES,
  type ToolCategoryId,
} from "@/lib/tool-types";

export function generateStaticParams() {
  return TOOL_CATEGORIES.map((cat) => ({ category: cat.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORY_MAP[category as ToolCategoryId];
  if (!cat) {
    return { title: "Không tìm thấy nhóm công cụ" };
  }

  return {
    title: `Công cụ ${cat.name}`,
    description: cat.seoIntro,
    alternates: {
      canonical: `${SITE_CONFIG.url}/nhom/${cat.id}`,
    },
    openGraph: {
      title: `Công cụ ${cat.name} — ${SITE_CONFIG.name}`,
      description: cat.seoIntro,
      type: "website",
    },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = CATEGORY_MAP[category as ToolCategoryId];
  if (!cat) {
    notFound();
  }

  const tools = TOOL_METAS.filter((t) => t.category === cat.id);
  const otherCategories = TOOL_CATEGORIES.filter((c) => c.id !== cat.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_CONFIG.name,
        item: `${SITE_CONFIG.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: cat.name,
        item: `${SITE_CONFIG.url}/nhom/${cat.id}`,
      },
    ],
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-5 sm:px-8 lg:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <nav aria-label="Đường dẫn" className="flex flex-wrap items-center gap-2 text-xs text-stone-600">
        <Link href="/" className="py-2 hover:text-[#a4371c] hover:underline">Trang chủ</Link>
        <ChevronRight aria-hidden="true" className="size-3 text-stone-400" />
        <span aria-current="page">{cat.name}</span>
      </nav>

      <header className="border-b border-stone-300 py-7 sm:py-10">
        <div className="mb-3 flex items-center gap-2.5 text-sm font-medium text-[#a4371c]">
          <CategoryIcon category={cat.id} className="size-5" />
          <span>{tools.length} công cụ</span>
        </div>
        <h1 className="font-display text-4xl leading-tight tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
          {cat.name}
        </h1>
        <p className="mt-4 max-w-[70ch] text-sm leading-7 text-stone-600 sm:text-base sm:leading-7">
          {cat.seoIntro}
        </p>
      </header>

      <div className="grid gap-y-10 pt-5 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-x-16 xl:gap-x-24">
        {tools.length > 0 ? (
          <ul aria-label="Công cụ trong nhóm" className="min-w-0 divide-y divide-stone-300 border-b border-stone-300">
            {tools.map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="group flex items-start gap-4 rounded-sm py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a4371c] sm:py-5"
                >
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-semibold leading-snug tracking-tight text-stone-950 group-hover:text-[#a4371c] sm:text-xl">
                      {tool.name}
                    </h2>
                    <p className="mt-1.5 max-w-[68ch] text-sm leading-6 text-stone-600">{tool.shortDesc}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-stone-500 group-hover:text-[#a4371c]" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-5 text-sm leading-7 text-stone-600">
            Nhóm này chưa có công cụ.{" "}
            <Link href="/" className="font-medium text-[#a4371c] underline underline-offset-4">
              Xem tất cả công cụ
            </Link>
          </p>
        )}

        <nav aria-labelledby="other-categories" className="lg:border-l lg:border-stone-300 lg:pl-7">
          <h2 id="other-categories" className="mb-2 font-display text-2xl text-stone-950">Các nhóm khác</h2>
          <ul className="grid gap-x-5 sm:grid-cols-2 lg:block">
            {otherCategories.map((other) => (
              <li key={other.id}>
                <Link
                  href={`/nhom/${other.id}`}
                  className="flex min-h-11 items-center gap-2.5 py-2 text-sm text-stone-700 hover:text-[#a4371c] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c]"
                >
                  <CategoryIcon category={other.id} className="size-4 shrink-0" />
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
