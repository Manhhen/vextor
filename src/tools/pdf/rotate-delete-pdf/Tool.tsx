"use client";

import { useRef, useState } from "react";
import { Download, FileText, RotateCw } from "lucide-react";
import { PDFDocument, degrees } from "pdf-lib";
import type { ToolProps } from "@/lib/tool-types";

import { applyPdfEdits, type PageEdit } from "./pdf-edits";

const pageLimit = 40;
const secondaryButton = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#dcd5c7] bg-white px-3 text-sm font-semibold text-stone-700 enabled:hover:bg-[#f7ebe6] disabled:opacity-50";

function rotatePage(page: PageEdit): PageEdit {
  return { ...page, addedRotation: (page.addedRotation + 90) % 360 };
}

export default function RotateDeletePdf({ onStart, onComplete }: ToolProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<PageEdit[]>([]);
  const [windowIndex, setWindowIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function begin() {
    onStart();
    setMessage("");
    setError("");
  }

  function showPdf(next: File, pdf: PDFDocument) {
    const nextPages = pdf.getPages().map((page) => ({
      keep: true,
      rotation: (page.getRotation().angle % 360 + 360) % 360,
      addedRotation: 0,
    }));
    if (!nextPages.length) throw new Error("File PDF không có trang.");
    setFile(next);
    setPages(nextPages);
    setWindowIndex(0);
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
      showPdf(next, await PDFDocument.load(await next.arrayBuffer(), { updateMetadata: false }));
    } catch {
      setError("Không thể đọc file PDF. Hãy kiểm tra file có đúng định dạng và không bị khóa mật khẩu.");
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
      for (let index = 1; index <= 3; index += 1) {
        const page = pdf.addPage();
        page.drawText("Vextor - Trang mau " + index, { x: 60, y: 730, size: 28 });
        if (index === 2) page.setRotation(degrees(90));
      }
      const bytes = new Uint8Array(await pdf.save());
      showPdf(new File([bytes], "pdf-mau-3-trang.pdf", { type: "application/pdf" }), pdf);
    } catch {
      setError("Không thể tạo PDF mẫu.");
    } finally {
      setBusy(false);
    }
  }

  function updatePage(index: number, change: (page: PageEdit) => PageEdit) {
    begin();
    setPages((current) => current.map((page, position) => position === index ? change(page) : page));
  }

  const keptCount = pages.filter((page) => page.keep).length;
  const offset = windowIndex * pageLimit;

  async function exportPdf() {
    if (busy || !file || !keptCount) return;
    begin();
    setBusy(true);
    try {
      const bytes = await applyPdfEdits(await file.arrayBuffer(), pages);
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      const filename = file.name.replace(/\.pdf$/i, "").replace(/[\\/:*?"<>|]/g, "-") || "tai-lieu";
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = filename + "-da-chinh.pdf";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage("Đã tạo PDF gồm " + keptCount + " trang.");
      onComplete();
    } catch {
      setError("Không thể xuất file PDF này. Hãy kiểm tra file hoặc thử một bản PDF khác.");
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
          <button type="button" disabled={busy} onClick={() => { onStart(); inputRef.current?.click(); }}
            className="min-h-11 rounded-xl bg-[#9a462c] px-4 text-sm font-semibold text-white enabled:hover:bg-[#7f3822] disabled:opacity-50">
            {file ? "Đổi file PDF" : "Chọn file PDF"}
          </button>
          <button type="button" disabled={busy} onClick={() => void loadSample()} className={secondaryButton}>Dữ liệu mẫu</button>
        </div>
        <input type="file" hidden accept="application/pdf,.pdf" ref={inputRef}
          onChange={(event) => { void loadFile(event.currentTarget.files?.[0]); event.currentTarget.value = ""; }} />
      </div>
      {file && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="break-all text-sm font-semibold text-stone-900">{file.name}</p>
              <p className="text-sm text-stone-600" aria-live="polite">Giữ {keptCount}/{pages.length} trang</p>
            </div>
            <button type="button" disabled={busy} onClick={() => { begin(); setPages((current) => current.map(rotatePage)); }}
              className={secondaryButton}><RotateCw className="size-4" aria-hidden="true" />Xoay tất cả 90°</button>
          </div>
          <ol start={offset + 1} aria-label="Các trang PDF" className="max-h-96 divide-y divide-stone-200 overflow-y-auto rounded-xl border border-[#e6e1d6]">
            {pages.slice(offset, offset + pageLimit).map((edit, index) => {
              const position = offset + index;
              return (
                <li key={position} className="flex items-center gap-2 p-2 sm:gap-4 sm:p-3">
                  <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-2 text-sm font-medium text-stone-800">
                    <input type="checkbox" checked={edit.keep} disabled={busy} className="size-4 shrink-0 accent-[#9a462c]"
                      onChange={(event) => {
                        const keep = event.target.checked;
                        updatePage(position, (page) => ({ ...page, keep }));
                      }} />
                    Giữ trang {position + 1}
                  </label>
                  <span className="shrink-0 text-sm tabular-nums text-stone-600">{(edit.rotation + edit.addedRotation) % 360}°</span>
                  <button type="button" disabled={busy || !edit.keep} onClick={() => updatePage(position, rotatePage)}
                    aria-label={"Xoay trang " + (position + 1) + " thêm 90 độ"} className={secondaryButton}>
                    <RotateCw className="size-4" aria-hidden="true" />Xoay
                  </button>
                </li>
              );
            })}
          </ol>
          {pages.length > pageLimit && (
            <nav aria-label="Phân trang danh sách PDF" className="flex flex-wrap items-center gap-2 text-sm">
              <button type="button" disabled={busy || windowIndex === 0} onClick={() => setWindowIndex(windowIndex - 1)} className={secondaryButton}>Trước</button>
              <span className="tabular-nums text-stone-600">{offset + 1}–{Math.min(offset + pageLimit, pages.length)} / {pages.length}</span>
              <button type="button" disabled={busy || offset + pageLimit >= pages.length} onClick={() => setWindowIndex(windowIndex + 1)} className={secondaryButton}>Sau</button>
            </nav>
          )}
          {!keptCount && <p role="status" className="text-sm text-stone-700">Hãy giữ ít nhất một trang để xuất PDF.</p>}
        </div>
      )}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {message && <p role="status" className="text-sm text-[#285e49]">{message}</p>}
      <button type="button" disabled={busy || !keptCount} onClick={() => void exportPdf()}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#9a462c] px-4 text-sm font-semibold text-white enabled:hover:bg-[#7f3822] disabled:opacity-50 sm:w-auto">
        <Download className="size-4" aria-hidden="true" />{busy ? "Đang xử lý…" : "Tải PDF"}
      </button>
    </div>
  );
}
