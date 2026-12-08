import type { MetadataRoute } from "next";
import { TOOL_METAS } from "@/lib/registry.generated";
import { SITE_CONFIG } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_CONFIG.url}/`,
      changeFrequency: "daily",
      priority: 1,
    },
    ...TOOL_METAS.map((tool) => ({
      url: `${SITE_CONFIG.url}/tools/${tool.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  return routes;
}
