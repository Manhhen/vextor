import type { MetadataRoute } from "next";
import { TOOL_METAS } from "@/lib/registry.generated";
import { SITE_CONFIG } from "@/lib/site-config";
import { TOOL_CATEGORIES } from "@/lib/tool-types";

export default function sitemap(): MetadataRoute.Sitemap {
  const populatedCategories = new Set(TOOL_METAS.map((tool) => tool.category));
  const paths = [
    "/",
    ...TOOL_CATEGORIES.filter((category) => populatedCategories.has(category.id))
      .map((category) => "/nhom/" + category.id),
    ...TOOL_METAS.map((tool) => "/tools/" + tool.slug),
  ];

  return paths.map((path) => ({ url: new URL(path, SITE_CONFIG.url).href }));
}
