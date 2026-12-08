import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, HelpCircle, ShieldCheck } from "lucide-react";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ToolRunner } from "@/components/ToolRunner";
import { TOOL_METAS, TOOL_META_BY_SLUG } from "@/lib/registry.generated";
import { SITE_CONFIG } from "@/lib/site-config";
import { CATEGORY_MAP } from "@/lib/tool-types";

export function generateStaticParams() {
  return TOOL_METAS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = TOOL_META_BY_SLUG[slug];
  if (!tool) {
    return { title: "Không tìm thấy công cụ" };
  }

  return {
    title: tool.name,
    description: tool.shortDesc,
    keywords: tool.keywords,
    alternates: {
      canonical: `${SITE_CONFIG.url}/tools/${tool.slug}`,
    },
    openGraph: {
      title: `${tool.name} — ${SITE_CONFIG.name}`,
      description: tool.shortDesc,
      type: "website",
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = TOOL_META_BY_SLUG[slug];
  if (!tool) {
    notFound();
  }

  const category = CATEGORY_MAP[tool.category];
  const related = TOOL_METAS.filter(
    (item) => item.slug !== tool.slug && item.category === tool.category
  ).slice(0, 3);
  const otherTools =
    related.length > 0
      ? related
      : TOOL_METAS.filter((item) => item.slug !== tool.slug).slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
      >
        <Link href="/" className="hover:text-slate-900">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="inline-flex items-center gap-1 text-slate-700">
          <CategoryIcon category={tool.category} className="h-3.5 w-3.5" />
          {category?.name ?? tool.category}
        </span>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-900">{tool.name}</span>
      </nav>

      {/* Title & Trust Pill */}
      <header className="mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              category?.accentClass ?? "border-slate-200 bg-slate-100 text-slate-700"
            }`}
          >
            <CategoryIcon category={tool.category} className="h-3.5 w-3.5" />
            {category?.shortName ?? tool.category}
          </span>

          {tool.clientOnly !== false && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              Xử lý trực tiếp trên trình duyệt
            </span>
          )}
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          {tool.name}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">{tool.shortDesc}</p>
      </header>

      {/* Interactive Tool */}
      <ToolRunner slug={tool.slug} />

      {/* How-to & FAQ */}
      {(tool.howTo?.length || tool.faq?.length) && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {tool.howTo && tool.howTo.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-700">
                Hướng dẫn sử dụng nhanh
              </h2>
              <ol className="mt-3 space-y-2.5 text-sm text-slate-600">
                {tool.howTo.map((step, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {tool.faq && tool.faq.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-slate-700">
                <HelpCircle className="h-4 w-4 text-blue-600" />
                Câu hỏi thường gặp
              </h2>
              <div className="mt-3 space-y-3">
                {tool.faq.map((item, index) => (
                  <div key={index}>
                    <h3 className="text-sm font-semibold text-slate-900">{item.q}</h3>
                    <p className="mt-0.5 text-sm text-slate-600">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Related tools */}
      {otherTools.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-base font-bold text-slate-900">Công cụ khác bạn có thể cần</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {otherTools.map((item) => (
              <Link
                key={item.slug}
                href={`/tools/${item.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm"
              >
                <div>
                  <div className="font-semibold text-slate-900 group-hover:text-blue-700">
                    {item.name}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">{item.shortDesc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                  Mở ngay <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
