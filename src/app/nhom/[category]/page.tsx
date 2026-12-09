import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, ShieldCheck } from "lucide-react";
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
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500"
      >
        <Link href="/" className="hover:text-slate-900">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-900">{cat.name}</span>
      </nav>

      <header className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-3 inline-flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold ${cat.accentClass}`}
          >
            <CategoryIcon category={cat.id} className="h-4 w-4" />
            <span>Nhóm công cụ</span>
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
            {tools.length} công cụ sẵn sàng
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Bộ công cụ {cat.name}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {cat.seoIntro}
        </p>
      </header>

      {tools.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
          Nhóm này đang được bổ sung thêm công cụ mới. Hãy quay lại{" "}
          <Link href="/" className="font-semibold text-blue-600 hover:underline">
            Trang chủ
          </Link>{" "}
          để xem các công cụ khác.
        </div>
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-500">{cat.shortName}</span>
                  {tool.badge && (
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-700">
                  {tool.name}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tool.shortDesc}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Xử lý tại trình duyệt</span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-blue-600">
                  Mở công cụ <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </section>
      )}

      {/* Hub & Spoke Cross-Links */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-3 text-base font-bold text-slate-900">Khám phá các nhóm công cụ khác</h2>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {otherCategories.map((other) => (
            <Link
              key={other.id}
              href={`/nhom/${other.id}`}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700"
            >
              <CategoryIcon category={other.id} className="h-4 w-4 shrink-0" />
              <span className="truncate">{other.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
