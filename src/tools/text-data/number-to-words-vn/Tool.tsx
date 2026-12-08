"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type Unit = "none" | "dong" | "vnd" | "usd";

const VI_ONES = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
const EN_ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const EN_TEENS = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const EN_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const EN_SCALES = ["", "thousand", "million", "billion", "trillion", "quadrillion"];
const QUICK_VALUES = ["1250000", "105004000", "2500000000"];

function readVietnameseGroup(value: number, full: boolean, style: "nghin" | "ngan", le: "le" | "linh") {
  const hundred = Math.floor(value / 100);
  const ten = Math.floor((value % 100) / 10);
  const one = value % 10;
  const parts: string[] = [];
  if (hundred > 0 || full) parts.push(`${VI_ONES[hundred]} trăm`);
  if (ten > 1) {
    parts.push(`${VI_ONES[ten]} mươi`);
    if (one === 1) parts.push("mốt");
    else if (one === 4) parts.push("tư");
    else if (one === 5) parts.push("lăm");
    else if (one > 0) parts.push(VI_ONES[one]);
  } else if (ten === 1) {
    parts.push(one === 5 ? "mười lăm" : `mười${one > 0 ? ` ${VI_ONES[one]}` : ""}`);
  } else if (one > 0) {
    if (hundred > 0 || full) parts.push(`${le === "le" ? "lẻ" : "linh"} ${VI_ONES[one]}`);
    else parts.push(VI_ONES[one]);
  }
  return parts.join(" ");
}

function readVietnameseInteger(value: string, style: "nghin" | "ngan", le: "le" | "linh") {
  const scales = ["", style, "triệu", "tỷ", `${style} tỷ`, "triệu tỷ"];
  const groups: number[] = [];
  for (let end = value.length; end > 0; end -= 3) groups.unshift(Number(value.slice(Math.max(0, end - 3), end)));
  const firstNonzero = groups.findIndex((n) => n > 0);
  if (firstNonzero < 0) return "không";
  return groups.slice(firstNonzero).map((group, offset) => {
    const i = firstNonzero + offset;
    if (group === 0) return "";
    const phrase = readVietnameseGroup(group, i !== firstNonzero && group < 100, style, le);
    const scale = scales[groups.length - 1 - i] ?? "";
    return phrase ? `${phrase}${scale ? ` ${scale}` : ""}` : "";
  }).filter(Boolean).join(" ");
}

function readEnglishGroup(value: number) {
  const parts: string[] = [];
  const hundred = Math.floor(value / 100);
  const remainder = value % 100;
  if (hundred) parts.push(`${EN_ONES[hundred]} hundred`);
  if (remainder >= 20) parts.push(`${EN_TENS[Math.floor(remainder / 10)]}${remainder % 10 ? `-${EN_ONES[remainder % 10]}` : ""}`);
  else if (remainder >= 10) parts.push(EN_TEENS[remainder - 10]);
  else if (remainder) parts.push(EN_ONES[remainder]);
  return parts.join(" ");
}

function readEnglishInteger(value: string) {
  const groups: number[] = [];
  for (let end = value.length; end > 0; end -= 3) groups.unshift(Number(value.slice(Math.max(0, end - 3), end)));
  const parts = groups.flatMap((n, i) => n ? [`${readEnglishGroup(n)}${EN_SCALES[groups.length - 1 - i] ? ` ${EN_SCALES[groups.length - 1 - i]}` : ""}`] : []);
  return parts.join(" ") || "zero";
}

function cleanInput(raw: string) {
  let s = raw.trim().replace(/[\s,]/g, "");
  // Accept a single comma or period as decimal separator; grouping marks can be repeated.
  if (raw.includes(",") && raw.includes(".")) s = raw.replace(/,/g, "").replace(/\s/g, "");
  if (!/^-?\d+(?:[.,]\d*)?$/.test(s)) return null;
  s = s.replace(",", ".");
  const negative = s.startsWith("-");
  const unsigned = negative ? s.slice(1) : s;
  const [integerRaw, fraction] = unsigned.split(".");
  const integer = integerRaw.replace(/^0+(?=\d)/, "");
  if (integer.length > 18 || (fraction?.length ?? 0) > 30) return null;
  return { negative, integer, fraction: fraction ?? "" };
}

function formattedNumber(parsed: NonNullable<ReturnType<typeof cleanInput>>, separator: "," | ".") {
  const grouped = parsed.integer.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  return `${parsed.negative ? "−" : ""}${grouped}${parsed.fraction ? `${separator === "," ? "." : ","}${parsed.fraction}` : ""}`;
}

function getResults(raw: string, unit: Unit, style: "nghin" | "ngan", le: "le" | "linh") {
  const parsed = cleanInput(raw);
  if (!parsed) return null;
  const viUnit = unit === "dong" ? " đồng" : unit === "vnd" ? " đồng" : unit === "usd" ? " đô la Mỹ" : "";
  const enUnit = unit === "dong" ? " dong" : unit === "vnd" ? " Vietnamese dong" : unit === "usd" ? " US dollars" : "";
  const fractionVi = parsed.fraction ? ` phẩy ${parsed.fraction.split("").map((d) => VI_ONES[Number(d)]).join(" ")}` : "";
  const fractionEn = parsed.fraction ? ` point ${parsed.fraction.split("").map((d) => EN_ONES[Number(d)]).join(" ")}` : "";
  const prefixVi = parsed.negative ? "âm " : "";
  const prefixEn = parsed.negative ? "minus " : "";
  return {
    formatted: formattedNumber(parsed, ","),
    vi: `${prefixVi}${readVietnameseInteger(parsed.integer, style, le)}${viUnit}${fractionVi}`,
    en: `${prefixEn}${readEnglishInteger(parsed.integer)}${enUnit}${fractionEn}`,
  };
}

export default function NumberToWordsTool({ onStart, onComplete }: ToolProps) {
  const [input, setInput] = useState("1250000");
  const [unit, setUnit] = useState<Unit>("none");
  const [thousandStyle, setThousandStyle] = useState<"nghin" | "ngan">("nghin");
  const [leStyle, setLeStyle] = useState<"le" | "linh">("le");
  const [copied, setCopied] = useState<"vi" | "en" | null>(null);
  const result = useMemo(() => getResults(input, unit, thousandStyle, leStyle), [input, unit, thousandStyle, leStyle]);

  const update = (fn: () => void) => { onStart(); fn(); onComplete(); };
  const copy = async (language: "vi" | "en") => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result[language]);
      setCopied(language);
      onComplete();
      window.setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <label htmlFor="amount-to-words" className="block text-sm font-semibold text-slate-700">Nhập số cần đọc</label>
        <input id="amount-to-words" inputMode="decimal" value={input} onChange={(e) => update(() => setInput(e.target.value))} placeholder="Ví dụ: 1250000 hoặc 1250.75" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg font-semibold text-slate-950 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
        <div className="flex flex-wrap gap-2" aria-label="Số mẫu">
          <span className="self-center text-xs font-medium text-slate-500">Dữ liệu mẫu:</span>
          {QUICK_VALUES.map((value) => <button key={value} type="button" onClick={() => update(() => setInput(value))} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50">{Number(value).toLocaleString("en-US")}</button>)}
        </div>
        {result ? <p className="text-sm text-slate-500">Số đã định dạng: <span className="font-mono font-semibold text-slate-800">{result.formatted}</span></p> : <p className="text-sm font-medium text-rose-600">Vui lòng nhập số hợp lệ, tối đa 18 chữ số phần nguyên và 30 chữ số thập phân.</p>}
      </section>

      <section className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
        <label className="space-y-1.5 text-sm font-semibold text-slate-700">Đơn vị tiền tệ
          <select value={unit} onChange={(e) => update(() => setUnit(e.target.value as Unit))} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal text-slate-800">
            <option value="none">Không đơn vị</option><option value="dong">Đồng</option><option value="vnd">VNĐ</option><option value="usd">USD</option>
          </select>
        </label>
        <label className="space-y-1.5 text-sm font-semibold text-slate-700">Cách đọc hàng nghìn
          <select value={thousandStyle} onChange={(e) => update(() => setThousandStyle(e.target.value as "nghin" | "ngan"))} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal text-slate-800"><option value="nghin">nghìn</option><option value="ngan">ngàn</option></select>
        </label>
        <label className="space-y-1.5 text-sm font-semibold text-slate-700">Cách đọc số 0 ở hàng chục
          <select value={leStyle} onChange={(e) => update(() => setLeStyle(e.target.value as "le" | "linh"))} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal text-slate-800"><option value="le">lẻ</option><option value="linh">linh</option></select>
        </label>
      </section>

      {result && <section className="grid gap-4 md:grid-cols-2">
        {(["vi", "en"] as const).map((language) => <article key={language} className="flex min-h-48 flex-col rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
          <div className="flex items-center justify-between gap-2"><h3 className="font-bold text-slate-800">{language === "vi" ? "Tiếng Việt" : "English"}</h3><button type="button" onClick={() => void copy(language)} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700">{copied === language ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}{copied === language ? "Đã sao chép" : "Sao chép"}</button></div>
          <p className="mt-4 text-lg font-semibold leading-relaxed text-blue-950">{result[language]}</p>
        </article>)}
      </section>}
      <p className="text-xs leading-relaxed text-slate-500">Phần thập phân được đọc từng chữ số sau từ “phẩy” (tiếng Việt) hoặc “point” (tiếng Anh), giữ nguyên chính xác các số 0.</p>
    </div>
  );
}
