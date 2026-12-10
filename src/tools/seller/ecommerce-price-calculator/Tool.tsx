"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolProps } from "@/lib/tool-types";

const PLATFORMS = {
  shopee: { label: "Shopee Thường", fixed: 4, payment: 5, promo: 0 },
  mall: { label: "Shopee Mall", fixed: 6, payment: 5, promo: 0 },
  tiktok: { label: "TikTok Shop", fixed: 5, payment: 5, promo: 0 },
  lazada: { label: "Lazada", fixed: 4, payment: 4, promo: 0 },
} as const;
type Platform = keyof typeof PLATFORMS;

const money = (n: number) =>
  `${new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(Math.max(0, Math.round(n)))} ₫`;
const percent = (n: number) => `${new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 }).format(n)}%`;
const parse = (value: string) => {
  const n = Number(value.replace(/,/g, "."));
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

export default function EcommercePriceCalculator({ onStart, onComplete }: ToolProps) {
  const [platform, setPlatform] = useState<Platform>("shopee");
  const [cost, setCost] = useState("100000");
  const [handling, setHandling] = useState("5000");
  const [profitMode, setProfitMode] = useState<"amount" | "percent">("amount");
  const [profitTarget, setProfitTarget] = useState("30000");
  const [fixedFee, setFixedFee] = useState("4");
  const [paymentFee, setPaymentFee] = useState("5");
  const [promoFee, setPromoFee] = useState("0");
  const [affiliateFee, setAffiliateFee] = useState("0");
  const [taxFee, setTaxFee] = useState("1.5");
  const [returnRate, setReturnRate] = useState("2");
  const [markup, setMarkup] = useState("10");

  const updateNumber = (setter: (value: string) => void) => (value: string) => {
    onStart();
    setter(value);
  };
  const choosePlatform = (key: Platform) => {
    onStart();
    setPlatform(key);
    setFixedFee(String(PLATFORMS[key].fixed));
    setPaymentFee(String(PLATFORMS[key].payment));
    setPromoFee(String(PLATFORMS[key].promo));
  };
  const loadSample = () => {
    onStart();
    setPlatform("shopee"); setCost("100000"); setHandling("5000");
    setProfitMode("amount"); setProfitTarget("30000"); setFixedFee("4");
    setPaymentFee("5"); setPromoFee("3"); setAffiliateFee("5"); setTaxFee("1.5");
    setReturnRate("2"); setMarkup("10");
  };

  const result = useMemo(() => {
    const base = parse(cost);
    const pack = parse(handling);
    const targetProfit = profitMode === "amount" ? parse(profitTarget) : base * parse(profitTarget) / 100;
    const rates = [fixedFee, paymentFee, promoFee, affiliateFee, taxFee, returnRate].map((x) => parse(x) / 100);
    const feeRate = rates.reduce((a, b) => a + b, 0);
    const denominator = 1 - feeRate;
    const minimum = denominator > 0 ? (base + pack + targetProfit) / denominator : 0;
    const fees = rates.map((rate) => minimum * rate);
    const net = minimum - fees.reduce((a, b) => a + b, 0) - base - pack;
    return { base, pack, targetProfit, feeRate, denominator, minimum, fees, net };
  }, [cost, handling, profitMode, profitTarget, fixedFee, paymentFee, promoFee, affiliateFee, taxFee, returnRate]);

  const valid = result.base > 0 && result.denominator > 0;
  const suggested = valid ? result.minimum * (1 + parse(markup) / 100) : 0;
  useEffect(() => {
    if (valid) onComplete();
  }, [valid, result.minimum, onComplete]);
  const feeRows = [
    ["Phí cố định sàn", result.fees[0], fixedFee], ["Phí thanh toán", result.fees[1], paymentFee],
    ["Freeship Xtra / Voucher Xtra", result.fees[2], promoFee], ["Phí Affiliate KOC", result.fees[3], affiliateFee],
    ["Thuế hộ kinh doanh (tham khảo)", result.fees[4], taxFee], ["Dự phòng hoàn đơn", result.fees[5], returnRate],
  ] as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e6e1d6] bg-[#faf8f4] p-4">
        <label className="flex items-center gap-3 text-sm font-semibold text-stone-700">Sàn bán hàng
          <select value={platform} onChange={(e) => choosePlatform(e.target.value as Platform)} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15">
            {Object.entries(PLATFORMS).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
          </select>
        </label>
        <button type="button" onClick={loadSample} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Dữ liệu mẫu</button>
      </div>

      <section className="space-y-4">
        <h2 className="text-base font-bold text-stone-950">Chi phí và lợi nhuận mục tiêu</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <NumberField label="Giá vốn sản phẩm" value={cost} onChange={updateNumber(setCost)} suffix="₫" />
          <NumberField label="Đóng gói / nhân công" value={handling} onChange={updateNumber(setHandling)} suffix="₫" />
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-stone-700">Lợi nhuận mong muốn</label>
            <div className="flex rounded-xl border border-[#dcd5c7] bg-white transition-colors focus-within:border-[#9a462c] focus-within:ring-3 focus-within:ring-[#9a462c]/15">
              <input type="number" min="0" step="any" value={profitTarget} onChange={(e) => updateNumber(setProfitTarget)(e.target.value)} className="min-w-0 flex-1 rounded-l-xl px-3 py-3 tabular-nums text-stone-950 focus:outline-none" />
              <select value={profitMode} onChange={(e) => { onStart(); setProfitMode(e.target.value as "amount" | "percent"); }} aria-label="Cách nhập lợi nhuận" className="rounded-r-xl border-l border-[#e6e1d6] bg-[#faf8f4] px-3 text-sm font-medium text-stone-800 focus:outline-none">
                <option value="amount">₫</option><option value="percent">% giá vốn</option>
              </select>
            </div>
            <p className="text-xs tabular-nums text-stone-500">Tương ứng {money(result.targetProfit)} trước khi trừ các khoản phí sàn.</p>
          </div>
          <NumberField label="Đệm giá niêm yết" value={markup} onChange={updateNumber(setMarkup)} suffix="%" hint="Khoảng đệm tham khảo trước khi tạo mã giảm giá." />
        </div>
      </section>

      <section className="space-y-3">
        <div><h2 className="text-base font-bold text-stone-950">Tỷ lệ khấu trừ dự kiến</h2><p className="mt-1 text-xs text-stone-500">Mức sàn được điền tham khảo; bạn có thể tự chỉnh mọi tỷ lệ theo biểu phí shop.</p></div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <NumberField label="Phí cố định sàn" value={fixedFee} onChange={updateNumber(setFixedFee)} suffix="%" />
          <NumberField label="Phí thanh toán" value={paymentFee} onChange={updateNumber(setPaymentFee)} suffix="%" />
          <NumberField label="Freeship Xtra / Voucher Xtra" value={promoFee} onChange={updateNumber(setPromoFee)} suffix="%" />
          <NumberField label="Phí Affiliate KOC" value={affiliateFee} onChange={updateNumber(setAffiliateFee)} suffix="%" />
          <NumberField label="Thuế hộ kinh doanh" value={taxFee} onChange={updateNumber(setTaxFee)} suffix="%" hint="Mặc định 1,5%; hãy xác nhận nghĩa vụ áp dụng cho bạn." />
          <NumberField label="Tỷ lệ hoàn đơn dự phòng" value={returnRate} onChange={updateNumber(setReturnRate)} suffix="%" hint="Tính như khoản dự phòng trên giá bán." />
        </div>
      </section>

      <section className="rounded-2xl border border-[#e7cfc4] bg-[#f7ebe6]/60 p-5">
        {valid ? <>
          <p className="text-sm font-medium text-stone-600">Giá bán tối thiểu để đạt lãi mục tiêu</p>
          <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums text-stone-950 sm:text-4xl">{money(result.minimum)}</p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#e6e1d6] bg-white p-3"><p className="text-xs text-stone-500 tabular-nums">Giá niêm yết gợi ý (+{percent(parse(markup))})</p><p className="mt-1 text-xl font-bold tabular-nums text-stone-950">{money(suggested)}</p></div>
            <div className="rounded-xl border border-[#e6e1d6] bg-white p-3"><p className="text-xs text-stone-500">Lãi ròng ước tính tại giá tối thiểu</p><p className="mt-1 text-xl font-bold tabular-nums text-[#2c5e46]">{money(result.net)} <span className="text-sm font-medium">({percent(result.minimum ? result.net / result.minimum * 100 : 0)} giá bán)</span></p></div>
          </div>
        </> : <p className="font-semibold text-[#a93730]">Nhập giá vốn lớn hơn 0 và đảm bảo tổng phí nhỏ hơn 100% để tính giá.</p>}
      </section>

      <section>
        <h2 className="mb-3 text-base font-bold text-stone-950">Phân tích tại giá bán tối thiểu</h2>
        <div className="overflow-hidden rounded-xl border border-[#e6e1d6] bg-white">
          <div className="flex justify-between bg-[#faf8f4] px-4 py-3 text-sm font-semibold text-stone-800"><span>Khoản mục</span><span>Số tiền ước tính</span></div>
          <div className="divide-y divide-[#f0ece3]">
            <Row label="Giá vốn" value={money(result.base)} />
            <Row label="Đóng gói / nhân công" value={money(result.pack)} />
            {feeRows.map(([label, amount, rate]) => <Row key={label} label={`${label} (${percent(parse(rate))})`} value={`− ${money(amount)}`} muted />)}
            <Row label="Tổng tỷ lệ phí" value={percent(result.feeRate * 100)} />
            <Row label="Lợi nhuận ròng ước tính" value={money(result.net)} strong />
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-stone-500">Công thức: (giá vốn + đóng gói/nhân công + lãi mục tiêu) ÷ (1 − tổng tỷ lệ phí). Các mức phí và dự phòng hoàn đơn là ước tính theo % giá bán; kết quả chưa gồm quảng cáo, chi phí cố định hoặc các khoản bạn chưa nhập.</p>
      </section>
    </div>
  );
}

function NumberField({ label, value, onChange, suffix, hint }: { label: string; value: string; onChange: (value: string) => void; suffix: string; hint?: string }) {
  return <div className="space-y-2">
    <label className="block text-sm font-semibold text-stone-700">{label}</label>
    <div className="flex rounded-xl border border-[#dcd5c7] bg-white transition-colors focus-within:border-[#9a462c] focus-within:ring-3 focus-within:ring-[#9a462c]/15">
      <input type="number" min="0" step="any" value={value} onChange={(e) => onChange(e.target.value)} className="w-full min-w-0 rounded-l-xl px-3 py-3 tabular-nums text-stone-950 focus:outline-none" />
      <span className="flex items-center rounded-r-xl border-l border-[#e6e1d6] bg-[#faf8f4] px-3 text-sm text-stone-500">{suffix}</span>
    </div>
    {hint && <p className="text-xs text-stone-500">{hint}</p>}
  </div>;
}

function Row({ label, value, muted = false, strong = false }: { label: string; value: string; muted?: boolean; strong?: boolean }) {
  return <div className={`flex justify-between gap-4 px-4 py-3 text-sm ${muted ? "text-stone-600" : "text-stone-800"} ${strong ? "font-bold text-[#2c5e46]" : ""}`}><span>{label}</span><span className="shrink-0 text-right font-semibold tabular-nums">{value}</span></div>;
}
