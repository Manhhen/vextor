"use client";

import { useMemo, useState } from "react";
import * as XLSX from "xlsx";
import { Check, Copy, Download, FileUp, Printer, Table2 } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type Row = Record<string, unknown>;
type Tab = "data" | "markdown";

const SAMPLE_ROWS: Row[] = [
  { ten: "Nguyễn An", email: "an@example.com", thanh_pho: "Hà Nội", don_hang: 3 },
  { ten: "Trần Bình", email: "binh@example.com", thanh_pho: "Đà Nẵng", don_hang: 5 },
  { ten: "Lê Chi", email: "chi@example.com", thanh_pho: "TP. Hồ Chí Minh", don_hang: 2 },
];
const SAMPLE_MD = `# Báo cáo bán hàng\n\nĐây là **bản tóm tắt** doanh số tháng này.\n\n## Kết quả chính\n\n- Doanh thu tăng *12%* so với tháng trước.\n- Có 10 đơn hàng mới.\n\n> Tiếp tục theo dõi hiệu quả từng kênh.\n\n[Đọc hướng dẫn](https://example.com)\n\n\`\`\`js\nconst growth = 12;\n\`\`\``;

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

function inlineMarkdown(value: string): string {
  let html = escapeHtml(value);
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  // Only emit links with explicit HTTP(S) schemes; all source text was escaped above.
  html = html.replace(/!\[([^\]]*)\]\(([^\s)]+)\)/gi, (_match, alt: string, url: string) => {
    const safeUrl = safeHttpUrl(url);
    return safeUrl ? `<img src="${safeUrl}" alt="${alt}" />` : alt;
  });
  html = html.replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, (_match, label: string, url: string) => {
    const safeUrl = safeHttpUrl(url);
    return safeUrl ? `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${label}</a>` : label;
  });
  return html;
}

function safeHttpUrl(escapedUrl: string): string | null {
  // Escaped input cannot introduce markup. Restrict schemes before it enters an attribute.
  const decodedUrl = escapedUrl.replaceAll("&amp;", "&");
  if (!/^https?:\/\//i.test(decodedUrl)) return null;
  try {
    const url = new URL(decodedUrl);
    return url.protocol === "http:" || url.protocol === "https:" ? escapeHtml(url.href) : null;
  } catch {
    return null;
  }
}

function csvSafeValue(value: unknown): unknown {
  if (typeof value !== "string") return value;
  if (/^[=+@]/.test(value) || (/^-/.test(value) && !/^-\d+(?:\.\d+)?$/.test(value))) return `'${value}`;
  return value;
}

function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const output: string[] = [];
  let paragraph: string[] = [];
  let list: "ul" | "ol" | null = null;
  let code: string[] | null = null;
  const flushParagraph = () => {
    if (paragraph.length) output.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
    paragraph = [];
  };
  const flushList = () => {
    if (list) output.push(`</${list}>`);
    list = null;
  };
  for (const line of lines) {
    if (code) {
      if (line.startsWith("```")) {
        output.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
        code = null;
      } else code.push(line);
      continue;
    }
    if (line.startsWith("```")) {
      flushParagraph(); flushList(); code = [];
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    const item = line.match(/^\s*([-*+] |\d+\. )(.+)$/);
    if (heading) {
      flushParagraph(); flushList();
      const level = heading[1].length;
      output.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
    } else if (item) {
      flushParagraph();
      const nextList = /^\d/.test(item[1]) ? "ol" : "ul";
      if (list !== nextList) { flushList(); list = nextList; output.push(`<${list}>`); }
      output.push(`<li>${inlineMarkdown(item[2])}</li>`);
    } else if (line.startsWith("> ")) {
      flushParagraph(); flushList(); output.push(`<blockquote><p>${inlineMarkdown(line.slice(2))}</p></blockquote>`);
    } else if (!line.trim()) {
      flushParagraph(); flushList();
    } else {
      flushList(); paragraph.push(line.trim());
    }
  }
  if (code) output.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
  flushParagraph(); flushList();
  return output.join("\n");
}

function recordsFrom(value: unknown): Row[] {
  if (!Array.isArray(value) || !value.every((item) => item !== null && typeof item === "object" && !Array.isArray(item))) {
    throw new Error("JSON cần là một mảng các đối tượng, ví dụ [{\"ten\":\"An\"}].");
  }
  return value as Row[];
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function CsvJsonMarkdownConverter({ onStart, onComplete }: ToolProps) {
  const [tab, setTab] = useState<Tab>("data");
  const [input, setInput] = useState(() => JSON.stringify(SAMPLE_ROWS, null, 2));
  const [inputType, setInputType] = useState<"json" | "csv">("json");
  const [rows, setRows] = useState<Row[]>(SAMPLE_ROWS);
  const [dataError, setDataError] = useState("");
  const [markdown, setMarkdown] = useState(SAMPLE_MD);
  const [copied, setCopied] = useState(false);

  const headers = useMemo(() => Array.from(new Set(rows.flatMap((row) => Object.keys(row)))), [rows]);
  const html = useMemo(() => markdownToHtml(markdown), [markdown]);

  const parseText = (value: string, type = inputType) => {
    onStart();
    setInput(value);
    setInputType(type);
    try {
      const nextRows = type === "json"
        ? recordsFrom(JSON.parse(value))
        : XLSX.utils.sheet_to_json<Row>(XLSX.read(value, { type: "string", raw: false }).Sheets.Sheet1!, { defval: "" });
      setRows(nextRows);
      setDataError("");
      onComplete();
    } catch (error) {
      setDataError(error instanceof Error ? error.message : "Không thể đọc dữ liệu.");
    }
  };

  const loadFile = async (file?: File) => {
    if (!file) return;
    onStart();
    try {
      const extension = file.name.split(".").pop()?.toLowerCase();
      let nextRows: Row[];
      if (extension === "json") {
        nextRows = recordsFrom(JSON.parse(await file.text()));
        setInputType("json"); setInput(await file.text());
      } else if (extension === "csv") {
        const text = await file.text();
        const book = XLSX.read(text, { type: "string", raw: false });
        nextRows = XLSX.utils.sheet_to_json<Row>(book.Sheets[book.SheetNames[0]], { defval: "" });
        setInputType("csv"); setInput(text);
      } else if (extension === "xlsx") {
        const book = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
        nextRows = XLSX.utils.sheet_to_json<Row>(book.Sheets[book.SheetNames[0]], { defval: "" });
        setInputType("json"); setInput(JSON.stringify(nextRows, null, 2));
      } else throw new Error("Chỉ hỗ trợ tệp .json, .csv hoặc .xlsx.");
      setRows(nextRows); setDataError(""); onComplete();
    } catch (error) {
      setDataError(error instanceof Error ? error.message : "Không thể đọc tệp.");
    }
  };

  const exportData = (format: "json" | "csv" | "xlsx") => {
    if (!rows.length) return;
    onStart();
    if (format === "json") {
      downloadBlob(new Blob([JSON.stringify(rows, null, 2)], { type: "application/json;charset=utf-8" }), "du-lieu.json");
    } else if (format === "csv") {
      const safeRows = rows.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [String(csvSafeValue(key)), csvSafeValue(value)])));
      const csv = XLSX.utils.sheet_to_csv(XLSX.utils.json_to_sheet(safeRows));
      downloadBlob(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }), "du-lieu.csv");
    } else {
      const book = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, XLSX.utils.json_to_sheet(rows), "Du lieu");
      XLSX.writeFile(book, "du-lieu.xlsx");
    }
    onComplete();
  };

  const copyHtml = async () => {
    onStart();
    try {
      await navigator.clipboard.writeText(html);
      setCopied(true); onComplete();
      window.setTimeout(() => setCopied(false), 1600);
    } catch { /* Clipboard may be unavailable outside a secure context. */ }
  };

  const useSample = () => {
    onStart();
    if (tab === "data") {
      setInputType("json"); setInput(JSON.stringify(SAMPLE_ROWS, null, 2)); setRows(SAMPLE_ROWS); setDataError("");
    } else setMarkdown(SAMPLE_MD);
    onComplete();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-[#f2efe7] p-1" role="tablist" aria-label="Chọn công cụ">
          <button type="button" role="tab" aria-selected={tab === "data"} onClick={() => setTab("data")} className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${tab === "data" ? "bg-white text-stone-950 shadow-xs" : "text-stone-600 hover:text-stone-900"}`}>JSON ↔ CSV / Excel</button>
          <button type="button" role="tab" aria-selected={tab === "markdown"} onClick={() => setTab("markdown")} className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${tab === "markdown" ? "bg-white text-stone-950 shadow-xs" : "text-stone-600 hover:text-stone-900"}`}>Markdown ↔ HTML & In PDF</button>
        </div>
        <button type="button" onClick={useSample} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Dữ liệu mẫu</button>
      </div>

      {tab === "data" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="data-input" className="text-sm font-semibold text-stone-700">Dán JSON mảng object hoặc CSV</label>
                <select aria-label="Định dạng đầu vào" value={inputType} onChange={(event) => parseText(input, event.target.value as "json" | "csv")} className="rounded-lg border border-[#dcd5c7] bg-white px-2 py-1.5 text-xs text-stone-800 focus:border-[#9a462c] focus:outline-none">
                  <option value="json">JSON</option><option value="csv">CSV</option>
                </select>
              </div>
              <textarea id="data-input" value={input} onChange={(event) => parseText(event.target.value)} spellCheck={false} className="h-64 w-full rounded-xl border border-[#dcd5c7] bg-white p-3 font-mono text-xs leading-5 text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"><FileUp className="h-4 w-4" /> Tải JSON, CSV hoặc XLSX<input type="file" accept=".json,.csv,.xlsx,application/json,text/csv" onChange={(event) => void loadFile(event.target.files?.[0])} className="sr-only" /></label>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-stone-700">Bảng xem trước</h3><span className="text-xs tabular-nums text-stone-500">{rows.length} dòng · {headers.length} cột</span></div>
              {dataError ? <div role="alert" className="rounded-xl border border-[#ecc8c5] bg-[#fdf0ef] p-3 text-sm text-[#a93730]">{dataError}</div> : (
                <div className="h-64 overflow-auto rounded-xl border border-[#e6e1d6] bg-white">
                  {headers.length ? <table className="min-w-full border-collapse text-left text-xs"><thead className="sticky top-0 bg-[#f2efe7]"><tr>{headers.map((header) => <th key={header} className="whitespace-nowrap border-b border-[#e6e1d6] px-3 py-2 font-semibold text-stone-800">{header}</th>)}</tr></thead><tbody>{rows.slice(0, 100).map((row, index) => <tr key={index} className="even:bg-[#faf8f4]">{headers.map((header) => <td key={header} className="max-w-56 border-b border-[#f2efe7] px-3 py-2 text-stone-700">{String(row[header] ?? "")}</td>)}</tr>)}</tbody></table> : <div className="flex h-full flex-col items-center justify-center gap-2 text-sm text-stone-400"><Table2 className="h-6 w-6" />Dữ liệu chưa có dòng để hiển thị</div>}
                </div>
              )}
              <p className="text-xs text-stone-500">Hiển thị tối đa 100 dòng đầu trong bảng.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-[#e6e1d6] pt-4">
            <span className="mr-1 text-sm font-semibold text-stone-700">Tải về:</span>
            {([ ["json", "JSON"], ["csv", "CSV · UTF-8"], ["xlsx", "Excel XLSX"] ] as const).map(([format, label]) => <button key={format} type="button" disabled={!rows.length} onClick={() => exportData(format)} className="inline-flex items-center gap-1.5 rounded-lg bg-[#9a462c] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822] disabled:cursor-not-allowed disabled:opacity-50"><Download className="h-4 w-4" />{label}</button>)}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="space-y-2"><label htmlFor="markdown-input" className="text-sm font-semibold text-stone-700">Nội dung Markdown</label><textarea id="markdown-input" value={markdown} onChange={(event) => { onStart(); setMarkdown(event.target.value); onComplete(); }} spellCheck={false} className="h-80 w-full rounded-xl border border-[#dcd5c7] bg-white p-3 font-mono text-sm leading-6 text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" /><p className="text-xs text-stone-500">Hỗ trợ tiêu đề, danh sách, in đậm, in nghiêng, liên kết, trích dẫn và khối mã.</p></div>
          <div className="space-y-2"><div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-stone-700">Xem trước</h3><span className="text-xs text-stone-500">HTML</span></div><div className="markdown-preview h-80 overflow-auto rounded-xl border border-[#e6e1d6] bg-white p-4" dangerouslySetInnerHTML={{ __html: html }} /><div className="flex flex-wrap gap-2"><button type="button" onClick={() => void copyHtml()} className="inline-flex items-center gap-2 rounded-lg bg-[#9a462c] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? "Đã sao chép HTML" : "Sao chép HTML"}</button><button type="button" onClick={() => { onStart(); window.print(); onComplete(); }} className="inline-flex items-center gap-2 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"><Printer className="h-4 w-4" />In thành PDF</button></div></div>
        </div>
      )}
      <style jsx global>{`
        .markdown-preview h1,.markdown-preview h2,.markdown-preview h3 { margin: .65em 0 .35em; font-weight: 700; color: #1c1917; }
        .markdown-preview h1 { font-size: 1.6rem; } .markdown-preview h2 { font-size: 1.3rem; } .markdown-preview h3 { font-size: 1.1rem; }
        .markdown-preview p { margin: .7em 0; line-height: 1.65; color: #44403c; }
        .markdown-preview ul,.markdown-preview ol { margin: .7em 0; padding-left: 1.5rem; color: #44403c; list-style: disc; }
        .markdown-preview ol { list-style: decimal; } .markdown-preview a { color: #9a462c; text-decoration: underline; }
        .markdown-preview blockquote { margin: .8em 0; border-left: 3px solid #cfa899; padding-left: .8rem; color: #57534e; }
        .markdown-preview code { border-radius: .25rem; background: #f2efe7; padding: .1rem .25rem; font-family: ui-monospace, monospace; color: #1c1917; }
        .markdown-preview pre { overflow: auto; border-radius: .5rem; background: #1c1917; padding: .8rem; color: #f5f2eb; }
        @media print { body * { visibility: hidden; } .markdown-preview,.markdown-preview * { visibility: visible; } .markdown-preview { position: absolute; inset: 0; width: 100%; height: auto !important; overflow: visible !important; border: 0 !important; } }
      `}</style>
    </div>
  );
}
