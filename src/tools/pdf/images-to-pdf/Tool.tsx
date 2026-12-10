"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, Download, ImagePlus, Trash2 } from "lucide-react";
import { PageSizes, PDFDocument } from "pdf-lib";
import type { ToolProps } from "@/lib/tool-types";

type ImageItem = { id: number; file: File };
type Orientation = "auto" | "portrait" | "landscape";

const megabyte = 1024 * 1024;
const maxImages = 40;
const selectClass = "mt-1.5 w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-base text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-2 focus:ring-[#9a462c]/20";
const rowButton = "grid size-10 place-items-center rounded-lg border border-[#e6e1d6] text-stone-700 enabled:hover:bg-[#f7f4ee] disabled:opacity-35";

function jpegFromCanvas(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Không thể tạo ảnh để đưa vào PDF."));
    }, "image/jpeg", 0.9);
  });
}

async function prepareImage(file: File): Promise<Blob> {
  const image = await createImageBitmap(file);
  const canvas = document.createElement("canvas");

  try {
    const scale = Math.min(1, 2400 / Math.max(image.width, image.height));
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("Trình duyệt không hỗ trợ xử lý ảnh.");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await jpegFromCanvas(canvas);
  } finally {
    image.close();
    canvas.width = 0;
    canvas.height = 0;
  }
}

async function sampleImage(page: number, landscape: boolean): Promise<File> {
  const canvas = document.createElement("canvas");
  canvas.width = landscape ? 880 : 620;
  canvas.height = landscape ? 620 : 880;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Không thể tạo ảnh mẫu.");
  ctx.fillStyle = "#f9f5ee";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = page === 1 ? "#9a462c" : "#285e49";
  ctx.fillRect(42, 42, canvas.width - 84, 122);
  ctx.fillStyle = "#fff";
  ctx.font = "bold 36px sans-serif";
  ctx.fillText("Trang mẫu " + page, 70, 112);
  ctx.fillStyle = "#d9cfc1";
  for (let y = 220; y < canvas.height - 65; y += 48) {
    ctx.fillRect(55, y, canvas.width - 110, 12);
  }
  return new File([await jpegFromCanvas(canvas)], "anh-mau-" + page + ".jpg", { type: "image/jpeg" });
}

export default function ImagesToPdf({ onStart, onComplete }: ToolProps) {
  const fileInput = useRef<HTMLInputElement>(null);
  const nextId = useRef(0);
  const [items, setItems] = useState<ImageItem[]>([]);
  const [orientation, setOrientation] = useState<Orientation>("auto");
  const [margin, setMargin] = useState(10);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function begin() {
    onStart();
    setError("");
    setMessage("");
  }

  function asItems(files: File[]) {
    return files.map((file) => ({ file, id: nextId.current++ }));
  }

  function addFiles(files: File[]) {
    if (!files.length || busy) return;
    begin();
    if (files.some((file) => !/^image\/(?:jpeg|png|webp)$/.test(file.type) && !/\.(?:jpe?g|png|webp)$/i.test(file.name))) {
      setError("Chỉ hỗ trợ ảnh JPG, PNG và WebP.");
      return;
    }
    if (files.some((file) => file.size === 0 || file.size > 25 * megabyte)) {
      setError("Mỗi ảnh phải có nội dung và không vượt quá 25 MB.");
      return;
    }

    const totalSize = [...items.map(({ file }) => file), ...files].reduce((sum, file) => sum + file.size, 0);
    if (items.length + files.length > maxImages || totalSize > 100 * megabyte) {
      setError("Có thể thêm tối đa 40 ảnh và tổng dung lượng không quá 100 MB.");
      return;
    }
    const added = asItems(files);
    setItems((current) => [...current, ...added]);
  }

  async function loadSample() {
    if (busy) return;
    begin();
    setBusy(true);
    try {
      const files = await Promise.all([sampleImage(1, false), sampleImage(2, true)]);
      setItems(asItems(files));
      setOrientation("auto");
      setMargin(10);
    } catch {
      setError("Không thể tạo ảnh mẫu trên trình duyệt này.");
    } finally {
      setBusy(false);
    }
  }

  function move(index: number, step: -1 | 1) {
    begin();
    setItems((current) => {
      const target = index + step;
      if (target < 0 || target >= current.length) return current;
      const ordered = [...current];
      [ordered[index], ordered[target]] = [ordered[target], ordered[index]];
      return ordered;
    });
  }

  async function exportPdf() {
    if (busy || !items.length) return;
    begin();
    setBusy(true);
    try {
      const pdf = await PDFDocument.create();
      const inset = margin * 72 / 25.4;
      for (const { file } of items) {
        let blob: Blob;
        try {
          blob = await prepareImage(file);
        } catch {
          throw new Error("Không đọc được ảnh “" + file.name + "”. Hãy đổi ảnh hoặc kiểm tra file.");
        }
        const image = await pdf.embedJpg(await blob.arrayBuffer());
        const landscape = orientation === "landscape" || (orientation === "auto" && image.width > image.height);
        const [width, height] = landscape ? [PageSizes.A4[1], PageSizes.A4[0]] : PageSizes.A4;
        const page = pdf.addPage([width, height]);
        const size = image.scaleToFit(width - 2 * inset, height - 2 * inset);
        page.drawImage(image, { ...size, x: (width - size.width) / 2, y: (height - size.height) / 2 });
      }

      const bytes = new Uint8Array(await pdf.save());
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "anh-sang-pdf.pdf";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage("Đã tạo PDF gồm " + items.length + " trang.");
      onComplete();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Không thể tạo PDF.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <div onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); addFiles(Array.from(event.dataTransfer.files)); }}
        className="rounded-2xl border-2 border-dashed border-[#d5cec0] bg-[#f7f4ee] p-5 text-center sm:p-7">
        <ImagePlus className="mx-auto mb-2 size-6 text-[#9a462c]" aria-hidden="true" />
        <p className="font-semibold text-stone-900">Chọn hoặc kéo thả ảnh JPG, PNG, WebP</p>
        <p className="mt-1 text-sm text-stone-600">Tối đa 40 ảnh. Mỗi ảnh thành một trang PDF.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button type="button" disabled={busy} onClick={() => { onStart(); fileInput.current?.click(); }} className="min-h-11 rounded-xl bg-[#9a462c] px-4 text-sm font-semibold text-white enabled:hover:bg-[#7f3822] disabled:opacity-50">
            {items.length ? "Thêm ảnh" : "Chọn ảnh"}
          </button>
          <button type="button" disabled={busy} onClick={() => void loadSample()} className="min-h-11 rounded-xl border border-[#dcd5c7] bg-white px-4 text-sm font-semibold text-stone-700 enabled:hover:bg-[#f7ebe6] disabled:opacity-50">
            Dữ liệu mẫu
          </button>
        </div>
        <input type="file" multiple hidden ref={fileInput} accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          onChange={(event) => { addFiles(Array.from(event.currentTarget.files ?? [])); event.currentTarget.value = ""; }} />
      </div>
      {items.length > 0 && (
        <ol aria-label="Thứ tự ảnh trong PDF" className="divide-y divide-stone-200 rounded-xl border border-[#e6e1d6]">
          {items.map(({ id, file }, index) => (
            <li key={id} className="flex items-center gap-2 p-2 sm:gap-3 sm:p-3">
              <span className="min-w-6 text-right text-xs font-semibold tabular-nums text-stone-500">{index + 1}.</span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-stone-800" title={file.name}>{file.name}</span>
              <div className="flex shrink-0 gap-1">
                <button type="button" aria-label={"Đưa " + file.name + " lên"} onClick={() => move(index, -1)} disabled={busy || index === 0} className={rowButton}><ArrowUp className="size-4" /></button>
                <button type="button" aria-label={"Đưa " + file.name + " xuống"} onClick={() => move(index, 1)} disabled={busy || index === items.length - 1} className={rowButton}><ArrowDown className="size-4" /></button>
                <button type="button" aria-label={"Bỏ " + file.name} onClick={() => { begin(); setItems((current) => current.filter((item) => item.id !== id)); }} disabled={busy} className={rowButton}><Trash2 className="size-4" /></button>
              </div>
            </li>
          ))}
        </ol>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold text-stone-800">
          Hướng trang A4
          <select className={selectClass} disabled={busy} value={orientation} onChange={(event) => { begin(); setOrientation(event.target.value as Orientation); }}>
            <option value="auto">Tự động theo từng ảnh</option>
            <option value="portrait">Dọc</option>
            <option value="landscape">Ngang</option>
          </select>
        </label>
        <label className="text-sm font-semibold text-stone-800">
          Lề trang
          <select className={selectClass} disabled={busy} value={margin} onChange={(event) => { begin(); setMargin(Number(event.target.value)); }}>
            <option value={0}>0 mm</option>
            <option value={10}>10 mm</option>
            <option value={20}>20 mm</option>
          </select>
        </label>
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {message && <p role="status" className="text-sm text-[#285e49]">{message}</p>}
      <button type="button" disabled={busy || !items.length} onClick={() => void exportPdf()}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#9a462c] px-4 text-sm font-semibold text-white enabled:hover:bg-[#7f3822] disabled:opacity-50 sm:w-auto">
        <Download className="size-4" aria-hidden="true" />{busy ? "Đang xử lý…" : "Tạo và tải PDF"}
      </button>
    </div>
  );
}
