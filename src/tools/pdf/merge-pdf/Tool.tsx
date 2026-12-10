"use client";

import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import {
  ArrowDown,
  ArrowUp,
  Download,
  FileText,
  LoaderCircle,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

interface PdfFile {
  id: string;
  file: File;
  pages: number;
}

interface MergeResult {
  url: string;
  name: string;
  pages: number;
  size: number;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function normalizedName(value: string): string {
  const clean = value.trim().replace(/\.pdf$/i, "").trim();
  return `${clean || "tai-lieu-da-ghep"}.pdf`;
}

export default function MergePdfTool({ onStart, onComplete }: ToolProps) {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [outputName, setOutputName] = useState("tai-lieu-da-ghep");
  const [result, setResult] = useState<MergeResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isMerging, setIsMerging] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = async (selected: FileList | File[]) => {
    onStart();
    setError("");
    setResult((previous) => {
      if (previous) URL.revokeObjectURL(previous.url);
      return null;
    });

    const candidates = Array.from(selected).filter(
      (file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
    );
    if (candidates.length === 0) {
      setError("Vui lòng chọn ít nhất một file PDF hợp lệ.");
      return;
    }

    const parsed = await Promise.all(
      candidates.map(async (file): Promise<PdfFile | null> => {
        try {
          const document = await PDFDocument.load(await file.arrayBuffer());
          return { id: `${file.name}-${file.size}-${crypto.randomUUID()}`, file, pages: document.getPageCount() };
        } catch {
          setError((current) => current || `Không thể đọc “${file.name}”. File có thể bị hỏng hoặc được bảo vệ bằng mật khẩu.`);
          return null;
        }
      })
    );
    const validFiles = parsed.filter((item): item is PdfFile => item !== null);
    setFiles((current) => [...current, ...validFiles]);
  };

  const moveFile = (index: number, offset: number) => {
    const destination = index + offset;
    if (destination < 0 || destination >= files.length) return;
    onStart();
    setFiles((current) => {
      const updated = [...current];
      [updated[index], updated[destination]] = [updated[destination], updated[index]];
      return updated;
    });
    setResult((previous) => {
      if (previous) URL.revokeObjectURL(previous.url);
      return null;
    });
  };

  const removeFile = (id: string) => {
    onStart();
    setFiles((current) => current.filter((item) => item.id !== id));
    setResult((previous) => {
      if (previous) URL.revokeObjectURL(previous.url);
      return null;
    });
  };

  const loadSample = async () => {
    onStart();
    setError("");
    const sample = await PDFDocument.create();
    sample.addPage([595, 842]).drawText("Sample PDF Page 1 - VietTools", { x: 56, y: 780, size: 20 });
    sample.addPage([595, 842]).drawText("Sample PDF Page 2 - VietTools", { x: 56, y: 780, size: 20 });
    const bytes = await sample.save();
    const file = new File([new Uint8Array(bytes)], "tai-lieu-mau.pdf", { type: "application/pdf" });
    await addFiles([file]);
  };

  const mergeFiles = async () => {
    if (files.length < 2) {
      setError("Hãy thêm ít nhất 2 file PDF để ghép.");
      return;
    }
    onStart();
    setIsMerging(true);
    setError("");
    try {
      const merged = await PDFDocument.create();
      for (const item of files) {
        const source = await PDFDocument.load(await item.file.arrayBuffer());
        const pages = await merged.copyPages(source, source.getPageIndices());
        pages.forEach((page) => merged.addPage(page));
      }
      const bytes = await merged.save();
      const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      setResult((previous) => {
        if (previous) URL.revokeObjectURL(previous.url);
        return {
          url,
          name: normalizedName(outputName),
          pages: merged.getPageCount(),
          size: blob.size,
        };
      });
      onComplete();
    } catch {
      setError("Không ghép được file. Hãy kiểm tra các PDF và thử lại.");
    } finally {
      setIsMerging(false);
    }
  };

  const download = () => {
    if (!result) return;
    const link = document.createElement("a");
    link.href = result.url;
    link.download = result.name;
    link.click();
    onComplete();
  };

  const totalPages = files.reduce((total, item) => total + item.pages, 0);

  return (
    <div className="space-y-5">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          void addFiles(event.dataTransfer.files);
        }}
        className={`rounded-2xl border-2 border-dashed p-6 text-center transition-colors sm:p-9 ${
          isDragging ? "border-[#9a462c] bg-[#f7ebe6]/60" : "border-[#d5cec0] bg-[#f7f4ee] hover:border-[#9a462c] hover:bg-[#f7ebe6]/40"
        }`}
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f7ebe6] text-[#9a462c]">
          <Upload className="h-6 w-6" />
        </div>
        <h2 className="mt-3 text-base font-bold text-stone-950">Thêm các file PDF cần ghép</h2>
        <p className="mt-1 text-sm text-stone-500">Kéo thả file vào đây hoặc chọn từ thiết bị của bạn</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#9a462c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]"
          >
            <Plus className="h-4 w-4" /> Chọn file PDF
          </button>
          <button
            type="button"
            onClick={() => void loadSample()}
            className="rounded-xl border border-[#dcd5c7] bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"
          >
            Dùng PDF mẫu
          </button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          multiple
          className="hidden"
          onChange={(event) => {
            if (event.target.files?.length) void addFiles(event.target.files);
            event.target.value = "";
          }}
        />
        <p className="mt-3 text-xs text-stone-400">File được xử lý trên thiết bị của bạn</p>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-[#ecc8c5] bg-[#fdf0ef] px-4 py-3 text-sm text-[#a93730]">
          {error}
        </div>
      )}

      {files.length > 0 && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-stone-950">Danh sách ghép</h3>
              <p className="text-xs tabular-nums text-stone-500">{files.length} file · {totalPages} trang</p>
            </div>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"
            >
              <Plus className="h-4 w-4" /> Thêm file
            </button>
          </div>
          <ol className="space-y-2">
            {files.map((item, index) => (
              <li key={item.id} className="flex min-w-0 items-center gap-3 rounded-xl border border-[#e6e1d6] bg-white p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f7ebe6] text-[#9a462c]">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-stone-900">{item.file.name}</p>
                  <p className="text-xs tabular-nums text-stone-500">{formatSize(item.file.size)} · {item.pages} trang</p>
                </div>
                <span className="hidden text-xs tabular-nums text-stone-400 sm:inline">{index + 1}</span>
                <div className="flex shrink-0 items-center gap-1">
                  <button type="button" aria-label={`Di chuyển ${item.file.name} lên`} disabled={index === 0} onClick={() => moveFile(index, -1)} className="rounded-lg p-2 text-stone-500 transition-colors hover:bg-[#f2efe7] disabled:opacity-30">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button type="button" aria-label={`Di chuyển ${item.file.name} xuống`} disabled={index === files.length - 1} onClick={() => moveFile(index, 1)} className="rounded-lg p-2 text-stone-500 transition-colors hover:bg-[#f2efe7] disabled:opacity-30">
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button type="button" aria-label={`Xóa ${item.file.name}`} onClick={() => removeFile(item.id)} className="rounded-lg p-2 text-stone-500 transition-colors hover:bg-[#fdf0ef] hover:text-[#a93730]">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <label className="block space-y-1.5 text-sm font-semibold text-stone-700">
              Tên file sau khi ghép
              <div className="flex items-center rounded-xl border border-[#dcd5c7] bg-white focus-within:border-[#9a462c] focus-within:ring-3 focus-within:ring-[#9a462c]/15">
                <input value={outputName} onChange={(event) => { onStart(); setOutputName(event.target.value); }} className="min-w-0 flex-1 rounded-l-xl px-3 py-2.5 font-normal text-stone-900 focus:outline-none" aria-label="Tên file đầu ra" />
                <span className="pr-3 text-sm font-normal text-stone-400">.pdf</span>
              </div>
            </label>
            <button
              type="button"
              onClick={() => void mergeFiles()}
              disabled={isMerging || files.length < 2}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#9a462c] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#7f3822] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isMerging ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              {isMerging ? "Đang ghép..." : "Ghép file PDF"}
            </button>
          </div>
          {files.length < 2 && <p className="text-xs text-stone-500">Thêm ít nhất 2 file để bắt đầu ghép.</p>}
        </section>
      )}

      {result && (
        <section aria-live="polite" className="rounded-2xl border border-[#c8ded1] bg-[#ebf3ee] p-4 sm:p-5">
          <p className="font-bold text-[#2c5e46]">Đã ghép PDF thành công</p>
          <p className="mt-1 text-sm tabular-nums text-[#2c5e46]">{result.pages} trang · {formatSize(result.size)} · {result.name}</p>
          <button type="button" onClick={download} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#9a462c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]">
            <Download className="h-4 w-4" /> Tải file PDF
          </button>
        </section>
      )}
    </div>
  );
}
