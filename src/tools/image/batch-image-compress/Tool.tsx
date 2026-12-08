"use client";

import { useEffect, useRef, useState } from "react";
import JSZip from "jszip";
import { Download, ImagePlus, LoaderCircle, Package, RefreshCw, X } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type ExportFormat = "original" | "image/webp" | "image/jpeg";

interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
}

interface CompressedImage {
  id: string;
  name: string;
  originalSize: number;
  blob: Blob;
  previewUrl: string;
  type: string;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 40 * 1024 * 1024;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toLocaleString("vi-VN", { maximumFractionDigits: 1 })} ${units[unit]}`;
}

function extensionFor(type: string): string {
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  return "jpg";
}

function outputName(fileName: string, type: string): string {
  const base = fileName.replace(/\.[^.]+$/, "") || "anh";
  return `${base}-nen.${extensionFor(type)}`;
}

async function loadImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    return await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Không thể đọc ảnh này."));
      image.src = url;
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function encodeImage(
  file: File,
  quality: number,
  format: ExportFormat,
  maxWidth: number | null
): Promise<Blob> {
  const image = await loadImage(file);
  const scale = maxWidth && image.naturalWidth > maxWidth ? maxWidth / image.naturalWidth : 1;
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Trình duyệt không hỗ trợ xử lý ảnh.");

  const targetType = format === "original" ? file.type : format;
  if (targetType === "image/jpeg") {
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
  }
  context.drawImage(image, 0, 0, width, height);

  return await new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Không thể tạo ảnh đầu ra."))),
      targetType,
      quality
    );
  });
}

export default function BatchImageCompressTool({ onStart, onComplete }: ToolProps) {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [results, setResults] = useState<CompressedImage[]>([]);
  const [quality, setQuality] = useState(82);
  const [format, setFormat] = useState<ExportFormat>("original");
  const [widthOption, setWidthOption] = useState("original");
  const [customWidth, setCustomWidth] = useState("1600");
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [packing, setPacking] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<ImageItem[]>([]);
  const resultsRef = useRef<CompressedImage[]>([]);

  useEffect(() => {
    itemsRef.current = items;
    resultsRef.current = results;
  }, [items, results]);

  useEffect(
    () => () => {
      itemsRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      resultsRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    },
    []
  );

  const addFiles = (files: FileList | File[]) => {
    onStart();
    setError("");
    const accepted: ImageItem[] = [];
    const rejected: string[] = [];
    Array.from(files).forEach((file) => {
      if (!ACCEPTED_TYPES.includes(file.type)) {
        rejected.push(`${file.name}: định dạng không được hỗ trợ`);
      } else if (file.size > MAX_FILE_SIZE) {
        rejected.push(`${file.name}: vượt quá 40 MB`);
      } else {
        accepted.push({ id: crypto.randomUUID(), file, previewUrl: URL.createObjectURL(file) });
      }
    });
    if (accepted.length) {
      setItems((current) => [...current, ...accepted]);
      setResults((current) => {
        current.forEach((result) => URL.revokeObjectURL(result.previewUrl));
        return [];
      });
    }
    if (rejected.length) setError(`Đã bỏ qua ${rejected.slice(0, 3).join("; ")}${rejected.length > 3 ? ` và ${rejected.length - 3} ảnh khác` : ""}.`);
  };

  const removeItem = (id: string) => {
    onStart();
    setItems((current) => {
      const removed = current.find((item) => item.id === id);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return current.filter((item) => item.id !== id);
    });
    setResults((current) => {
      current.forEach((result) => URL.revokeObjectURL(result.previewUrl));
      return [];
    });
  };

  const clearAll = () => {
    onStart();
    setItems((current) => {
      current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      return [];
    });
    setResults((current) => {
      current.forEach((result) => URL.revokeObjectURL(result.previewUrl));
      return [];
    });
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const compress = async () => {
    if (!items.length || processing) return;
    onStart();
    setProcessing(true);
    setError("");
    setResults((current) => {
      current.forEach((result) => URL.revokeObjectURL(result.previewUrl));
      return [];
    });
    const maxWidth = widthOption === "custom" ? Math.max(1, Number(customWidth) || 1) : widthOption === "original" ? null : Number(widthOption);
    const nextResults: CompressedImage[] = [];
    const errors: string[] = [];
    for (const item of items) {
      try {
        const blob = await encodeImage(item.file, quality / 100, format, maxWidth);
        const actualType = blob.type || item.file.type;
        nextResults.push({
          id: item.id,
          name: outputName(item.file.name, actualType),
          originalSize: item.file.size,
          blob,
          previewUrl: URL.createObjectURL(blob),
          type: actualType,
        });
      } catch {
        errors.push(item.file.name);
      }
    }
    setResults(nextResults);
    setProcessing(false);
    if (errors.length) setError(`Không thể xử lý: ${errors.join(", ")}.`);
    if (nextResults.length) onComplete();
  };

  const downloadOne = (result: CompressedImage) => {
    onStart();
    const link = document.createElement("a");
    link.href = result.previewUrl;
    link.download = result.name;
    link.click();
    onComplete();
  };

  const downloadZip = async () => {
    if (!results.length || packing) return;
    onStart();
    setPacking(true);
    try {
      const zip = new JSZip();
      results.forEach((result, index) => {
        const numberedName = `${String(index + 1).padStart(2, "0")}-${result.name}`;
        zip.file(numberedName, result.blob);
      });
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "anh-da-nen.zip";
      link.click();
      URL.revokeObjectURL(url);
      onComplete();
    } catch {
      setError("Không thể tạo ZIP. Vui lòng thử tải từng ảnh.");
    } finally {
      setPacking(false);
    }
  };

  const handleQuality = (value: number) => {
    onStart();
    setQuality(value);
  };

  return (
    <div className="space-y-6">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          addFiles(event.dataTransfer.files);
        }}
        className={`rounded-2xl border-2 border-dashed p-7 text-center transition sm:p-10 ${dragging ? "border-sky-500 bg-sky-50" : "border-slate-300 bg-slate-50/70 hover:border-sky-400"}`}
      >
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
          <ImagePlus className="h-6 w-6" />
        </div>
        <p className="font-semibold text-slate-900">Kéo thả ảnh vào đây</p>
        <p className="mt-1 text-sm text-slate-500">Hỗ trợ JPG, PNG, WebP · Tối đa 40 MB mỗi ảnh</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-4 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-700"
        >
          Chọn ảnh
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(event) => {
            if (event.target.files) addFiles(event.target.files);
            event.target.value = "";
          }}
        />
      </div>

      <div className="grid gap-5 rounded-2xl border border-slate-200 p-4 sm:grid-cols-2 sm:p-5">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="compress-quality" className="text-sm font-semibold text-slate-800">Chất lượng nén</label>
            <span className="rounded-lg bg-sky-50 px-2 py-1 text-sm font-bold text-sky-700">{quality}%</span>
          </div>
          <input id="compress-quality" type="range" min="10" max="100" value={quality} onChange={(event) => handleQuality(Number(event.target.value))} className="w-full accent-sky-600" />
          <div className="flex justify-between text-xs text-slate-500"><span>Nhẹ hơn</span><span>Nét hơn</span></div>
        </div>
        <div className="space-y-2">
          <label htmlFor="export-format" className="block text-sm font-semibold text-slate-800">Định dạng xuất</label>
          <select id="export-format" value={format} onChange={(event) => { onStart(); setFormat(event.target.value as ExportFormat); }} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-sky-500 focus:outline-none">
            <option value="original">Giữ nguyên định dạng</option>
            <option value="image/webp">WebP</option>
            <option value="image/jpeg">JPEG</option>
          </select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label htmlFor="max-width" className="block text-sm font-semibold text-slate-800">Chiều rộng tối đa</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <select id="max-width" value={widthOption} onChange={(event) => { onStart(); setWidthOption(event.target.value); }} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-sky-500 focus:outline-none sm:max-w-xs">
              <option value="original">Giữ nguyên kích thước</option>
              <option value="1920">1920 px</option>
              <option value="1200">1200 px</option>
              <option value="800">800 px</option>
              <option value="custom">Tùy chỉnh</option>
            </select>
            {widthOption === "custom" && <input aria-label="Chiều rộng tùy chỉnh" type="number" min="1" max="20000" value={customWidth} onChange={(event) => { onStart(); setCustomWidth(event.target.value); }} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm sm:w-40" />}
          </div>
          <p className="text-xs text-slate-500">Ảnh nhỏ hơn mức đã chọn sẽ giữ nguyên; tỷ lệ ảnh luôn được bảo toàn.</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-600">{items.length ? <><strong className="text-slate-900">{items.length}</strong> ảnh đã chọn</> : "Sẵn sàng xử lý ảnh của bạn"}</div>
        <div className="flex flex-wrap gap-2">
          {items.length > 0 && <button type="button" onClick={clearAll} className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Xóa tất cả</button>}
          <button type="button" onClick={() => void compress()} disabled={!items.length || processing} className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50">
            {processing ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            {processing ? "Đang nén ảnh..." : "Nén ảnh"}
          </button>
        </div>
      </div>

      {error && <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</div>}

      {items.length > 0 && <div className="overflow-hidden rounded-2xl border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
          <h3 className="text-sm font-bold text-slate-800">Danh sách ảnh</h3>
          {results.length > 0 && <button type="button" onClick={() => void downloadZip()} disabled={packing} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700 disabled:opacity-60">
            {packing ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <Package className="h-3.5 w-3.5" />}
            Tải tất cả dạng ZIP
          </button>}
        </div>
        <ul className="divide-y divide-slate-100">
          {items.map((item) => {
            const result = results.find((entry) => entry.id === item.id);
            const reduction = result ? Math.round((1 - result.blob.size / result.originalSize) * 100) : null;
            return <li key={item.id} className="flex flex-wrap items-center gap-3 px-3 py-3 sm:flex-nowrap sm:px-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={result?.previewUrl ?? item.previewUrl} alt={`Xem trước ${item.file.name}`} className="h-14 w-14 shrink-0 rounded-lg border border-slate-200 bg-slate-50 object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800" title={item.file.name}>{item.file.name}</p>
                <p className="mt-0.5 text-xs text-slate-500">{formatBytes(item.file.size)}{result && <> <span className="mx-1">→</span> <strong className="text-slate-700">{formatBytes(result.blob.size)}</strong> <span className={`ml-1 font-semibold ${reduction !== null && reduction > 0 ? "text-emerald-700" : "text-slate-500"}`}>{reduction}% giảm</span></>}</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                {result && <button type="button" onClick={() => downloadOne(result)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"><Download className="h-3.5 w-3.5" /><span className="hidden sm:inline">Tải ảnh</span></button>}
                <button type="button" onClick={() => removeItem(item.id)} aria-label={`Xóa ${item.file.name}`} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><X className="h-4 w-4" /></button>
              </div>
            </li>;
          })}
        </ul>
      </div>}

      <p className="text-center text-xs text-slate-500">Ảnh được xử lý ngay trên thiết bị của bạn, không tải lên máy chủ.</p>
    </div>
  );
}
