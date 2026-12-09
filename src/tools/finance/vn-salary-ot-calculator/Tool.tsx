"use client";

import { useMemo, useState } from "react";
import type { ToolProps } from "@/lib/tool-types";

type Tab = "salary" | "ot" | "benefits";
const money = (n: number) => `${new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(Math.max(0, n))} ₫`;
const TAX_BANDS = [
  { limit: 5_000_000, rate: 0.05 }, { limit: 5_000_000, rate: 0.1 },
  { limit: 8_000_000, rate: 0.15 }, { limit: 14_000_000, rate: 0.2 },
  { limit: 20_000_000, rate: 0.25 }, { limit: 28_000_000, rate: 0.3 },
  { limit: Infinity, rate: 0.35 },
];
const REGIONS = [{ name: "Vùng I", wage: 5_310_000 }, { name: "Vùng II", wage: 4_730_000 }, { name: "Vùng III", wage: 4_140_000 }, { name: "Vùng IV", wage: 3_700_000 }];
const BASE_SALARY = 2_530_000;
function taxFor(taxable: number) {
  let left = Math.max(0, taxable), tax = 0;
  return TAX_BANDS.map((band) => {
    const amount = Math.min(left, band.limit);
    const due = amount * band.rate;
    left -= amount; tax += due;
    return { rate: band.rate, amount, due };
  }).map((row) => ({ ...row, taxTotal: tax }));
}
function deductions(gross: number, insuranceBase: number, dependents: number) {
  const insBase = Math.max(0, Math.min(gross, insuranceBase));
  const bhxh = insBase * 0.08, bhyt = insBase * 0.015, bhtn = insBase * 0.01;
  const taxable = Math.max(0, gross - bhxh - bhyt - bhtn - 11_000_000 - dependents * 4_400_000);
  const tax = taxFor(taxable).reduce((sum, row) => sum + row.due, 0);
  return { insBase, bhxh, bhyt, bhtn, taxable, tax, net: gross - bhxh - bhyt - bhtn - tax };
}
function Field({ label, value, onChange, min = 0, step = 1 }: { label: string; value: string; onChange: (v: string) => void; min?: number; step?: number }) {
  return <label className="block space-y-1.5 text-sm font-medium text-stone-700">{label}<input type="number" min={min} step={step} value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 tabular-nums text-stone-950 outline-none transition-colors focus:border-[#9a462c] focus:ring-3 focus:ring-[#9a462c]/15" /></label>;
}
function Result({ label, value, primary = false }: { label: string; value: string; primary?: boolean }) {
  return <div className={`rounded-xl border p-3 ${primary ? "border-[#9a462c] bg-[#9a462c] text-white" : "border-[#e6e1d6] bg-[#faf8f4] text-stone-800"}`}><div className="text-xs opacity-80">{label}</div><div className="mt-1 font-bold tabular-nums">{value}</div></div>;
}

export default function SalaryCalculator({ onStart, onComplete }: ToolProps) {
  const [tab, setTab] = useState<Tab>("salary");
  const [direction, setDirection] = useState("gross");
  const [amount, setAmount] = useState("30000000");
  const [dependents, setDependents] = useState("1");
  const [region, setRegion] = useState("0");
  const [customInsurance, setCustomInsurance] = useState(false);
  const [insuranceBase, setInsuranceBase] = useState("30000000");
  const [days, setDays] = useState("22");
  const [weekday, setWeekday] = useState("8");
  const [weekend, setWeekend] = useState("4");
  const [holiday, setHoliday] = useState("0");
  const [night, setNight] = useState(false);
  const [average, setAverage] = useState("15000000");
  const [years, setYears] = useState("5");
  const complete = () => onComplete();
  const input = (set: (v: string) => void) => (v: string) => { onStart(); set(v); complete(); };
  const payroll = useMemo(() => {
    const target = Math.max(0, Number(amount) || 0), dep = Math.max(0, Number(dependents) || 0);
    const base = customInsurance ? Math.max(0, Number(insuranceBase) || 0) : target;
    if (direction === "gross") return deductions(target, base, dep);
    let low = target, high = target * 5 + 100_000_000;
    for (let i = 0; i < 90; i++) { const mid = (low + high) / 2; if (deductions(mid, customInsurance ? Number(insuranceBase) || 0 : mid, dep).net < target) low = mid; else high = mid; }
    return deductions(high, customInsurance ? Number(insuranceBase) || 0 : high, dep);
  }, [amount, dependents, customInsurance, insuranceBase, direction]);
  const gross = direction === "gross" ? Math.max(0, Number(amount) || 0) : payroll.net + payroll.bhxh + payroll.bhyt + payroll.bhtn + payroll.tax;
  const bands = taxFor(payroll.taxable);
  const employer = payroll.insBase * 0.175 + payroll.insBase * 0.03 + payroll.insBase * 0.005;
  const ot = useMemo(() => {
    const hourly = (Number(amount) || 0) / Math.max(1, Number(days) || 22) / 8;
    const regularHours = Math.max(0, Number(weekday) || 0), weekendHours = Math.max(0, Number(weekend) || 0), holidayHours = Math.max(0, Number(holiday) || 0);
    const factor = night ? 1.3 : 1;
    const total = hourly * factor * (regularHours * 1.5 + weekendHours * 2 + holidayHours * 3);
    const taxFree = hourly * factor * (regularHours * 0.5 + weekendHours + holidayHours * 2);
    return { hourly, total, taxFree };
  }, [amount, days, weekday, weekend, holiday, night]);
  const benefits = useMemo(() => {
    const avg = Math.max(0, Number(average) || 0), yr = Math.max(0, Number(years) || 0), months = yr < 1 ? 0 : Math.min(12, yr < 3 ? 3 : Math.floor(yr) - 2);
    return { maternity: avg * 6 + BASE_SALARY * 2, months, unemployment: Math.min(avg * 0.6, REGIONS[Number(region)].wage * 5) };
  }, [average, years, region]);
  const sample = () => { onStart(); if (tab === "salary") { setDirection("gross"); setAmount("30000000"); setDependents("1"); setRegion("0"); setInsuranceBase("30000000"); } else if (tab === "ot") { setAmount("30000000"); setDays("22"); setWeekday("8"); setWeekend("4"); setHoliday("0"); setNight(false); } else { setAverage("15000000"); setYears("5"); } complete(); };

  return <div className="space-y-5">
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Nhóm tính lương">
      {[{ id: "salary", label: "Gross ↔ Net & Thuế TNCN" }, { id: "ot", label: "Làm thêm giờ (OT)" }, { id: "benefits", label: "Thai sản & BHTN" }].map((item) => <button key={item.id} role="tab" aria-selected={tab === item.id} onClick={() => { onStart(); setTab(item.id as Tab); complete(); }} className={`rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${tab === item.id ? "bg-[#9a462c] text-white" : "bg-[#f2efe7] text-stone-700 hover:bg-[#e8e2d5]"}`}>{item.label}</button>)}
      <button onClick={sample} className="ml-auto rounded-xl border border-[#e7cfc4] bg-[#f7ebe6]/60 px-3 py-2 text-sm font-semibold text-[#7b3f2b] transition-colors hover:bg-[#f7ebe6]">Dữ liệu mẫu</button>
    </div>
    {tab === "salary" && <div className="space-y-5"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <label className="block space-y-1.5 text-sm font-medium text-stone-700">Chiều tính<select value={direction} onChange={(e) => { onStart(); setDirection(e.target.value); complete(); }} className="w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15"><option value="gross">Gross → Net</option><option value="net">Net → Gross</option></select></label>
      <Field label={direction === "gross" ? "Lương thỏa thuận (Gross/tháng)" : "Net mong muốn/tháng"} value={amount} onChange={input(setAmount)} />
      <Field label="Số người phụ thuộc" value={dependents} onChange={input(setDependents)} />
      <label className="block space-y-1.5 text-sm font-medium text-stone-700">Vùng lương tối thiểu<select value={region} onChange={(e) => { onStart(); setRegion(e.target.value); complete(); }} className="w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15">{REGIONS.map((r, i) => <option key={r.name} value={i}>{r.name} · {money(r.wage)}</option>)}</select></label>
      <label className="flex items-center gap-2 self-end pb-3 text-sm text-stone-700"><input type="checkbox" checked={customInsurance} onChange={(e) => { onStart(); setCustomInsurance(e.target.checked); complete(); }} className="rounded border-[#dcd5c7] accent-[#9a462c]" />Tự nhập lương đóng bảo hiểm</label>
      {customInsurance && <Field label="Mức đóng bảo hiểm/tháng" value={insuranceBase} onChange={input(setInsuranceBase)} />}
    </div>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Result label="Lương Gross ước tính" value={money(gross)} /><Result label="BHXH · BHYT · BHTN (NLĐ)" value={money(payroll.bhxh + payroll.bhyt + payroll.bhtn)} /><Result label="Thuế TNCN ước tính" value={money(payroll.tax)} /><Result label="Lương Net thực nhận" value={money(payroll.net)} primary /></div>
    <div className="grid gap-4 lg:grid-cols-2"><section className="overflow-hidden rounded-xl border border-[#e6e1d6] bg-white"><h3 className="border-b border-[#e6e1d6] bg-[#faf8f4] px-4 py-3 font-bold text-stone-900">Chi tiết khấu trừ và căn cứ tính</h3><div className="divide-y divide-[#f0ece3] px-4 text-sm">{[["Căn cứ đóng bảo hiểm", payroll.insBase], ["BHXH (8%)", payroll.bhxh], ["BHYT (1,5%)", payroll.bhyt], ["BHTN (1%)", payroll.bhtn], ["Giảm trừ gia cảnh", 11_000_000 + Math.max(0, Number(dependents) || 0) * 4_400_000], ["Thu nhập tính thuế", payroll.taxable], ["Thuế TNCN", payroll.tax], ["Phần doanh nghiệp đóng (ước tính 21,5%)", employer]].map(([label, val]) => <div key={label} className="flex justify-between gap-4 py-2.5"><span className="text-stone-600">{label}</span><b className="text-right tabular-nums text-stone-950">{money(Number(val))}</b></div>)}</div></section>
      <section className="overflow-hidden rounded-xl border border-[#e6e1d6] bg-white"><h3 className="border-b border-[#e6e1d6] bg-[#faf8f4] px-4 py-3 font-bold text-stone-900">Thuế lũy tiến theo từng bậc</h3><div className="divide-y divide-[#f0ece3] px-4 text-sm">{bands.map((b, i) => <div key={i} className="flex justify-between gap-3 py-2.5"><span className="tabular-nums text-stone-600">Bậc {i + 1} · {(b.rate * 100).toFixed(0)}% trên {money(b.amount)}</span><b className="tabular-nums text-stone-950">{money(b.due)}</b></div>)}</div></section></div>
    </div>}
    {tab === "ot" && <div className="space-y-5"><p className="text-sm text-stone-600">Tiền giờ tham chiếu được tính từ lương tháng ÷ ngày công ÷ 8 giờ.</p><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><Field label="Lương tháng làm căn cứ" value={amount} onChange={input(setAmount)} /><Field label="Ngày công chuẩn (22–26)" value={days} onChange={input(setDays)} min={22} /><Field label="Giờ ngày thường (150%)" value={weekday} onChange={input(setWeekday)} /><Field label="Giờ cuối tuần (200%)" value={weekend} onChange={input(setWeekend)} /><Field label="Giờ lễ/Tết (300%)" value={holiday} onChange={input(setHoliday)} /><label className="flex items-center gap-2 self-end pb-3 text-sm text-stone-700"><input type="checkbox" checked={night} onChange={(e) => { onStart(); setNight(e.target.checked); complete(); }} className="rounded border-[#dcd5c7] accent-[#9a462c]" />Ca làm thêm vào ban đêm (+30% ước tính)</label></div><div className="grid gap-3 sm:grid-cols-3"><Result label="Lương giờ tham chiếu" value={money(ot.hourly)} /><Result label="Tổng tiền OT ước tính" value={money(ot.total)} primary /><Result label="Phần OT có thể miễn thuế" value={money(ot.taxFree)} /></div><p className="rounded-xl border border-[#e7d6b5] bg-[#fbf4e7] p-3 text-xs leading-5 text-[#805517]">Phần miễn thuế được ước tính là khoản trả cao hơn lương giờ ngày làm việc bình thường. Hệ số và phần tăng ca ban đêm tùy căn cứ tiền lương, lịch làm việc và quy định áp dụng.</p></div>}
    {tab === "benefits" && <div className="space-y-5"><div className="grid gap-4 sm:grid-cols-2"><Field label="Lương đóng BHXH bình quân 6 tháng" value={average} onChange={input(setAverage)} /><Field label="Số năm đã đóng BHTN" value={years} onChange={input(setYears)} /><label className="block space-y-1.5 text-sm font-medium text-stone-700">Vùng hưởng BHTN<select value={region} onChange={(e) => { onStart(); setRegion(e.target.value); complete(); }} className="w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15">{REGIONS.map((r, i) => <option key={r.name} value={i}>{r.name}</option>)}</select></label></div><div className="grid gap-3 sm:grid-cols-3"><Result label="Thai sản ước tính (6 tháng + 2 tháng cơ sở)" value={money(benefits.maternity)} primary /><Result label="Trợ cấp thất nghiệp/tháng (ước tính)" value={money(benefits.unemployment)} /><Result label="Số tháng hưởng ước tính" value={`${benefits.months} tháng`} /></div><p className="rounded-xl border border-[#e7d6b5] bg-[#fbf4e7] p-3 text-xs leading-5 text-[#805517]">Mô phỏng dùng lương cơ sở {money(BASE_SALARY)}; trợ cấp thất nghiệp ước tính 60% bình quân 6 tháng, tối đa 5 lần lương tối thiểu vùng và tối đa 12 tháng. Điều kiện, hồ sơ và mức hưởng chính thức do cơ quan có thẩm quyền xác định.</p></div>}
    <p className="border-t border-[#e6e1d6] pt-4 text-xs leading-5 text-stone-500">Kết quả chỉ mang tính tham khảo. Mức đóng bảo hiểm, giảm trừ và chính sách có thể thay đổi theo thời điểm, đối tượng và hồ sơ cá nhân.</p>
  </div>;
}
