"use client";

import { useRef, useState } from "react";
import { Download, FileArchive, FileText, LoaderCircle, Upload } from "lucide-react";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import type { DragEvent, ChangeEvent } from "react";
import type { ToolProps } from "@/lib/tool-types";

type Mode = "range" | "pages";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function safeFileBase(name: string): string {
  return name.replace(/\.pdf$/i, "").replace(/[\\/:*?"<>|]/g, "-") || "document";
}

function parsePages(input: string, total: number): number[] {
  const pages = new Set<number>();
  const parts = input.split(",").map((part) => part.trim());
  if (parts.length === 0 || parts.some((part) => part === "")) {
    throw new Error("Nhập trang hoặc khoảng trang, ví dụ 1-3, 5, 8-10.");
  }

  for (const part of parts) {
    const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(part);
    if (!match) throw new Error(`Khoảng trang “${part}” chưa đúng định dạng.`);
    const start = Number(match[1]);
    const end = Number(match[2] ?? match[1]);
    if (start < 1 || end < start || end > total) {
      throw new Error(`Trang phải nằm trong khoảng 1 đến ${total}.`);
    }
    for (let page = start; page <= end; page += 1) pages.add(page - 1);
  }
  return [...pages].sort((a, b) => a - b);
}

function downloadBytes(bytes: Uint8Array, filename: string, type: string) {
  const blob = new Blob([new Uint8Array(bytes)], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function SplitPdfTool({ onStart, onComplete }: ToolProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [mode, setMode] = useState<Mode>("range");
  const [range, setRange] = useState("1-3, 5");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadFile = async (nextFile: File | undefined) => {
    if (!nextFile) return;
    onStart();
    setError("");
    setMessage("");
    if (nextFile.type !== "application/pdf" && !nextFile.name.toLowerCase().endsWith(".pdf")) {
      setError("Vui lòng chọn một file PDF.");
      return;
    }
    setBusy(true);
    try {
      const pdf = await PDFDocument.load(await nextFile.arrayBuffer());
      if (pdf.getPageCount() === 0) throw new Error("PDF này không có trang nào.");
      setFile(nextFile);
      setPageCount(pdf.getPageCount());
      setRange(`1-${Math.min(3, pdf.getPageCount())}`);
    } catch {
      setFile(null);
      setPageCount(0);
      setError("Không thể đọc file này. Hãy kiểm tra file PDF có hợp lệ và không bị khóa mật khẩu.");
    } finally {
      setBusy(false);
    }
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    void loadFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    void loadFile(event.dataTransfer.files[0]);
  };

  const loadSample = async () => {
    onStart();
    setBusy(true);
    setError("");
    try {
      const sample = await PDFDocument.create();
      for (let index = 1; index <= 3; index += 1) {
        const page = sample.addPage([595, 842]);
        page.drawText(`Sample PDF - Page ${index}`, { x: 72, y: 760, size: 24 });
      }
      const bytes = await sample.save();
      const demoFile = new File([new Uint8Array(bytes)], "pdf-mau-3-trang.pdf", {
        type: "application/pdf",
      });
      setFile(demoFile);
      setPageCount(3);
      setRange("1-3");
      setMessage("Đã tạo PDF mẫu gồm 3 trang để bạn thử công cụ.");
      onComplete();
    } catch {
      setError("Không thể tạo PDF mẫu. Vui lòng thử chọn file PDF của bạn.");
    } finally {
      setBusy(false);
    }
  };

  const processFile = async () => {
    if (!file) {
      setError("Hãy chọn file PDF trước.");
      return;
    }
    onStart();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const source = await PDFDocument.load(await file.arrayBuffer());
      const base = safeFileBase(file.name);
      if (mode === "range") {
        const indices = parsePages(range, source.getPageCount());
        const output = await PDFDocument.create();
        const copiedPages = await output.copyPages(source, indices);
        copiedPages.forEach((page) => output.addPage(page));
        const bytes = await output.save();
        downloadBytes(bytes, `${base}-trang-da-chon.pdf`, "application/pdf");
        setMessage(`Đã tạo PDF gồm ${indices.length} trang.`);
      } else {
        const zip = new JSZip();
        for (let index = 0; index < source.getPageCount(); index += 1) {
          const output = await PDFDocument.create();
          const [page] = await output.copyPages(source, [index]);
          output.addPage(page);
          zip.file(`${base}-trang-${String(index + 1).padStart(3, "0")}.pdf`, await output.save());
        }
        const bytes = await zip.generateAsync({ type: "uint8array" });
        downloadBytes(bytes, `${base}-tach-tung-trang.zip`, "application/zip");
        setMessage(`Đã đóng gói ${source.getPageCount()} trang vào file ZIP.`);
      }
      onComplete();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Không thể xử lý file PDF này.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className="rounded-2xl border-2 border-dashed border-[#d5cec0] bg-[#f7f4ee] px-5 py-8 text-center transition-colors hover:border-[#9a462c] hover:bg-[#f7ebe6]/40"
      >
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#e6e1d6] bg-white text-[#9a462c]">
          <Upload className="h-6 w-6" />
        </div>
        <p className="font-semibold text-stone-950">Kéo thả file PDF vào đây</p>
        <p className="mt-1 text-sm text-stone-500">hoặc chọn file từ thiết bị của bạn</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="rounded-xl bg-[#9a462c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]"
          >
            Chọn file PDF
          </button>
          <button
            type="button"
            onClick={() => void loadSample()}
            disabled={busy}
            className="rounded-xl border border-[#dcd5c7] bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c] disabled:opacity-50"
          >
            Dữ liệu mẫu
          </button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          onChange={handleFileInput}
          className="hidden"
        />
      </div>

      {file && (
        <div className="flex flex-col gap-3 rounded-xl border border-[#e6e1d6] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <FileText className="h-8 w-8 shrink-0 text-[#9a462c]" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-stone-900">{file.name}</p>
              <p className="text-xs tabular-nums text-stone-500">{formatBytes(file.size)} · {pageCount} trang</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="shrink-0 text-sm font-semibold text-[#9a462c] hover:underline"
          >
            Đổi file
          </button>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => { onStart(); setMode("range"); setError(""); }}
          aria-pressed={mode === "range"}
          className={`rounded-xl border p-4 text-left transition-colors ${mode === "range" ? "border-[#9a462c] bg-[#f7ebe6]/60 ring-2 ring-[#9a462c]/20" : "border-[#e6e1d6] bg-white hover:border-[#cfa899]"}`}
        >
          <span className="font-semibold text-stone-900">Trích xuất khoảng trang</span>
          <span className="mt-1 block text-sm text-stone-500">Gộp trang đã chọn thành một file PDF</span>
        </button>
        <button
          type="button"
          onClick={() => { onStart(); setMode("pages"); setError(""); }}
          aria-pressed={mode === "pages"}
          className={`rounded-xl border p-4 text-left transition-colors ${mode === "pages" ? "border-[#9a462c] bg-[#f7ebe6]/60 ring-2 ring-[#9a462c]/20" : "border-[#e6e1d6] bg-white hover:border-[#cfa899]"}`}
        >
          <span className="font-semibold text-stone-900">Tách từng trang riêng lẻ</span>
          <span className="mt-1 block text-sm text-stone-500">Mỗi trang thành một PDF trong file ZIP</span>
        </button>
      </div>

      {mode === "range" && (
        <div className="space-y-2">
          <label htmlFor="split-pdf-range" className="block text-sm font-semibold text-stone-700">
            Khoảng trang cần trích xuất
          </label>
          <input
            id="split-pdf-range"
            value={range}
            onChange={(event) => { onStart(); setRange(event.target.value); setError(""); }}
            placeholder="Ví dụ: 1-3, 5, 8-10"
            className="w-full rounded-xl border border-[#dcd5c7] bg-white px-4 py-3 text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15"
          />
          <p className="text-xs text-stone-500">Dùng dấu phẩy để chọn nhiều trang hoặc khoảng trang. Trang được ghép theo thứ tự tăng dần.</p>
        </div>
      )}

      {error && <p role="alert" className="rounded-xl border border-[#ecc8c5] bg-[#fdf0ef] px-4 py-2.5 text-sm text-[#a93730]">{error}</p>}
      {message && <p role="status" className="rounded-xl border border-[#c8ded1] bg-[#ebf3ee] px-4 py-2.5 text-sm text-[#2c5e46]">{message}</p>}

      <button
        type="button"
        onClick={() => void processFile()}
        disabled={!file || busy}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#9a462c] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#7f3822] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : mode === "pages" ? <FileArchive className="h-4 w-4" /> : <Download className="h-4 w-4" />}
        {busy ? "Đang xử lý..." : mode === "pages" ? "Tách trang và tải ZIP" : "Trích xuất và tải PDF"}
      </button>
      <p className="text-center text-xs text-stone-500">File được xử lý ngay trên trình duyệt, không tải lên máy chủ.</p>
    </div>
  );
}
