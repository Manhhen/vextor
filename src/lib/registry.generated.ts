// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY.
// Run "npm run gen:registry" (automatically runs on dev/build) to update.

import type { ToolComponent, ToolMeta } from "./tool-types";

import { meta as tool_0_calendar_lunar_solar_converterMeta } from "@/tools/calendar/lunar-solar-converter/meta";
import { meta as tool_1_dev_json_formatterMeta } from "@/tools/dev/json-formatter/meta";
import { meta as tool_2_finance_currency_converterMeta } from "@/tools/finance/currency-converter/meta";
import { meta as tool_3_image_batch_image_compressMeta } from "@/tools/image/batch-image-compress/meta";
import { meta as tool_4_image_signature_pad_generatorMeta } from "@/tools/image/signature-pad-generator/meta";
import { meta as tool_5_life_bmi_tdee_calculatorMeta } from "@/tools/life/bmi-tdee-calculator/meta";
import { meta as tool_6_pdf_merge_pdfMeta } from "@/tools/pdf/merge-pdf/meta";
import { meta as tool_7_pdf_split_pdfMeta } from "@/tools/pdf/split-pdf/meta";
import { meta as tool_8_seller_tiktok_roasMeta } from "@/tools/seller/tiktok-roas/meta";
import { meta as tool_9_text_data_number_to_words_vnMeta } from "@/tools/text-data/number-to-words-vn/meta";
import { meta as tool_10_text_data_qr_code_generatorMeta } from "@/tools/text-data/qr-code-generator/meta";
import { meta as tool_11_text_data_remove_vn_accentsMeta } from "@/tools/text-data/remove-vn-accents/meta";

export const TOOL_METAS: ToolMeta[] = [
  tool_0_calendar_lunar_solar_converterMeta,
  tool_1_dev_json_formatterMeta,
  tool_2_finance_currency_converterMeta,
  tool_3_image_batch_image_compressMeta,
  tool_4_image_signature_pad_generatorMeta,
  tool_5_life_bmi_tdee_calculatorMeta,
  tool_6_pdf_merge_pdfMeta,
  tool_7_pdf_split_pdfMeta,
  tool_8_seller_tiktok_roasMeta,
  tool_9_text_data_number_to_words_vnMeta,
  tool_10_text_data_qr_code_generatorMeta,
  tool_11_text_data_remove_vn_accentsMeta,
];

export const TOOL_META_BY_SLUG: Record<string, ToolMeta> = Object.fromEntries(
  TOOL_METAS.map((tool) => [tool.slug, tool])
);

export const TOOL_LOADERS: Record<string, () => Promise<{ default: ToolComponent }>> = {
  [tool_0_calendar_lunar_solar_converterMeta.slug]: () => import("@/tools/calendar/lunar-solar-converter/Tool"),
  [tool_1_dev_json_formatterMeta.slug]: () => import("@/tools/dev/json-formatter/Tool"),
  [tool_2_finance_currency_converterMeta.slug]: () => import("@/tools/finance/currency-converter/Tool"),
  [tool_3_image_batch_image_compressMeta.slug]: () => import("@/tools/image/batch-image-compress/Tool"),
  [tool_4_image_signature_pad_generatorMeta.slug]: () => import("@/tools/image/signature-pad-generator/Tool"),
  [tool_5_life_bmi_tdee_calculatorMeta.slug]: () => import("@/tools/life/bmi-tdee-calculator/Tool"),
  [tool_6_pdf_merge_pdfMeta.slug]: () => import("@/tools/pdf/merge-pdf/Tool"),
  [tool_7_pdf_split_pdfMeta.slug]: () => import("@/tools/pdf/split-pdf/Tool"),
  [tool_8_seller_tiktok_roasMeta.slug]: () => import("@/tools/seller/tiktok-roas/Tool"),
  [tool_9_text_data_number_to_words_vnMeta.slug]: () => import("@/tools/text-data/number-to-words-vn/Tool"),
  [tool_10_text_data_qr_code_generatorMeta.slug]: () => import("@/tools/text-data/qr-code-generator/Tool"),
  [tool_11_text_data_remove_vn_accentsMeta.slug]: () => import("@/tools/text-data/remove-vn-accents/Tool"),
};
