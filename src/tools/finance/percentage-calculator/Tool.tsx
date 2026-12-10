"use client";

import { useState, type FormEvent } from "react";
import type { ToolProps } from "@/lib/tool-types";

const modes = {
  amount: { name: "Tính phần trăm của một số", labels: ["Giá trị gốc", "Tỷ lệ (%)"], sample: ["240", "15"], formula: "Giá trị gốc × tỷ lệ ÷ 100" },
  ratio: { name: "Tìm tỷ lệ phần trăm", labels: ["Giá trị thành phần", "Tổng giá trị"], sample: ["42", "60"], formula: "Giá trị thành phần ÷ tổng giá trị × 100" },
  change: { name: "Tính phần trăm tăng giảm", labels: ["Giá trị ban đầu", "Giá trị mới"], sample: ["250", "300"], formula: "(Giá trị mới − giá trị ban đầu) ÷ |giá trị ban đầu| × 100" },
  discount: { name: "Tính giá sau giảm", labels: ["Giá gốc (đồng)", "Mức giảm (%)"], sample: ["500000", "20"], formula: "Giá gốc × (1 − mức giảm ÷ 100)" },
} as const;

type Mode = keyof typeof modes;

const fieldClass = "mt-1.5 block w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-base text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-2 focus:ring-[#9a462c]/20";
const number = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 6 });

export default function PercentageCalculator({ onStart, onComplete }: ToolProps) {
  const [mode, setMode] = useState<Mode>("amount");
  const [first, setFirst] = useState<string>(modes.amount.sample[0]);
  const [second, setSecond] = useState<string>(modes.amount.sample[1]);
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");

  function beginEdit() {
    onStart();
    setResult(null);
    setError("");
  }

  function changeMode(next: Mode) {
    beginEdit();
    setMode(next);
    setFirst(modes[next].sample[0]);
    setSecond(modes[next].sample[1]);
  }

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    beginEdit();
    const a = Number(first);
    const b = Number(second);
    if (!first || !second || !Number.isFinite(a) || !Number.isFinite(b)) {
      setError("Hãy nhập hai giá trị số.");
      return;
    }

    let answer: number;
    switch (mode) {
      case "amount":
        answer = a * (b / 100);
        break;
      case "ratio":
        if (b === 0) {
          setError("Tổng giá trị phải khác 0.");
          return;
        }
        answer = (a / b) * 100;
        break;
      case "change":
        if (a === 0) {
          setError("Giá trị ban đầu phải khác 0.");
          return;
        }
        answer = ((b - a) / Math.abs(a)) * 100;
        break;
      case "discount":
        if (a < 0 || b < 0 || b > 100) {
          setError("Giá gốc phải từ 0 đồng và mức giảm từ 0% đến 100%.");
          return;
        }
        answer = a * (1 - b / 100);
        break;
    }
    if (!Number.isFinite(answer)) {
      setError("Kết quả vượt phạm vi tính. Hãy dùng giá trị nhỏ hơn.");
      return;
    }
    setResult(answer === 0 ? 0 : answer);
    onComplete();
  }

  const unit = mode === "ratio" || mode === "change" ? "%" : mode === "discount" ? " ₫" : "";

  return (
    <form noValidate onSubmit={calculate} className="space-y-5">
      <label className="block text-sm font-semibold text-stone-800">
        Phép tính
        <select className={fieldClass} value={mode} onChange={(event) => changeMode(event.target.value as Mode)}>
          {Object.entries(modes).map(([id, option]) => <option key={id} value={id}>{option.name}</option>)}
        </select>
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold text-stone-800">
          {modes[mode].labels[0]}
          <input className={fieldClass} type="number" inputMode="decimal" step="any" required value={first} onChange={(event) => { beginEdit(); setFirst(event.target.value); }} />
        </label>
        <label className="text-sm font-semibold text-stone-800">
          {modes[mode].labels[1]}
          <input className={fieldClass} type="number" inputMode="decimal" step="any" required value={second} onChange={(event) => { beginEdit(); setSecond(event.target.value); }} />
        </label>
      </div>
      <button type="submit" className="w-full rounded-xl bg-[#9a462c] px-4 py-2.5 font-semibold text-white hover:bg-[#7f3822] sm:w-auto">
        Tính phần trăm
      </button>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div aria-live="polite" className="rounded-xl border border-[#e6e1d6] bg-[#f7f4ee] p-4">
        <p className="text-sm text-stone-700">Công thức: {modes[mode].formula}</p>
        {result !== null && (
          <>
            <p className="mt-2 break-words text-2xl font-bold tabular-nums text-stone-950">
              {mode === "change" && result > 0 ? "+" : ""}{number.format(result)}{unit}
            </p>
            {mode === "discount" && <p className="mt-1 text-sm text-stone-600">Tiết kiệm {number.format(Number(first) - result)} ₫</p>}
          </>
        )}
      </div>
    </form>
  );
}
