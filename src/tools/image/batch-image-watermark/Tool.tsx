"use client";
/* eslint-disable @next/next/no-img-element -- previews display user-selected local images. */

import { useEffect, useMemo, useState } from "react";
import JSZip from "jszip";
import { Download, ImagePlus, LoaderCircle, PackageCheck, Upload } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type Placement = "bottom-right" | "center" | "repeat";
type SourceImage = { name: string; src: string };

const fieldClass =
  "w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Không thể đọc ảnh này."));
    image.src = src;
  });
}

function drawWatermark(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  text: string,
  fontRatio: number,
  color: string,
  opacity: number,
  angle: number,
  placement: Placement
) {
  if (!text.trim()) return;
  const fontSize = Math.max(12, (width * fontRatio) / 100);
  context.save();
  context.globalAlpha = opacity / 100;
  context.fillStyle = color;
  context.font = `700 ${fontSize}px Arial, sans-serif`;
  context.textBaseline = "middle";
  context.shadowColor = "rgba(0,0,0,.25)";
  context.shadowBlur = Math.max(1, fontSize * 0.08);
  if (placement === "repeat") {
    const stepX = Math.max(fontSize * 5, width * 0.42);
    const stepY = Math.max(fontSize * 3.5, height * 0.24);
    for (let y = -height; y < height * 2; y += stepY) {
      for (let x = -width; x < width * 2; x += stepX) {
        context.save();
        context.translate(x, y);
        context.rotate((angle || -45) * (Math.PI / 180));
        context.fillText(text, 0, 0);
        context.restore();
      }
    }
  } else {
    const padding = Math.max(16, width * 0.035);
    const x = placement === "center" ? width / 2 : width - padding;
    const y = placement === "center" ? height / 2 : height - padding;
    context.textAlign = placement === "center" ? "center" : "right";
    context.translate(x, y);
    context.rotate((angle * Math.PI) / 180);
    context.fillText(text, 0, 0);
  }
  context.restore();
}

async function renderImage(
  source: SourceImage,
  settings: {
    text: string;
    fontRatio: number;
    color: string;
    opacity: number;
    angle: number;
    placement: Placement;
    frame: boolean;
    frameColor: string;
    frameSize: number;
  }
): Promise<Blob> {
  const image = await loadImage(source.src);
  const border = settings.frame ? Math.round((image.width * settings.frameSize) / 100) : 0;
  const canvas = document.createElement("canvas");
  canvas.width = image.width + border * 2;
  canvas.height = image.height + border * 2;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Trình duyệt không hỗ trợ xử lý ảnh.");
  if (border) {
    context.fillStyle = settings.frameColor;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(image, border, border);
  context.save();
  context.translate(border, border);
  drawWatermark(
    context,
    image.width,
    image.height,
    settings.text,
    settings.fontRatio,
    settings.color,
    settings.opacity,
    settings.angle,
    settings.placement
  );
  context.restore();
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Không tạo được ảnh."))), "image/png");
  });
}

function createSample(): SourceImage {
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 650;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Trình duyệt không hỗ trợ tạo ảnh mẫu.");
  const gradient = context.createLinearGradient(0, 0, 900, 650);
  gradient.addColorStop(0, "#e0f2fe");
  gradient.addColorStop(1, "#fef3c7");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 900, 650);
  context.fillStyle = "#fff";
  context.beginPath();
  context.roundRect(230, 120, 440, 420, 50);
  context.fill();
  context.fillStyle = "#0f172a";
  context.beginPath();
  context.roundRect(310, 210, 280, 240, 30);
  context.fill();
  context.fillStyle = "#38bdf8";
  context.beginPath();
  context.arc(450, 330, 75, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#334155";
  context.font = "600 28px Arial";
  context.textAlign = "center";
  context.fillText("ẢNH SẢN PHẨM MẪU", 450, 590);
  return { name: "anh-san-pham-mau.png", src: canvas.toDataURL("image/png") };
}

export default function BatchImageWatermarkTool({ onStart, onComplete }: ToolProps) {
  const [images, setImages] = useState<SourceImage[]>([]);
  const [text, setText] = useState("@ShopCuaBan · 09xx xxx xxx");
  const [color, setColor] = useState("#ffffff");
  const [fontRatio, setFontRatio] = useState(3);
  const [opacity, setOpacity] = useState(65);
  const [angle, setAngle] = useState(-45);
  const [placement, setPlacement] = useState<Placement>("bottom-right");
  const [frame, setFrame] = useState(false);
  const [frameColor, setFrameColor] = useState("#ffffff");
  const [frameSize, setFrameSize] = useState(4);
  const [preview, setPreview] = useState("");
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState("");

  const settings = useMemo(
    () => ({ text, fontRatio, color, opacity, angle, placement, frame, frameColor, frameSize }),
    [text, fontRatio, color, opacity, angle, placement, frame, frameColor, frameSize]
  );

  useEffect(() => {
    let cancelled = false;
    if (!images[0]) {
      return;
    }
    void renderImage(images[0], settings)
      .then((blob) => {
        if (cancelled) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (!cancelled && typeof reader.result === "string") setPreview(reader.result);
        };
        reader.readAsDataURL(blob);
      })
      .catch(() => setMessage("Không thể tạo ảnh xem trước. Hãy thử ảnh khác."));
    return () => {
      cancelled = true;
    };
  }, [images, settings]);

  const addFiles = (files: FileList | null) => {
    if (!files?.length) return;
    onStart();
    setMessage("");
    setPreview("");
    const next = Array.from(files)
      .filter((file) => file.type.startsWith("image/"))
      .map((file) => ({ name: file.name.replace(/\.[^.]+$/, "") || "anh", src: URL.createObjectURL(file) }));
    setImages((current) => {
      current.forEach((item) => {
        if (item.src.startsWith("blob:")) URL.revokeObjectURL(item.src);
      });
      return next;
    });
  };

  const addSample = () => {
    onStart();
    setPreview("");
    setImages([createSample()]);
    setMessage("");
  };

  const downloadOne = async (source: SourceImage) => {
    onStart();
    try {
      const blob = await renderImage(source, settings);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${source.name}-watermark.png`;
      link.click();
      URL.revokeObjectURL(url);
      onComplete();
    } catch {
      setMessage(`Không xử lý được ${source.name}. Vui lòng thử lại.`);
    }
  };

  const downloadZip = async () => {
    if (!images.length || working) return;
    onStart();
    setWorking(true);
    setMessage("");
    try {
      const zip = new JSZip();
      for (let index = 0; index < images.length; index += 1) {
        const image = images[index];
        const blob = await renderImage(image, settings);
        zip.file(`${String(index + 1).padStart(2, "0")}-${image.name}-watermark.png`, blob);
      }
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "anh-san-pham-watermark.zip";
      link.click();
      URL.revokeObjectURL(url);
      onComplete();
      setMessage(`Đã xử lý ${images.length} ảnh và tải ZIP thành công.`);
    } catch {
      setMessage("Có lỗi khi xử lý ảnh. Hãy thử giảm số lượng ảnh hoặc chọn ảnh khác.");
    } finally {
      setWorking(false);
    }
  };

  const control = (label: string, content: React.ReactNode) => (
    <label className="block space-y-1.5">
      <span className="text-sm font-semibold text-stone-700">{label}</span>
      {content}
    </label>
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,.85fr)]">
        <section className="space-y-5">
          <div className="rounded-2xl border-2 border-dashed border-[#d5cec0] bg-[#f7f4ee] p-5 transition-colors hover:border-[#9a462c] hover:bg-[#f7ebe6]/40">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="rounded-xl border border-[#e6e1d6] bg-white p-2.5 text-[#9a462c]"><ImagePlus className="h-5 w-5" /></span>
                <div><h3 className="font-bold text-stone-950">Thêm ảnh sản phẩm</h3><p className="mt-1 text-xs text-stone-600">Chọn một hoặc nhiều ảnh để đóng dấu cùng lúc.</p></div>
              </div>
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#9a462c] px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]">
                  <Upload className="h-4 w-4" /> Tải ảnh lên
                  <input className="sr-only" type="file" accept="image/*" multiple onChange={(event) => addFiles(event.target.files)} />
                </label>
                <button type="button" onClick={addSample} className="inline-flex items-center gap-2 rounded-xl border border-[#dcd5c7] bg-white px-3.5 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Tạo ảnh mẫu</button>
              </div>
            </div>
            <p className="mt-3 text-xs text-stone-500">Định dạng ảnh tùy theo khả năng đọc của trình duyệt. Tất cả xử lý diễn ra trên thiết bị của bạn.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">{control("Nội dung watermark", <input className={fieldClass} value={text} maxLength={100} onChange={(event) => { onStart(); setText(event.target.value); }} placeholder="Ví dụ: @ShopCuaBan · 09xx..." />)}</div>
            {control("Màu chữ", <div className="flex items-center gap-3 rounded-xl border border-[#dcd5c7] bg-white px-3 py-2"><input aria-label="Chọn màu chữ" type="color" value={color} onChange={(event) => { onStart(); setColor(event.target.value); }} className="h-8 w-10 cursor-pointer border-0 bg-transparent" /><span className="text-sm tabular-nums text-stone-600">{color.toUpperCase()}</span></div>)}
            {control(`Cỡ chữ · ${fontRatio}% chiều rộng ảnh`, <input type="range" min="1" max="10" value={fontRatio} onChange={(event) => { onStart(); setFontRatio(Number(event.target.value)); }} className="w-full accent-[#9a462c]" />)}
            {control(`Độ mờ · ${opacity}%`, <input type="range" min="10" max="100" value={opacity} onChange={(event) => { onStart(); setOpacity(Number(event.target.value)); }} className="w-full accent-[#9a462c]" />)}
            {control("Góc xoay", <select className={fieldClass} value={angle} onChange={(event) => { onStart(); setAngle(Number(event.target.value)); }}><option value={-45}>Xoay -45°</option><option value={0}>Thẳng 0°</option></select>)}
            {control("Vị trí watermark", <select className={fieldClass} value={placement} onChange={(event) => { onStart(); setPlacement(event.target.value as Placement); }}><option value="bottom-right">Góc dưới phải</option><option value="center">Giữa ảnh</option><option value="repeat">Lặp lưới chéo toàn ảnh</option></select>)}
          </div>

          <div className="rounded-2xl border border-[#e6e1d6] bg-white p-4">
            <label className="flex cursor-pointer items-center gap-3">
              <input type="checkbox" checked={frame} onChange={(event) => { onStart(); setFrame(event.target.checked); }} className="h-4 w-4 accent-[#9a462c]" />
              <span><span className="block text-sm font-bold text-stone-900">Thêm viền khung quanh ảnh</span><span className="text-xs text-stone-500">Tạo khoảng đệm màu bao quanh ảnh sản phẩm.</span></span>
            </label>
            {frame && <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {control("Màu viền", <div className="flex items-center gap-3 rounded-xl border border-[#dcd5c7] bg-white px-3 py-2"><input aria-label="Chọn màu viền" type="color" value={frameColor} onChange={(event) => { onStart(); setFrameColor(event.target.value); }} className="h-8 w-10 cursor-pointer border-0 bg-transparent" /><span className="text-sm tabular-nums text-stone-600">{frameColor.toUpperCase()}</span><button type="button" onClick={() => { onStart(); setFrameColor("#ffffff"); }} className="ml-auto text-xs font-semibold text-[#9a462c] hover:underline">Trắng</button></div>)}
              {control(`Độ dày · ${frameSize}%`, <input type="range" min="1" max="10" value={frameSize} onChange={(event) => { onStart(); setFrameSize(Number(event.target.value)); }} className="w-full accent-[#9a462c]" />)}
            </div>}
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2"><h3 className="font-bold text-stone-950">Xem trước trực tiếp</h3><span className="rounded-full bg-[#f2efe7] px-2.5 py-1 text-xs font-medium tabular-nums text-stone-700">{images.length} ảnh</span></div>
          <div className="flex min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-[#e6e1d6] bg-[#faf8f4] p-3">
            {preview ? <img src={preview} alt="Ảnh sản phẩm đã chèn watermark xem trước" className="max-h-[420px] max-w-full rounded-lg object-contain" /> : <div className="px-6 text-center text-sm text-stone-500"><ImagePlus className="mx-auto mb-2 h-8 w-8 text-stone-300" />Tải ảnh lên hoặc tạo ảnh mẫu để xem kết quả.</div>}
          </div>
          {images[0] && <button type="button" onClick={() => void downloadOne(images[0])} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#dcd5c7] bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"><Download className="h-4 w-4" /> Tải ảnh xem trước</button>}
        </section>
      </div>

      {images.length > 0 && <section className="space-y-3 rounded-2xl border border-[#e6e1d6] bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="font-bold text-stone-950">Danh sách ảnh</h3><p className="text-xs text-stone-500">Ảnh sẽ được xuất thành PNG để giữ chất lượng và viền màu.</p></div><button type="button" disabled={working} onClick={() => void downloadZip()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9a462c] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#7f3822] disabled:cursor-wait disabled:opacity-60">{working ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <PackageCheck className="h-4 w-4" />}{working ? "Đang xử lý ảnh..." : "Xử lý & Tải toàn bộ ZIP"}</button></div>
        <ul className="divide-y divide-[#e6e1d6]">{images.map((image, index) => <li key={`${image.name}-${index}`} className="flex items-center gap-3 py-2.5"><img src={image.src} alt="" className="h-11 w-11 rounded-lg border border-[#e6e1d6] object-cover" /><span className="min-w-0 flex-1 truncate text-sm font-medium text-stone-800">{image.name}</span><button type="button" onClick={() => void downloadOne(image)} className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#9a462c] transition-colors hover:bg-[#f7ebe6]/60"><Download className="h-3.5 w-3.5" /> Tải lẻ</button></li>)}</ul>
      </section>}
      {message && <p role="status" className="rounded-xl border border-[#e6dccb] bg-[#f7f3ea] px-4 py-3 text-sm text-stone-800">{message}</p>}
    </div>
  );
}
