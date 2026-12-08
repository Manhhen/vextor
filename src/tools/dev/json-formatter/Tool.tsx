"use client";

import { useState } from "react";
import { Check, Clipboard, Download, FileJson2, Sparkles, Trash2 } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type FormatAction = "pretty2" | "pretty4" | "minify" | "sort";
type Stats = { keys: number; depth: number; bytes: number };

const SAMPLE = `{
  "name": "viettools-hub",
  "version": 1,
  "features": ["format", "validate", "sort"],
  "settings": {"indent": 2, "enabled": true},
  "description": "Công cụ xử lý JSON ngay trên trình duyệt"
}`;

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([a], [b]) => a.localeCompare(b, "vi"))
        .map(([key, item]) => [key, sortKeys(item)])
    );
  }
  return value;
}

function measure(value: unknown, formatted: string): Stats {
  let keys = 0;
  let depth = 0;
  const visit = (item: unknown, level: number) => {
    depth = Math.max(depth, level);
    if (Array.isArray(item)) item.forEach((child) => visit(child, level + 1));
    else if (item !== null && typeof item === "object") {
      const entries = Object.entries(item as Record<string, unknown>);
      keys += entries.length;
      entries.forEach(([, child]) => visit(child, level + 1));
    }
  };
  visit(value, 0);
  return { keys, depth, bytes: new Blob([formatted]).size };
}

function getErrorLocation(error: unknown, source: string): { line: number; column: number } {
  const message = error instanceof Error ? error.message : "";
  const position = message.match(/(?:position|at)\s+(\d+)/i);
  let offset = position ? Number(position[1]) : -1;
  const lineColumn = message.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  if (offset < 0 && lineColumn) return { line: Number(lineColumn[1]), column: Number(lineColumn[2]) };
  if (offset < 0) {
    const token = message.match(/Unexpected token\s+['"]?(.{1,8}?)['"]?(?:,|\s|$)/i)?.[1];
    if (token) offset = source.indexOf(token);
  }
  if (offset < 0) offset = source.length;
  const before = source.slice(0, Math.min(offset, source.length));
  const lines = before.split("\n");
  return { line: lines.length, column: (lines[lines.length - 1] ?? "").length + 1 };
}

function prettyError(error: unknown, source: string): string {
  const message = error instanceof Error ? error.message : "JSON không hợp lệ.";
  const location = getErrorLocation(error, source);
  let hint = "Hãy kiểm tra dấu ngoặc, dấu phẩy và dấu nháy kép quanh vị trí này.";
  if (/property name|double-quoted/i.test(message)) hint = "Tên thuộc tính cần đặt trong dấu nháy kép, ví dụ: \"name\".";
  else if (/end of json|end of data|unexpected end/i.test(message)) hint = "JSON chưa hoàn chỉnh; hãy kiểm tra dấu ngoặc đóng và giá trị cuối.";
  else if (/after property|expected.*comma/i.test(message)) hint = "Có thể bạn đang thiếu dấu phẩy giữa các thuộc tính.";
  return `JSON chưa hợp lệ (ước tính dòng ${location.line}, cột ${location.column}). ${hint}`;
}

export default function JsonFormatterTool({ onStart, onComplete }: ToolProps) {
  const [input, setInput] = useState(SAMPLE);
  const [result, setResult] = useState("");
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const format = (action: FormatAction, source = input) => {
    onStart();
    setError("");
    setCopied(false);
    try {
      const parsed: unknown = JSON.parse(source);
      const value = action === "sort" ? sortKeys(parsed) : parsed;
      const output = action === "minify" ? JSON.stringify(value) : JSON.stringify(value, null, action === "pretty4" ? 4 : 2);
      setResult(output);
      setStats(measure(value, output));
      onComplete();
    } catch (cause) {
      setResult("");
      setStats(null);
      setError(prettyError(cause, source));
    }
  };

  const updateInput = (value: string) => {
    onStart();
    setInput(value);
    setResult("");
    setStats(null);
    setError("");
  };

  const copyResult = async () => {
    if (!result) return;
    onStart();
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      onComplete();
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Không thể sao chép. Hãy kiểm tra quyền truy cập clipboard của trình duyệt.");
    }
  };

  const downloadResult = () => {
    if (!result) return;
    onStart();
    const url = URL.createObjectURL(new Blob([result], { type: "application/json;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "formatted.json";
    anchor.click();
    URL.revokeObjectURL(url);
    onComplete();
  };

  const buttonClass = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => format("pretty2")} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"><Sparkles className="h-4 w-4" />Làm đẹp 2 spaces</button>
        <button type="button" onClick={() => format("pretty4")} className={buttonClass}>Làm đẹp 4 spaces</button>
        <button type="button" onClick={() => format("minify")} className={buttonClass}>Thu gọn</button>
        <button type="button" onClick={() => format("sort")} className={buttonClass}>Sắp xếp key A-Z</button>
        <button type="button" onClick={() => { updateInput(SAMPLE); format("pretty2", SAMPLE); }} className={buttonClass}>Dữ liệu mẫu</button>
        <button type="button" onClick={() => { onStart(); setInput(""); setResult(""); setStats(null); setError(""); }} className={buttonClass}><Trash2 className="mr-1 inline h-4 w-4" />Xóa</button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="space-y-2">
          <label htmlFor="json-input" className="text-sm font-semibold text-slate-700">JSON đầu vào</label>
          <textarea id="json-input" value={input} onChange={(event) => updateInput(event.target.value)} spellCheck={false} placeholder="Dán JSON vào đây..." className="min-h-80 w-full resize-y rounded-xl border border-slate-300 bg-slate-950 p-4 font-mono text-sm leading-6 text-slate-100 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
        </section>
        <section className="space-y-2">
          <div className="flex min-h-7 items-center justify-between gap-2">
            <label htmlFor="json-output" className="text-sm font-semibold text-slate-700">Kết quả</label>
            <div className="flex gap-2">
              <button type="button" onClick={() => void copyResult()} disabled={!result} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">{copied ? <Check className="h-3.5 w-3.5" /> : <Clipboard className="h-3.5 w-3.5" />}{copied ? "Đã sao chép" : "Sao chép kết quả"}</button>
              <button type="button" onClick={downloadResult} disabled={!result} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"><Download className="h-3.5 w-3.5" />Tải .json</button>
            </div>
          </div>
          <textarea id="json-output" readOnly value={result} spellCheck={false} placeholder="Kết quả sẽ xuất hiện ở đây..." className="min-h-80 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-800 outline-none" />
        </section>
      </div>

      {error ? <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800"><FileJson2 className="mr-2 inline h-4 w-4" />{error}</div> : null}
      {stats ? <div className="flex flex-wrap gap-x-5 gap-y-2 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600"><span><strong className="text-slate-900">{stats.keys}</strong> keys</span><span><strong className="text-slate-900">{stats.depth}</strong> độ sâu tối đa</span><span><strong className="text-slate-900">{new Intl.NumberFormat("vi-VN").format(stats.bytes)} bytes</strong> sau định dạng</span></div> : null}
    </div>
  );
}
