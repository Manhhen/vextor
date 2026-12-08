import { HomeCatalog } from "@/components/HomeCatalog";
import { TOOL_METAS } from "@/lib/registry.generated";

export default function HomePage() {
  return <HomeCatalog tools={TOOL_METAS} />;
}
