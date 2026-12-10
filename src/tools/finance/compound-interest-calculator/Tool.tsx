"use client";

import { useState, type FormEvent } from "react";
import type { ToolProps } from "@/lib/tool-types";

type Year = { year: number; balance: number; deposits: number };
const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const fieldClass = "mt-1.5 block w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-base text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-2 focus:ring-[#9a462c]/20";

const fields = [
  { name: "initial", label: "Vốn ban đầu (đồng)", sample: 10000000, max: 1e15, min: 0, step: 1 },
  { name: "monthly", label: "Góp mỗi tháng (đồng)", sample: 1000000, max: 1e15, min: 0, step: 1 },
  { name: "years", label: "Thời gian (năm)", sample: 5, max: 50, min: 1, step: 1 },
  { name: "interest", label: "Lãi suất danh nghĩa (%/năm)", sample: 7, max: 100, min: 0, step: "any" },
] as const;

export default function CompoundInterestCalculator({ onStart, onComplete }: ToolProps) {
  const [rows, setRows] = useState<Year[]>([]);

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onStart();
    const data = new FormData(event.currentTarget);
    const initial = Number(data.get("initial"));
    const monthly = Number(data.get("monthly"));
    const years = Number(data.get("years"));
    const annualRate = Number(data.get("interest")) / 100;
    const compounding = Number(data.get("compounding"));
    const monthlyRate = Math.expm1(Math.log1p(annualRate / compounding) * (compounding / 12));

    const nextRows: Year[] = [];
    let balance = initial;
    for (let year = 1; year <= years; year += 1) {
      for (let month = 0; month < 12; month += 1) {
        balance += balance * monthlyRate + monthly;
      }
      nextRows.push({ year, balance, deposits: initial + monthly * year * 12 });
    }

    setRows(nextRows);
    onComplete();
  }

  const final = rows.at(-1);

  return (
    <form onSubmit={calculate} onChange={() => { onStart(); setRows([]); }} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="text-sm font-semibold text-stone-800">
            {field.label}
            <input className={fieldClass} name={field.name} type="number"
              inputMode={field.step === "any" ? "decimal" : "numeric"} defaultValue={field.sample}
              min={field.min} max={field.max} step={field.step} required />
          </label>
        ))}
        <label className="text-sm font-semibold text-stone-800 sm:col-span-2">
          Kỳ ghép lãi
          <select name="compounding" defaultValue="12" className={fieldClass}>
            <option value="12">Hằng tháng</option>
            <option value="4">Hằng quý</option>
            <option value="2">Nửa năm</option>
            <option value="1">Hằng năm</option>
          </select>
        </label>
      </div>
      <p className="text-sm text-stone-600">Khoản góp được cộng vào cuối mỗi tháng. Bảng ước tính dùng lãi suất cố định và chưa tính thuế hoặc phí.</p>
      <button type="submit" className="w-full rounded-xl bg-[#9a462c] px-4 py-2.5 font-semibold text-white hover:bg-[#7f3822] sm:w-auto">
        Tính lãi kép
      </button>
      {final && (
        <>
          <dl aria-live="polite" className="grid gap-2 sm:grid-cols-3">
            {[
              { label: "Số dư sau " + final.year + " năm", value: final.balance },
              { label: "Tổng vốn góp", value: final.deposits },
              { label: "Tiền lãi ước tính", value: Math.max(0, final.balance - final.deposits) },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-xl border border-[#e6e1d6] bg-[#f7f4ee] p-3.5">
                <dt className="text-sm text-stone-600">{label}</dt>
                <dd className="mt-1 break-words text-lg font-bold tabular-nums text-stone-950">{money.format(value)}</dd>
              </div>
            ))}
          </dl>
          <div tabIndex={0} role="region" aria-label="Bảng lãi kép theo năm" className="max-h-96 overflow-auto rounded-xl border border-[#e6e1d6] focus-visible:outline-2 focus-visible:outline-[#9a462c]">
            <table className="w-full min-w-[26rem] text-right text-sm tabular-nums">
              <thead className="sticky top-0 bg-[#f7f4ee] text-stone-700">
                <tr>
                  <th scope="col" className="px-3 py-2">Năm</th>
                  <th scope="col" className="px-3 py-2">Vốn góp</th>
                  <th scope="col" className="px-3 py-2">Tiền lãi</th>
                  <th scope="col" className="px-3 py-2">Số dư</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {rows.map(({ year, balance, deposits }) => (
                  <tr key={year}>
                    <th scope="row" className="px-3 py-2 font-semibold text-stone-700">{year}</th>
                    <td className="px-3 py-2">{money.format(deposits)}</td>
                    <td className="px-3 py-2">{money.format(Math.max(0, balance - deposits))}</td>
                    <td className="px-3 py-2 font-semibold">{money.format(balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </form>
  );
}
