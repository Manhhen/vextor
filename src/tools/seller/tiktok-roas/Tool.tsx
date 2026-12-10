"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolProps } from "@/lib/tool-types";

function formatVnd(value: number): string {
  return `${new Intl.NumberFormat("vi-VN").format(Math.round(value))} ₫`;
}

export default function TiktokRoasTool({ onStart, onComplete }: ToolProps) {
  const [sellPrice, setSellPrice] = useState(249000);
  const [cogs, setCogs] = useState(110000);
  const [packaging, setPackaging] = useState(5000);
  const [platformFeePct, setPlatformFeePct] = useState(8);
  const [paymentFeePct, setPaymentFeePct] = useState(2);
  const [affiliatePct, setAffiliatePct] = useState(5);
  const [taxPct, setTaxPct] = useState(1.5);
  const [returnRatePct, setReturnRatePct] = useState(5);
  const [targetRoas, setTargetRoas] = useState(4.5);

  const calc = useMemo(() => {
    const totalPct = (platformFeePct + paymentFeePct + affiliatePct + taxPct) / 100;
    const feeAmount = sellPrice * totalPct;
    const returnLoss = sellPrice * (returnRatePct / 100) * 0.35; // Ước tính hao hụt hoàn/vận chuyển
    const grossProfitBeforeAds = sellPrice - cogs - packaging - feeAmount - returnLoss;

    const maxCpa = Math.max(0, grossProfitBeforeAds);
    const breakEvenRoas = grossProfitBeforeAds > 0 ? sellPrice / grossProfitBeforeAds : Infinity;

    const adCostAtTarget = targetRoas > 0 ? sellPrice / targetRoas : 0;
    const netProfitPerOrder = grossProfitBeforeAds - adCostAtTarget;
    const netMarginPct = sellPrice > 0 ? (netProfitPerOrder / sellPrice) * 100 : 0;

    return {
      feeAmount,
      returnLoss,
      grossProfitBeforeAds,
      maxCpa,
      breakEvenRoas,
      adCostAtTarget,
      netProfitPerOrder,
      netMarginPct,
    };
  }, [
    sellPrice,
    cogs,
    packaging,
    platformFeePct,
    paymentFeePct,
    affiliatePct,
    taxPct,
    returnRatePct,
    targetRoas,
  ]);

  useEffect(() => {
    if (sellPrice > 0) {
      onComplete();
    }
  }, [sellPrice, cogs, platformFeePct, targetRoas, onComplete]);

  const numField = (
    label: string,
    value: number,
    setter: (v: number) => void,
    suffix: string,
    step = 1000
  ) => (
    <div>
      <label className="mb-1 block text-xs font-semibold text-stone-700">{label}</label>
      <div className="flex rounded-xl border border-[#dcd5c7] bg-white transition-colors focus-within:border-[#9a462c] focus-within:ring-3 focus-within:ring-[#9a462c]/15">
        <input
          type="number"
          min={0}
          step={step}
          value={value}
          onChange={(e) => {
            onStart();
            setter(Math.max(0, Number(e.target.value) || 0));
          }}
          className="w-full rounded-l-xl px-3 py-2 text-sm font-semibold tabular-nums text-stone-950 focus:outline-none"
        />
        <span className="flex items-center rounded-r-xl border-l border-[#e6e1d6] bg-[#faf8f4] px-2.5 text-xs font-medium text-stone-500">
          {suffix}
        </span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {numField("Giá bán trên sàn", sellPrice, setSellPrice, "₫", 1000)}
        {numField("Giá vốn nhập hàng", cogs, setCogs, "₫", 1000)}
        {numField("Đóng gói / Vận hành", packaging, setPackaging, "₫", 1000)}
        {numField("Phí sàn + Hoa hồng", platformFeePct, setPlatformFeePct, "%", 0.5)}
        {numField("Phí thanh toán", paymentFeePct, setPaymentFeePct, "%", 0.5)}
        {numField("Phí Affiliate / KOC", affiliatePct, setAffiliatePct, "%", 0.5)}
        {numField("Thuế ước tính", taxPct, setTaxPct, "%", 0.5)}
        {numField("Tỷ lệ hoàn đơn dự kiến", returnRatePct, setReturnRatePct, "%", 1)}
        {numField("ROAS quảng cáo mục tiêu", targetRoas, setTargetRoas, "x", 0.1)}
      </div>

      {/* Results */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#e7cfc4] bg-[#f7ebe6]/70 p-4">
          <div className="text-xs font-semibold text-[#7b3f2b]">ROAS hòa vốn tối thiểu</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#9a462c]">
            {Number.isFinite(calc.breakEvenRoas) ? `${calc.breakEvenRoas.toFixed(2)}x` : "Lỗ vốn"}
          </div>
          <div className="mt-1 text-xs text-[#7b3f2b]/80">
            Thấp hơn mức này sẽ lỗ quảng cáo
          </div>
        </div>

        <div className="rounded-2xl border border-[#e6e1d6] bg-[#faf8f4] p-4">
          <div className="text-xs font-semibold text-stone-600">Lãi trước quảng cáo / đơn</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-stone-950">
            {formatVnd(calc.grossProfitBeforeAds)}
          </div>
          <div className="mt-1 text-xs tabular-nums text-stone-500">
            CPA tối đa: {formatVnd(calc.maxCpa)}
          </div>
        </div>

        <div className="rounded-2xl border border-[#e6e1d6] bg-[#faf8f4] p-4">
          <div className="text-xs font-semibold tabular-nums text-stone-600">Chi phí Ads ở ROAS {targetRoas}x</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-stone-950">
            {formatVnd(calc.adCostAtTarget)}
          </div>
          <div className="mt-1 text-xs tabular-nums text-stone-500">
            Phí sàn + thuế: {formatVnd(calc.feeAmount)}
          </div>
        </div>

        <div
          className={`rounded-2xl border p-4 ${
            calc.netProfitPerOrder >= 0
              ? "border-[#c8ded1] bg-[#ebf3ee]"
              : "border-[#ecc8c5] bg-[#fdf0ef]"
          }`}
        >
          <div className="text-xs font-semibold text-stone-700">Lãi ròng mỗi đơn</div>
          <div
            className={`mt-1 text-2xl font-bold tabular-nums ${
              calc.netProfitPerOrder >= 0 ? "text-[#2c5e46]" : "text-[#a93730]"
            }`}
          >
            {formatVnd(calc.netProfitPerOrder)}
          </div>
          <div className="mt-1 text-xs tabular-nums text-stone-600">
            Biên lãi ròng: {calc.netMarginPct.toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
}
