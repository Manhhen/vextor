"use client";

import { useRef, useState, type FormEvent } from "react";
import { Download, FileText } from "lucide-react";
import { PDFDocument, StandardFonts, degrees } from "pdf-lib";
import type { ToolProps } from "@/lib/tool-types";
import { drawPageNumber, type Position } from "./placement";

const positions: Record<Position, string> = {
  "bottom-center": "Chân trang · Giữa",
  "bottom-left": "Chân trang · Trái",
  "bottom-right": "Chân trang · Phải",
  "top-center": "Đầu trang · Giữa",
  "top-left": "Đầu trang · Trái",
  "top-right": "Đầu trang · Phải",
};

const inputClass = "mt-1.5 w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-base text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-2 focus:ring-[#9a462c]/20";
const secondary = "min-h-11 rounded-xl border border-[#dcd5c7] bg-white px-4 text-sm font-semibold text-stone-700 enabled:hover:bg-[#f7ebe6] disabled:opacity-50";
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#9a462c] px-4 text-sm font-semibold text-white enabled:hover:bg-[#7f3822] disabled:opacity-50";

export default function PdfPageNumbers({ onStart, onComplete }: ToolProps) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [startPage, setStartPage] = useState("1");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function begin() {
    onStart();
    setError("");
    setMessage("");
  }

  function showFile(next: File, count: number) {
    if (!count) throw new Error("File PDF không có trang.");
    setFile(next);
    setPageCount(count);
    setStartPage("1");
  }

  async function loadFile(next: File | undefined) {
    if (!next || busy) return;
    begin();
    if (next.type !== "application/pdf" && !/\.pdf$/i.test(next.name)) {
      setError("Hãy chọn file PDF.");
      return;
    }
    setBusy(true);
    try {
      const pdf = await PDFDocument.load(await next.arrayBuffer(), { updateMetadata: false });
      showFile(next, pdf.getPageCount());
    } catch {
      setError("Không thể đọc file. Hãy kiểm tra file PDF có hợp lệ và không bị khóa mật khẩu.");
    } finally {
      setBusy(false);
    }
  }

  async function loadSample() {
    if (busy) return;
    begin();
    setBusy(true);
    try {
      const pdf = await PDFDocument.create();
      for (let number = 1; number <= 3; number += 1) {
        const page = pdf.addPage();
        if (number === 2) page.setRotation(degrees(90));
        page.drawText("Vextor - Trang mau " + number, { x: 60, y: 730, size: 26 });
      }
      const bytes = new Uint8Array(await pdf.save());
      showFile(new File([bytes], "pdf-mau-danh-so.pdf", { type: "application/pdf" }), pdf.getPageCount());
    } catch {
      setError("Không thể tạo PDF mẫu.");
    } finally {
      setBusy(false);
    }
  }

  async function exportPdf(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || busy) return;
    begin();

    const data = new FormData(event.currentTarget);
    const firstPage = Number(startPage);
    const firstNumber = Number(data.get("firstNumber"));
    const position = data.get("position") as Position;
    const withLabel = data.get("format") === "label";
    setBusy(true);
    try {
      const pdf = await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false });
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      pdf.getPages().slice(firstPage - 1).forEach((page, index) => {
        const text = (withLabel ? "Trang " : "") + (firstNumber + index);
        drawPageNumber(page, font, text, position);
      });

      const bytes = new Uint8Array(await pdf.save());
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      const basename = file.name.replace(/\.pdf$/i, "").replace(/[\\/:*?"<>|]/g, "-") || "tai-lieu";
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = basename + "-da-danh-so.pdf";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage("Đã đánh số " + (pageCount - firstPage + 1) + " trang.");
      onComplete();
    } catch (cause) {
      setError(cause instanceof Error && cause.message.startsWith("PDF có trang")
        ? cause.message : "Không thể đánh số PDF này. Hãy thử với một bản PDF khác.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <div onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => { event.preventDefault(); void loadFile(event.dataTransfer.files[0]); }}
        className="rounded-2xl border-2 border-dashed border-[#d5cec0] bg-[#f7f4ee] p-5 text-center sm:p-7">
        <FileText className="mx-auto mb-2 size-6 text-[#9a462c]" aria-hidden="true" />
        <p className="font-semibold text-stone-900">Chọn hoặc kéo thả một file PDF</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button type="button" disabled={busy} onClick={() => { onStart(); fileInput.current?.click(); }} className={primary}>
            {file ? "Đổi file PDF" : "Chọn file PDF"}
          </button>
          <button type="button" disabled={busy} onClick={() => void loadSample()} className={secondary}>Dữ liệu mẫu</button>
        </div>
        <input ref={fileInput} type="file" accept="application/pdf,.pdf" hidden
          onChange={(event) => { void loadFile(event.currentTarget.files?.[0]); event.currentTarget.value = ""; }} />
      </div>
      {file && (
        <div className="rounded-xl border border-[#e6e1d6] bg-white px-4 py-3" role="status">
          <p className="break-all text-sm font-semibold text-stone-900">{file.name}</p>
          <p className="text-sm text-stone-600">{pageCount} trang</p>
        </div>
      )}
      <form onSubmit={(event) => void exportPdf(event)} onChange={begin} className="space-y-4">
        <fieldset disabled={busy} className="grid gap-3 sm:grid-cols-2">
          <legend className="sr-only">Tùy chọn số trang</legend>
          <label className="text-sm font-semibold text-stone-800">
            Đánh số từ trang
            <input className={inputClass} type="number" inputMode="numeric" min={1} max={pageCount || undefined} step={1}
              value={startPage} onChange={(event) => setStartPage(event.target.value)} required />
          </label>
          <label className="text-sm font-semibold text-stone-800">
            Số đầu tiên
            <input className={inputClass} name="firstNumber" type="number" inputMode="numeric" min={1} max={999999} step={1} defaultValue={1} required />
          </label>
          <label className="text-sm font-semibold text-stone-800">
            Vị trí
            <select className={inputClass} name="position" defaultValue="bottom-center">
              {Object.entries(positions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold text-stone-800">
            Kiểu hiển thị
            <select className={inputClass} name="format" defaultValue="number">
              <option value="number">1, 2, 3</option>
              <option value="label">Trang 1, Trang 2, Trang 3</option>
            </select>
          </label>
        </fieldset>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="text-sm text-[#285e49]">{message}</p>}
        <button type="submit" disabled={busy || !file} className={primary + " w-full sm:w-auto"}>
          <Download className="size-4" aria-hidden="true" />{busy ? "Đang xử lý…" : "Đánh số và tải PDF"}
        </button>
      </form>
    </div>
  );
}
