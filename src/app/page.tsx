import { HomeCatalog } from "@/components/HomeCatalog";
import { TOOL_METAS } from "@/lib/registry.generated";
import { pageMetadata, SITE_CONFIG } from "@/lib/site-config";

export const metadata = pageMetadata(
  "Công cụ trực tuyến miễn phí",
  SITE_CONFIG.description,
  "/",
);

export default function HomePage() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    alternateName: ["Vextor Tools", "Vextor VN", "Công cụ Vextor", "Tiện ích Vextor"],
    url: `${SITE_CONFIG.url}/`,
    description: SITE_CONFIG.description,
    inLanguage: "vi",
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    logo: new URL(SITE_CONFIG.iconPath, SITE_CONFIG.url).href,
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url}/`,
    description: SITE_CONFIG.description,
  };

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: new URL("/", SITE_CONFIG.url).href,
    primaryImageOfPage: new URL(SITE_CONFIG.homeImagePath, SITE_CONFIG.url).href,
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Danh sách công cụ trên ${SITE_CONFIG.name}`,
    numberOfItems: TOOL_METAS.length,
    itemListElement: TOOL_METAS.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.name,
      url: `${SITE_CONFIG.url}/tools/${tool.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd).replace(/</g, "\\u003c") }}
      />
      <HomeCatalog tools={TOOL_METAS} />
    </>
  );
}
