import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronDown, ChevronRight, Lock, MessageSquare } from "lucide-react";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ToolRunner } from "@/components/ToolRunner";
import { TOOL_METAS, TOOL_META_BY_SLUG } from "@/lib/registry.generated";
import { pageMetadata, SITE_CONFIG, supportMailto } from "@/lib/site-config";
import { CATEGORY_MAP } from "@/lib/tool-types";

export const dynamicParams = false;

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

  return pageMetadata(tool.name, tool.shortDesc, "/tools/" + tool.slug);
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
  const relatedSlugs = new Set([
    ...(tool.relatedSlugs ?? []),
    ...TOOL_METAS.filter((item) => item.category === tool.category).map((item) => item.slug),
  ]);
  relatedSlugs.delete(tool.slug);
  const relatedTools = [...relatedSlugs]
    .map((relatedSlug) => TOOL_META_BY_SLUG[relatedSlug])
    .filter(Boolean)
    .slice(0, 5);

  const feedbackHref = supportMailto(
    `[Vextor] Báo lỗi / Góp ý – ${tool.name}`,
    `Công cụ: ${tool.name}\r\nTrang: ${SITE_CONFIG.url}/tools/${tool.slug}\r\n\r\nNội dung góp ý hoặc các bước gặp lỗi: \r\nKết quả mong muốn (nếu có): `,
  );

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.shortDesc,
    url: `${SITE_CONFIG.url}/tools/${tool.slug}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    inLanguage: "vi",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "VND",
    },
  };

  const faqJsonLd =
    tool.faq && tool.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: tool.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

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
        name: category?.name ?? tool.category,
        item: `${SITE_CONFIG.url}/nhom/${tool.category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tool.name,
        item: `${SITE_CONFIG.url}/tools/${tool.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-5 pb-16 pt-5 sm:px-8 lg:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd).replace(/</g, "\\u003c") }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
        />
      )}

      <nav aria-label="Đường dẫn" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-600">
        <Link href="/" className="py-2 hover:text-[#a4371c] hover:underline">Trang chủ</Link>
        <ChevronRight aria-hidden="true" className="size-3 text-stone-400" />
        <Link
          href={`/nhom/${tool.category}`}
          className="inline-flex items-center gap-1.5 py-2 hover:text-[#a4371c] hover:underline"
        >
          <CategoryIcon category={tool.category} className="size-3.5" />
          {category?.shortName ?? tool.category}
        </Link>
        <ChevronRight aria-hidden="true" className="size-3 text-stone-400" />
        <span aria-current="page">{tool.name}</span>
      </nav>

      <header className="pb-6 pt-5 sm:pb-8 sm:pt-7">
        <h1 className="font-display text-4xl leading-tight tracking-tight text-stone-950 sm:text-5xl">
          {tool.name}
        </h1>
        <p className="mt-3 max-w-[68ch] text-sm leading-6 text-stone-600 sm:text-base sm:leading-7">{tool.shortDesc}</p>
        {tool.clientOnly !== false && (
          <p className="mt-3 flex items-center gap-1.5 text-xs text-stone-600">
            <Lock aria-hidden="true" className="size-3.5 text-[#2d6a4f]" />
            Xử lý trên trình duyệt
          </p>
        )}
      </header>

      <ToolRunner slug={tool.slug} />

      <a
        href={feedbackHref}
        className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#d9d4c9] px-3 text-sm font-medium text-[#a4371c] hover:bg-[#f2efe7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c]"
      >
        <MessageSquare aria-hidden="true" className="size-4" />
        Báo lỗi / Góp ý
      </a>

      {tool.formulaNote && (
        <section className="mt-6 border-l-2 border-[#a4371c] bg-[#f2efe7] px-4 py-4 sm:px-5">
          <h2 className="text-sm font-semibold text-stone-900">Cách công cụ hoạt động</h2>
          <p className="mt-1.5 text-sm leading-6 text-stone-700">{tool.formulaNote}</p>
        </section>
      )}

      {tool.howTo && tool.howTo.length > 0 && (
        <section className="mt-9 grid gap-4 border-t border-stone-300 pt-5 sm:grid-cols-[12rem_1fr] sm:gap-8">
          <h2 className="font-display text-2xl text-stone-950">Cách dùng</h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-stone-700 marker:font-semibold marker:text-[#a4371c]">
            {tool.howTo.map((step) => <li key={step} className="pl-1.5">{step}</li>)}
          </ol>
        </section>
      )}

      {tool.faq && tool.faq.length > 0 && (
        <section className="mt-8 grid gap-3 border-t border-stone-300 pt-5 sm:grid-cols-[12rem_1fr] sm:gap-8">
          <h2 className="font-display text-2xl text-stone-950">Câu hỏi thường gặp</h2>
          <div className="divide-y divide-stone-300">
            {tool.faq.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-11 items-center justify-between gap-4 py-2 text-sm font-semibold text-stone-900 hover:text-[#a4371c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c] [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#a4371c] group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-sm leading-6 text-stone-600">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {tool.seoSections && tool.seoSections.length > 0 && (
        <article className="mt-8 grid gap-4 border-t border-stone-300 pt-5 sm:grid-cols-[12rem_1fr] sm:gap-8">
          <h2 className="font-display text-2xl text-stone-950">Đọc thêm</h2>
          <div className="space-y-6">
            {tool.seoSections.map((section) => (
              <section key={section.heading}>
                <h3 className="text-lg font-semibold leading-snug tracking-tight text-stone-950">{section.heading}</h3>
                <p className="mt-2 text-[15px] leading-7 text-stone-700">{section.content}</p>
              </section>
            ))}
          </div>
        </article>
      )}

      {relatedTools.length > 0 && (
        <section className="mt-10 border-t border-stone-300 pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="font-display text-2xl text-stone-950">Công cụ liên quan</h2>
            <Link href={`/nhom/${tool.category}`} className="py-2 text-sm font-medium text-[#a4371c] hover:underline">
              Xem nhóm {category?.shortName}
            </Link>
          </div>
          <div className="mt-2 grid gap-x-6 sm:grid-cols-2">
            {relatedTools.map((item) => (
              <Link
                key={item.slug}
                href={`/tools/${item.slug}`}
                className="group flex items-start justify-between gap-3 border-b border-stone-300 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c]"
              >
                <div>
                  <h3 className="font-semibold text-stone-950 group-hover:text-[#a4371c]">{item.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-stone-600">{item.shortDesc}</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-stone-500 group-hover:text-[#a4371c]" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
