// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY.
// Run "npm run gen:registry" (automatically runs on dev/build) to update.

import type { ToolComponent, ToolMeta } from "./tool-types";

import { meta as tool_0_calendar_lunar_solar_converterMeta } from "@/tools/calendar/lunar-solar-converter/meta";
import { meta as tool_1_finance_currency_converterMeta } from "@/tools/finance/currency-converter/meta";
import { meta as tool_2_seller_tiktok_roasMeta } from "@/tools/seller/tiktok-roas/meta";
import { meta as tool_3_text_data_remove_vn_accentsMeta } from "@/tools/text-data/remove-vn-accents/meta";

export const TOOL_METAS: ToolMeta[] = [
  tool_0_calendar_lunar_solar_converterMeta,
  tool_1_finance_currency_converterMeta,
  tool_2_seller_tiktok_roasMeta,
  tool_3_text_data_remove_vn_accentsMeta,
];

export const TOOL_META_BY_SLUG: Record<string, ToolMeta> = Object.fromEntries(
  TOOL_METAS.map((tool) => [tool.slug, tool])
);

export const TOOL_LOADERS: Record<string, () => Promise<{ default: ToolComponent }>> = {
  [tool_0_calendar_lunar_solar_converterMeta.slug]: () => import("@/tools/calendar/lunar-solar-converter/Tool"),
  [tool_1_finance_currency_converterMeta.slug]: () => import("@/tools/finance/currency-converter/Tool"),
  [tool_2_seller_tiktok_roasMeta.slug]: () => import("@/tools/seller/tiktok-roas/Tool"),
  [tool_3_text_data_remove_vn_accentsMeta.slug]: () => import("@/tools/text-data/remove-vn-accents/Tool"),
};
