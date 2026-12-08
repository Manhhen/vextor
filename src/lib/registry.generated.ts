// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY.
// Run "npm run gen:registry" (automatically runs on dev/build) to update.

import type { ToolComponent, ToolMeta } from "./tool-types";

import { meta as tool_0_calendar_lunar_solar_converterMeta } from "@/tools/calendar/lunar-solar-converter/meta";
import { meta as tool_1_calendar_pomodoro_white_noiseMeta } from "@/tools/calendar/pomodoro-white-noise/meta";
import { meta as tool_2_dev_json_formatterMeta } from "@/tools/dev/json-formatter/meta";
import { meta as tool_3_dev_vn_mock_data_generatorMeta } from "@/tools/dev/vn-mock-data-generator/meta";
import { meta as tool_4_finance_currency_converterMeta } from "@/tools/finance/currency-converter/meta";
import { meta as tool_5_finance_vn_salary_ot_calculatorMeta } from "@/tools/finance/vn-salary-ot-calculator/meta";
import { meta as tool_6_image_batch_image_compressMeta } from "@/tools/image/batch-image-compress/meta";
import { meta as tool_7_image_signature_pad_generatorMeta } from "@/tools/image/signature-pad-generator/meta";
import { meta as tool_8_life_bmi_tdee_calculatorMeta } from "@/tools/life/bmi-tdee-calculator/meta";
import { meta as tool_9_life_lucky_wheel_team_pickerMeta } from "@/tools/life/lucky-wheel-team-picker/meta";
import { meta as tool_10_office_vietqr_batch_generatorMeta } from "@/tools/office/vietqr-batch-generator/meta";
import { meta as tool_11_office_vn_excel_cleanerMeta } from "@/tools/office/vn-excel-cleaner/meta";
import { meta as tool_12_pdf_merge_pdfMeta } from "@/tools/pdf/merge-pdf/meta";
import { meta as tool_13_pdf_split_pdfMeta } from "@/tools/pdf/split-pdf/meta";
import { meta as tool_14_seller_ad_banned_words_checkerMeta } from "@/tools/seller/ad-banned-words-checker/meta";
import { meta as tool_15_seller_ecommerce_price_calculatorMeta } from "@/tools/seller/ecommerce-price-calculator/meta";
import { meta as tool_16_seller_tiktok_roasMeta } from "@/tools/seller/tiktok-roas/meta";
import { meta as tool_17_text_data_number_to_words_vnMeta } from "@/tools/text-data/number-to-words-vn/meta";
import { meta as tool_18_text_data_qr_code_generatorMeta } from "@/tools/text-data/qr-code-generator/meta";
import { meta as tool_19_text_data_remove_vn_accentsMeta } from "@/tools/text-data/remove-vn-accents/meta";

export const TOOL_METAS: ToolMeta[] = [
  tool_0_calendar_lunar_solar_converterMeta,
  tool_1_calendar_pomodoro_white_noiseMeta,
  tool_2_dev_json_formatterMeta,
  tool_3_dev_vn_mock_data_generatorMeta,
  tool_4_finance_currency_converterMeta,
  tool_5_finance_vn_salary_ot_calculatorMeta,
  tool_6_image_batch_image_compressMeta,
  tool_7_image_signature_pad_generatorMeta,
  tool_8_life_bmi_tdee_calculatorMeta,
  tool_9_life_lucky_wheel_team_pickerMeta,
  tool_10_office_vietqr_batch_generatorMeta,
  tool_11_office_vn_excel_cleanerMeta,
  tool_12_pdf_merge_pdfMeta,
  tool_13_pdf_split_pdfMeta,
  tool_14_seller_ad_banned_words_checkerMeta,
  tool_15_seller_ecommerce_price_calculatorMeta,
  tool_16_seller_tiktok_roasMeta,
  tool_17_text_data_number_to_words_vnMeta,
  tool_18_text_data_qr_code_generatorMeta,
  tool_19_text_data_remove_vn_accentsMeta,
];

export const TOOL_META_BY_SLUG: Record<string, ToolMeta> = Object.fromEntries(
  TOOL_METAS.map((tool) => [tool.slug, tool])
);

export const TOOL_LOADERS: Record<string, () => Promise<{ default: ToolComponent }>> = {
  [tool_0_calendar_lunar_solar_converterMeta.slug]: () => import("@/tools/calendar/lunar-solar-converter/Tool"),
  [tool_1_calendar_pomodoro_white_noiseMeta.slug]: () => import("@/tools/calendar/pomodoro-white-noise/Tool"),
  [tool_2_dev_json_formatterMeta.slug]: () => import("@/tools/dev/json-formatter/Tool"),
  [tool_3_dev_vn_mock_data_generatorMeta.slug]: () => import("@/tools/dev/vn-mock-data-generator/Tool"),
  [tool_4_finance_currency_converterMeta.slug]: () => import("@/tools/finance/currency-converter/Tool"),
  [tool_5_finance_vn_salary_ot_calculatorMeta.slug]: () => import("@/tools/finance/vn-salary-ot-calculator/Tool"),
  [tool_6_image_batch_image_compressMeta.slug]: () => import("@/tools/image/batch-image-compress/Tool"),
  [tool_7_image_signature_pad_generatorMeta.slug]: () => import("@/tools/image/signature-pad-generator/Tool"),
  [tool_8_life_bmi_tdee_calculatorMeta.slug]: () => import("@/tools/life/bmi-tdee-calculator/Tool"),
  [tool_9_life_lucky_wheel_team_pickerMeta.slug]: () => import("@/tools/life/lucky-wheel-team-picker/Tool"),
  [tool_10_office_vietqr_batch_generatorMeta.slug]: () => import("@/tools/office/vietqr-batch-generator/Tool"),
  [tool_11_office_vn_excel_cleanerMeta.slug]: () => import("@/tools/office/vn-excel-cleaner/Tool"),
  [tool_12_pdf_merge_pdfMeta.slug]: () => import("@/tools/pdf/merge-pdf/Tool"),
  [tool_13_pdf_split_pdfMeta.slug]: () => import("@/tools/pdf/split-pdf/Tool"),
  [tool_14_seller_ad_banned_words_checkerMeta.slug]: () => import("@/tools/seller/ad-banned-words-checker/Tool"),
  [tool_15_seller_ecommerce_price_calculatorMeta.slug]: () => import("@/tools/seller/ecommerce-price-calculator/Tool"),
  [tool_16_seller_tiktok_roasMeta.slug]: () => import("@/tools/seller/tiktok-roas/Tool"),
  [tool_17_text_data_number_to_words_vnMeta.slug]: () => import("@/tools/text-data/number-to-words-vn/Tool"),
  [tool_18_text_data_qr_code_generatorMeta.slug]: () => import("@/tools/text-data/qr-code-generator/Tool"),
  [tool_19_text_data_remove_vn_accentsMeta.slug]: () => import("@/tools/text-data/remove-vn-accents/Tool"),
};
