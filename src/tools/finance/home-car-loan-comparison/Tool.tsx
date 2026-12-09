"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type Method = "decreasing" | "equal";
type Scenario = { name: string; promoRate: string; promoMonths: string; laterRate: string };
type Row = { month: number; rate: number; payment: number; principal: number; interest: number; balance: number };

const money = (value: number) =>
  `${new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(Math.round(value))} ₫`;
const numberValue = (value: string, fallback = 0) => {
  const n = Number(value.replace(/,/g, ""));
  return Number.isFinite(n) ? n : fallback;
};
const initialA: Scenario = { name: "A · Lãi suất cố định / ưu đãi", promoRate: "7.5", promoMonths: "24", laterRate: "10.5" };
const initialB: Scenario = { name: "B · Phương án đối chiếu", promoRate: "8.2", promoMonths: "12", laterRate: "11.2" };

function buildSchedule(principal: number, months: number, method: Method, scenario: Scenario): Row[] {
  let balance = principal;
  const rows: Row[] = [];
  for (let month = 1; month <= months && balance > 0; month += 1) {
    const annualRate = month <= Math.max(0, numberValue(scenario.promoMonths))
      ? numberValue(scenario.promoRate)
      : numberValue(scenario.laterRate);
    const monthlyRate = Math.max(0, annualRate) / 1200;
    const interest = balance * monthlyRate;
    const principalPart = method === "decreasing"
      ? Math.min(balance, principal / months)
      : Math.min(balance, monthlyRate === 0 ? balance / (months - month + 1) : balance * monthlyRate / (1 - Math.pow(1 + monthlyRate, -(months - month + 1))));
    const payment = principalPart + interest;
    balance = Math.max(0, balance - principalPart);
    rows.push({ month, rate: annualRate, payment, principal: principalPart, interest, balance });
  }
  return rows;
}

function downloadCsv(rowsA: Row[], rowsB: Row[]) {
  const csvCell = (value: string | number) => {
    const text = String(value);
    const safe = /^[=+@]/.test(text) || (/^-/.test(text) && !/^-\d+(?:\.\d+)?$/.test(text)) ? `'${text}` : text;
    return `"${safe.replaceAll('"', '""')}"`;
  };
  const lines = ["Kich ban,Thang,Lai suat nam (%),Thanh toan,Goc,Lai,Du no con lai"];
  for (const [label, rows] of [["A", rowsA], ["B", rowsB]] as const) {
    for (const row of rows) lines.push([label, row.month, row.rate, row.payment, row.principal, row.interest, row.balance].map(csvCell).join(","));
  }
  const blob = new Blob(["\uFEFF", lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "lich-tra-no-vay.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function HomeCarLoanComparisonTool({ onStart, onComplete }: ToolProps) {
  const [amountMode, setAmountMode] = useState<"loan" | "asset">("loan");
  const [amount, setAmount] = useState("2000000000");
  const [downPercent, setDownPercent] = useState("20");
  const [years, setYears] = useState("20");
  const [extraMonths, setExtraMonths] = useState("0");
  const [method, setMethod] = useState<Method>("decreasing");
  const [scenarioA, setScenarioA] = useState(initialA);
  const [scenarioB, setScenarioB] = useState(initialB);
  const [showAll, setShowAll] = useState(false);

  const loan = Math.max(0, amountMode === "asset"
    ? numberValue(amount) * (1 - Math.min(100, Math.max(0, numberValue(downPercent))) / 100)
    : numberValue(amount));
  const months = Math.min(600, Math.max(1, Math.round(numberValue(years) * 12 + numberValue(extraMonths))));
  const rowsA = useMemo(() => buildSchedule(loan, months, method, scenarioA), [loan, months, method, scenarioA]);
  const rowsB = useMemo(() => buildSchedule(loan, months, method, scenarioB), [loan, months, method, scenarioB]);
  useEffect(() => {
    if (loan > 0 && rowsA.length && rowsB.length) onComplete();
  }, [loan, rowsA, rowsB, onComplete]);
  const updateScenario = (which: "A" | "B", key: keyof Scenario, value: string) => {
    onStart();
    const setter = which === "A" ? setScenarioA : setScenarioB;
    setter((current) => ({ ...current, [key]: value }));
  };

  const scenarioCard = (label: string, scenario: Scenario, update: (key: keyof Scenario, value: string) => void) => (
    <section className="rounded-2xl border border-[#e6e1d6] bg-white p-4 sm:p-5">
      <h3 className="mb-4 font-bold text-stone-950">Kịch bản {label}</h3>
      <label className="mb-3 block text-xs font-semibold text-stone-600">Tên phương án
        <input value={scenario.name} onChange={(e) => update("name", e.target.value)} className="mt-1 w-full rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs font-semibold text-stone-600">Lãi ưu đãi (%/năm)
          <input type="number" min="0" step="0.1" value={scenario.promoRate} onChange={(e) => update("promoRate", e.target.value)} className="mt-1 w-full rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-base tabular-nums text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" />
        </label>
        <label className="text-xs font-semibold text-stone-600">Số tháng ưu đãi
          <input type="number" min="0" max={months} value={scenario.promoMonths} onChange={(e) => update("promoMonths", e.target.value)} className="mt-1 w-full rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-base tabular-nums text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" />
        </label>
        <label className="col-span-2 text-xs font-semibold text-stone-600">Lãi cố định cả kỳ hoặc sau ưu đãi (%/năm)
          <input type="number" min="0" step="0.1" value={scenario.laterRate} onChange={(e) => update("laterRate", e.target.value)} className="mt-1 w-full rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-base tabular-nums text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" />
        </label>
      </div>
    </section>
  );

  const resultCard = (name: string, rows: Row[]) => {
    const interest = rows.reduce((sum, row) => sum + row.interest, 0);
    const principal = rows.reduce((sum, row) => sum + row.principal, 0);
    const max = Math.max(...rows.map((row) => row.payment), 0);
    const first = rows[0]?.payment ?? 0;
    const last = rows.at(-1)?.payment ?? 0;
    const total = principal + interest;
    const interestShare = total ? interest / total * 100 : 0;
    return (
      <section className="rounded-2xl border border-[#e6dccb] bg-[#f7f3ea] p-4 sm:p-5">
        <h3 className="mb-4 font-bold text-stone-950">{name}</h3>
        <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
          {[ ["Tháng đầu", first], ["Tháng cao nhất", max], ["Tháng cuối", last], ["Tổng tiền lãi", interest] ].map(([label, value]) => (
            <div key={String(label)} className="rounded-xl border border-[#e6e1d6] bg-white p-3"><div className="text-xs text-stone-500">{label}</div><div className="mt-1 font-bold tabular-nums text-stone-950">{money(Number(value))}</div></div>
          ))}
        </div>
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-xs font-semibold tabular-nums text-stone-600"><span>Gốc {100 - interestShare | 0}%</span><span>Lãi {interestShare | 0}%</span></div>
          <div className="flex h-3 overflow-hidden rounded-full bg-[#d99b43]"><div className="bg-[#9a462c]" style={{ width: `${100 - interestShare}%` }} /></div>
          <div className="mt-1 text-right text-xs tabular-nums text-stone-500">Tổng thanh toán: {money(total)}</div>
        </div>
      </section>
    );
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#e6e1d6] bg-white p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-stone-950">Thông tin khoản vay</h2>
          <button type="button" onClick={() => { onStart(); setAmountMode("loan"); setAmount("2000000000"); setDownPercent("20"); setYears("20"); setExtraMonths("0"); setMethod("decreasing"); setScenarioA(initialA); setScenarioB(initialB); onComplete(); }} className="inline-flex items-center gap-1 text-xs font-semibold text-[#9a462c] transition-colors hover:text-[#7f3822]"><RotateCcw className="h-3.5 w-3.5" /> Dữ liệu mẫu</button>
        </div>
        <div className="mb-4 flex rounded-xl bg-[#f2efe7] p-1 text-sm">
          {([ ["loan", "Số tiền vay"], ["asset", "Giá tài sản & trả trước"] ] as const).map(([value, label]) => <button type="button" key={value} onClick={() => { onStart(); setAmountMode(value); }} className={`flex-1 rounded-lg px-3 py-2 font-semibold transition-colors ${amountMode === value ? "border border-[#e6e1d6] bg-white text-stone-950" : "text-stone-600 hover:text-stone-900"}`}>{label}</button>)}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs font-semibold text-stone-600">{amountMode === "loan" ? "Số tiền vay (₫)" : "Giá tài sản (₫)"}<input type="number" min="0" value={amount} onChange={(e) => { onStart(); setAmount(e.target.value); }} className="mt-1 w-full rounded-lg border border-[#dcd5c7] bg-white px-3 py-2.5 text-base tabular-nums text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" /></label>
          {amountMode === "asset" && <label className="text-xs font-semibold text-stone-600">Trả trước (%)<input type="number" min="0" max="100" value={downPercent} onChange={(e) => { onStart(); setDownPercent(e.target.value); }} className="mt-1 w-full rounded-lg border border-[#dcd5c7] bg-white px-3 py-2.5 text-base tabular-nums text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" /></label>}
          <label className="text-xs font-semibold text-stone-600">Thời hạn (năm)<input type="number" min="0" max="50" value={years} onChange={(e) => { onStart(); setYears(e.target.value); }} className="mt-1 w-full rounded-lg border border-[#dcd5c7] bg-white px-3 py-2.5 text-base tabular-nums text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" /></label>
          <label className="text-xs font-semibold text-stone-600">Thêm tháng<input type="number" min="0" max="11" value={extraMonths} onChange={(e) => { onStart(); setExtraMonths(e.target.value); }} className="mt-1 w-full rounded-lg border border-[#dcd5c7] bg-white px-3 py-2.5 text-base tabular-nums text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" /></label>
          <label className="text-xs font-semibold text-stone-600">Phương thức trả nợ<select value={method} onChange={(e) => { onStart(); setMethod(e.target.value as Method); }} className="mt-1 w-full rounded-lg border border-[#dcd5c7] bg-white px-3 py-2.5 text-sm text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15"><option value="decreasing">Dư nợ giảm dần (gốc đều)</option><option value="equal">Trả góp đều hàng tháng</option></select></label>
        </div>
        <p className="mt-3 text-xs tabular-nums text-stone-500">Khoản vay ước tính: <strong className="text-stone-800">{money(loan)}</strong> · {months} tháng</p>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {scenarioCard("A · Lãi suất cố định", scenarioA, (key, value) => updateScenario("A", key, value))}
        {scenarioCard("B · Đối chiếu ngân hàng / lãi tham chiếu", scenarioB, (key, value) => updateScenario("B", key, value))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">{resultCard(scenarioA.name || "Kịch bản A", rowsA)}{resultCard(scenarioB.name || "Kịch bản B", rowsB)}</div>

      <section className="overflow-hidden rounded-2xl border border-[#e6e1d6] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e1d6] p-4">
          <div><h2 className="font-bold text-stone-950">Lịch trả nợ chi tiết</h2><p className="text-xs text-stone-500">Gồm dư nợ đầu kỳ, tiền gốc, lãi và tổng thanh toán cho mỗi tháng.</p></div>
          <div className="flex gap-2">
            <button type="button" onClick={() => { onStart(); setShowAll((v) => !v); }} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">{showAll ? "Thu gọn" : "Xem đủ kỳ"}</button>
            <button type="button" onClick={() => { onStart(); downloadCsv(rowsA, rowsB); onComplete(); }} className="inline-flex items-center gap-1 rounded-lg bg-[#9a462c] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7f3822]"><Download className="h-3.5 w-3.5" /> Tải CSV</button>
          </div>
        </div>
        {([ ["A", scenarioA, rowsA], ["B", scenarioB, rowsB] ] as const).map(([label, scenario, rows]) => (
          <div key={label} className="border-b border-[#e6e1d6] last:border-b-0">
            <h3 className="bg-[#faf8f4] px-4 py-2 text-sm font-bold text-stone-800">{scenario.name || `Kịch bản ${label}`}</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-right text-xs tabular-nums">
                <thead className="text-stone-500"><tr>{["Tháng", "Lãi suất/năm", "Dư nợ đầu kỳ", "Tiền gốc", "Tiền lãi", "Thanh toán", "Dư nợ cuối kỳ"].map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr></thead>
                <tbody>{rows.slice(0, showAll ? undefined : 12).map((row) => <tr key={row.month} className="border-t border-[#f0ece3] text-stone-700"><td className="px-3 py-2">{row.month}</td><td className="px-3 py-2">{row.rate.toFixed(2)}%</td><td className="px-3 py-2">{money(row.balance + row.principal)}</td><td className="px-3 py-2">{money(row.principal)}</td><td className="px-3 py-2">{money(row.interest)}</td><td className="px-3 py-2 font-semibold text-stone-950">{money(row.payment)}</td><td className="px-3 py-2">{money(row.balance)}</td></tr>)}</tbody>
              </table>
              {!showAll && rows.length > 12 && <button type="button" onClick={() => setShowAll(true)} className="w-full border-t border-[#f0ece3] py-2 text-xs font-semibold text-[#9a462c] transition-colors hover:bg-[#faf8f4]">Còn {rows.length - 12} tháng · Xem toàn bộ lịch</button>}
            </div>
          </div>
        ))}
      </section>
      <p className="text-xs leading-relaxed text-stone-500">Kết quả chỉ mang tính tham khảo. Mô phỏng chưa bao gồm phí, bảo hiểm, lịch tính ngày thực tế, trả trước hạn hoặc các lần điều chỉnh lãi suất thả nổi khác. Hãy xác nhận bảng thanh toán và điều khoản với ngân hàng.</p>
    </div>
  );
}
