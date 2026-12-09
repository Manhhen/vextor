import type { MetadataRoute } from "next";
import { TOOL_METAS } from "@/lib/registry.generated";
import { SITE_CONFIG } from "@/lib/site-config";
import { TOOL_CATEGORIES } from "@/lib/tool-types";

const LAST_MODIFIED = new Date("2026-12-09T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_CONFIG.url}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 1,
    },
    ...TOOL_CATEGORIES.map((cat) => ({
      url: `${SITE_CONFIG.url}/nhom/${cat.id}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...TOOL_METAS.map((tool) => ({
      url: `${SITE_CONFIG.url}/tools/${tool.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: tool.badge === "Phổ biến" || tool.badge === "Nổi bật" ? 0.85 : 0.8,
    })),
  ];

  return routes;
}
