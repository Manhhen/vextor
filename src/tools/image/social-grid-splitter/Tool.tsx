"use client";

import { useRef, useState } from "react";
import JSZip from "jszip";
import { Download, ImagePlus, LoaderCircle, Scissors, Upload } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type Layout = { label: string; cols: number; rows: number };
type Slice = { url: string; name: string; postOrder: number; col: number; row: number };
const LAYOUTS: Layout[] = [
  { label: "3x3 · 9 ảnh vuông", cols: 3, rows: 3 },
  { label: "3x2 · 6 ảnh", cols: 3, rows: 2 },
  { label: "3x1 · 3 ảnh ngang", cols: 3, rows: 1 },
  { label: "2x2 · 4 ảnh", cols: 2, rows: 2 },
];

function createSample(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 900;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createLinearGradient(0, 0, 1200, 900);
  gradient.addColorStop(0, "#4338ca");
  gradient.addColorStop(0.5, "#db2777");
  gradient.addColorStop(1, "#f59e0b");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1200, 900);
  ctx.fillStyle = "rgba(255,255,255,.14)";
  ctx.beginPath();
  ctx.arc(850, 380, 290, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.font = "700 76px system-ui, sans-serif";
  ctx.fillText("ẢNH LƯỚI", 600, 430);
  ctx.font = "500 30px system-ui, sans-serif";
  ctx.fillText("Mẫu thử · kéo xem thứ tự đăng", 600, 490);
  return canvas;
}

function canvasBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Không thể tạo ảnh."))), "image/png")
  );
}

export default function SocialGridSplitter({ onStart, onComplete }: ToolProps) {
  const [layoutIndex, setLayoutIndex] = useState(0);
  const [preview, setPreview] = useState<string | null>(null);
  const [slices, setSlices] = useState<Slice[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [previewAspect, setPreviewAspect] = useState("4 / 3");
  const fileRef = useRef<HTMLInputElement>(null);
  const layout = LAYOUTS[layoutIndex];

  const processImage = async (source: CanvasImageSource, width: number, height: number, previewUrl: string, chosenLayout = layout) => {
    setBusy(true);
    setError("");
    setPreview(previewUrl);
    setPreviewAspect(`${width} / ${height}`);
    setSlices([]);
    try {
      const next: Slice[] = [];
      for (let row = 0; row < chosenLayout.rows; row++) {
        for (let col = 0; col < chosenLayout.cols; col++) {
          const left = Math.floor((col * width) / chosenLayout.cols);
          const top = Math.floor((row * height) / chosenLayout.rows);
          const right = Math.floor(((col + 1) * width) / chosenLayout.cols);
          const bottom = Math.floor(((row + 1) * height) / chosenLayout.rows);
          const canvas = document.createElement("canvas");
          canvas.width = right - left;
          canvas.height = bottom - top;
          canvas.getContext("2d")!.drawImage(source, left, top, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
          const url = URL.createObjectURL(await canvasBlob(canvas));
          const position = row * chosenLayout.cols + col;
          next.push({ url, name: `anh-${String(position + 1).padStart(2, "0")}.png`, postOrder: chosenLayout.rows * chosenLayout.cols - position, col, row });
        }
      }
      setSlices(next);
      onComplete();
    } catch {
      setError("Không thể xử lý ảnh này. Hãy thử một tệp ảnh khác.");
    } finally {
      setBusy(false);
    }
  };

  const handleFile = (file?: File) => {
    if (!file) return;
    onStart();
    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn tệp ảnh hợp lệ.");
      return;
    }
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => void processImage(image, image.naturalWidth, image.naturalHeight, url);
    image.onerror = () => { URL.revokeObjectURL(url); setError("Không thể mở ảnh này."); };
    image.src = url;
  };

  const handleSample = () => {
    onStart();
    const canvas = createSample();
    void processImage(canvas, canvas.width, canvas.height, canvas.toDataURL("image/png"));
  };

  const handleLayout = (index: number) => {
    onStart();
    setLayoutIndex(index);
    if (!preview) return;
    const chosenLayout = LAYOUTS[index];
    if (preview.startsWith("data:")) {
      const image = new Image();
      image.onload = () => void processImage(image, image.naturalWidth, image.naturalHeight, preview, chosenLayout);
      image.src = preview;
    } else {
      const image = new Image();
      image.onload = () => void processImage(image, image.naturalWidth, image.naturalHeight, preview, chosenLayout);
      image.src = preview;
    }
  };

  const downloadZip = async () => {
    if (!slices.length) return;
    onStart();
    const zip = new JSZip();
    await Promise.all(slices.map(async (slice) => {
      const response = await fetch(slice.url);
      zip.file(`${String(slice.postOrder).padStart(2, "0")}-${slice.name}`, await response.blob());
    }));
    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "anh-luoi-instagram.zip";
    anchor.click();
    URL.revokeObjectURL(url);
    onComplete();
  };

  const downloadOne = (slice: Slice) => {
    onStart();
    const anchor = document.createElement("a");
    anchor.href = slice.url;
    anchor.download = `${String(slice.postOrder).padStart(2, "0")}-${slice.name}`;
    anchor.click();
    onComplete();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(event) => handleFile(event.target.files?.[0])} />
        <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-2 rounded-xl bg-[#9a462c] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]">
          <Upload className="h-4 w-4" /> Tải ảnh lên
        </button>
        <button type="button" onClick={handleSample} className="inline-flex items-center gap-2 rounded-xl border border-[#dcd5c7] bg-white px-4 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">
          <ImagePlus className="h-4 w-4" /> Tạo ảnh mẫu thử
        </button>
      </div>

      <div className="space-y-2">
        <label htmlFor="grid-layout" className="block text-sm font-semibold text-stone-700">Bố cục chia ảnh</label>
        <select id="grid-layout" value={layoutIndex} onChange={(event) => handleLayout(Number(event.target.value))} className="w-full rounded-xl border border-[#dcd5c7] bg-white px-4 py-3 text-sm text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15 sm:max-w-sm">
          {LAYOUTS.map((item, index) => <option key={item.label} value={index}>{item.label}</option>)}
        </select>
        <p className="text-xs text-stone-500">Số thứ tự trên ảnh là thứ tự đăng: đăng từ số lớn về số 1 để ghép ảnh đúng chiều.</p>
      </div>

      {error && <p role="alert" className="rounded-xl border border-[#ecc8c5] bg-[#fdf0ef] p-3 text-sm text-[#a93730]">{error}</p>}
      {preview && (
        <div className="space-y-4">
          <div className="relative mx-auto w-full overflow-hidden rounded-xl border border-[#e6e1d6] bg-[#f2efe7]" style={{ aspectRatio: previewAspect, maxWidth: 720 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="Ảnh gốc với đường lưới và thứ tự đăng" className="h-full w-full object-fill" />
            <div className="pointer-events-none absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${layout.cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${layout.rows}, minmax(0, 1fr))` }}>
              {Array.from({ length: layout.rows * layout.cols }, (_, index) => {
                const row = Math.floor(index / layout.cols);
                const col = index % layout.cols;
                return <div key={index} className="flex items-center justify-center border border-white/90" style={{ boxShadow: "inset 0 0 0 1px rgba(28,25,23,.4)" }}><span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-[#9a462c] text-sm font-bold tabular-nums text-white">{layout.rows * layout.cols - (row * layout.cols + col)}</span></div>;
              })}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold tabular-nums text-stone-950">{slices.length} mảnh ảnh đã cắt</h3>
            <button type="button" onClick={() => void downloadZip()} disabled={!slices.length || busy} className="inline-flex items-center gap-2 rounded-xl bg-[#9a462c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822] disabled:opacity-50">
              <Download className="h-4 w-4" /> Tải toàn bộ gói ZIP
            </button>
          </div>
          {busy && <p className="flex items-center gap-2 text-sm text-stone-600"><LoaderCircle className="h-4 w-4 animate-spin" /> Đang cắt ảnh bằng Canvas…</p>}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {slices.map((slice) => <article key={slice.name} className="overflow-hidden rounded-xl border border-[#e6e1d6] bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={slice.url} alt={`Mảnh ${slice.postOrder}, thứ tự đăng ${slice.postOrder}`} className="aspect-square w-full bg-[#faf8f4] object-contain" />
              <div className="space-y-2 p-3"><p className="text-xs font-semibold tabular-nums text-stone-700">Đăng #{slice.postOrder} · {slice.name}</p><button type="button" onClick={() => downloadOne(slice)} className="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-[#dcd5c7] bg-white px-2 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"><Scissors className="h-3.5 w-3.5" /> Tải mảnh này</button></div>
            </article>)}
          </div>
        </div>
      )}
      {!preview && <div className="rounded-2xl border-2 border-dashed border-[#d5cec0] bg-[#f7f4ee] p-8 text-center text-sm text-stone-500">Chọn ảnh hoặc tạo ảnh mẫu thử để bắt đầu chia lưới.</div>}
    </div>
  );
}
