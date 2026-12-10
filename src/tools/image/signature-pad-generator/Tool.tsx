"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Download, RotateCcw, Trash2 } from "lucide-react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { ToolProps } from "@/lib/tool-types";

type Point = { x: number; y: number };
type Stroke = { points: Point[]; color: string; width: number };
type Ink = { name: string; value: string };

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 360;
const INKS: Ink[] = [
  { name: "Đen", value: "#111827" },
  { name: "Xanh bút bi", value: "#1746a2" },
  { name: "Đỏ", value: "#c62828" },
];

export default function SignaturePadGenerator({ onStart, onComplete }: ToolProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const [mode, setMode] = useState<"draw" | "name">("draw");
  const [name, setName] = useState("Nguyễn Minh An");
  const [ink, setInk] = useState(INKS[0].value);
  const [weight, setWeight] = useState(5);
  const [style, setStyle] = useState<"italic" | "bold">("italic");
  const [strokeCount, setStrokeCount] = useState(0);
  const [downloaded, setDownloaded] = useState(false);
  const hasSignature = mode === "name" ? Boolean(name.trim()) : strokeCount > 0;

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    if (mode === "name") {
      const value = name.trim();
      if (value) {
        context.fillStyle = ink;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font = style === "italic" ? "italic 76px Georgia, serif" : "bold 76px Georgia, serif";
        context.fillText(value, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, CANVAS_WIDTH - 100);
      }
      return;
    }
    for (const stroke of strokesRef.current) {
      if (!stroke.points.length) continue;
      context.strokeStyle = stroke.color;
      context.fillStyle = stroke.color;
      context.lineWidth = stroke.width;
      context.lineCap = "round";
      context.lineJoin = "round";
      if (stroke.points.length === 1) {
        context.beginPath();
        context.arc(stroke.points[0].x, stroke.points[0].y, stroke.width / 2, 0, Math.PI * 2);
        context.fill();
      } else {
        context.beginPath();
        context.moveTo(stroke.points[0].x, stroke.points[0].y);
        for (let i = 1; i < stroke.points.length; i += 1) {
          const previous = stroke.points[i - 1];
          const point = stroke.points[i];
          context.quadraticCurveTo(previous.x, previous.y, (previous.x + point.x) / 2, (previous.y + point.y) / 2);
        }
        const last = stroke.points[stroke.points.length - 1];
        context.lineTo(last.x, last.y);
        context.stroke();
      }
    }
  }, [ink, mode, name, style]);

  useEffect(() => {
    redraw();
    if (mode === "name" && name.trim()) onComplete();
  }, [mode, name, onComplete, redraw]);

  const pointFromEvent = (event: ReactPointerEvent<HTMLCanvasElement>): Point => {
    const bounds = event.currentTarget.getBoundingClientRect();
    return {
      x: ((event.clientX - bounds.left) / bounds.width) * CANVAS_WIDTH,
      y: ((event.clientY - bounds.top) / bounds.height) * CANVAS_HEIGHT,
    };
  };

  const startStroke = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (mode !== "draw") return;
    event.preventDefault();
    onStart();
    event.currentTarget.setPointerCapture(event.pointerId);
    const stroke = { points: [pointFromEvent(event)], color: ink, width: weight };
    strokesRef.current = [...strokesRef.current, stroke];
    setStrokeCount(strokesRef.current.length);
    activeStrokeRef.current = stroke;
    redraw();
  };

  const continueStroke = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const stroke = activeStrokeRef.current;
    if (!stroke) return;
    event.preventDefault();
    stroke.points.push(pointFromEvent(event));
    redraw();
  };

  const endStroke = () => {
    activeStrokeRef.current = null;
  };

  const clear = () => {
    onStart();
    strokesRef.current = [];
    setStrokeCount(0);
    activeStrokeRef.current = null;
    redraw();
  };

  const undo = () => {
    onStart();
    strokesRef.current = strokesRef.current.slice(0, -1);
    setStrokeCount(strokesRef.current.length);
    redraw();
  };

  const download = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context || !hasSignature) return;
    const { data, width, height } = context.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    let left = width;
    let top = height;
    let right = -1;
    let bottom = -1;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (data[(y * width + x) * 4 + 3] > 0) {
          left = Math.min(left, x);
          right = Math.max(right, x);
          top = Math.min(top, y);
          bottom = Math.max(bottom, y);
        }
      }
    }
    if (right < left || bottom < top) return;
    const margin = 28;
    const x = Math.max(0, left - margin);
    const y = Math.max(0, top - margin);
    const outWidth = Math.min(width - x, right - left + margin * 2);
    const outHeight = Math.min(height - y, bottom - top + margin * 2);
    const output = document.createElement("canvas");
    output.width = outWidth;
    output.height = outHeight;
    output.getContext("2d")?.drawImage(canvas, x, y, outWidth, outHeight, 0, 0, outWidth, outHeight);
    output.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "chu-ky.png";
      link.click();
      URL.revokeObjectURL(url);
      setDownloaded(true);
      onComplete();
      window.setTimeout(() => setDownloaded(false), 1800);
    }, "image/png");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Chế độ tạo chữ ký">
        <button type="button" role="tab" aria-selected={mode === "draw"} onClick={() => { onStart(); setMode("draw"); }} className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${mode === "draw" ? "border border-[#9a462c] bg-[#9a462c] text-white" : "border border-[#dcd5c7] bg-white text-stone-700 hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"}`}>
          Vẽ tay trực tiếp
        </button>
        <button type="button" role="tab" aria-selected={mode === "name"} onClick={() => { onStart(); setMode("name"); }} className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${mode === "name" ? "border border-[#9a462c] bg-[#9a462c] text-white" : "border border-[#dcd5c7] bg-white text-stone-700 hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"}`}>
          Tạo theo tên
        </button>
      </div>

      {mode === "name" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm font-semibold text-stone-700">
            Tên hiển thị
            <input value={name} onChange={(event) => { onStart(); setName(event.target.value); }} maxLength={36} placeholder="Nhập tên của bạn" className="w-full rounded-xl border border-[#dcd5c7] bg-white px-4 py-3 font-normal text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" />
          </label>
          <label className="space-y-2 text-sm font-semibold text-stone-700">
            Phong cách chữ ký
            <select value={style} onChange={(event) => { onStart(); setStyle(event.target.value as "italic" | "bold"); }} className="w-full rounded-xl border border-[#dcd5c7] bg-white px-4 py-3 text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15">
              <option value="italic">Nghiêng mềm mại</option>
              <option value="bold">Nét thanh đậm</option>
            </select>
          </label>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-[#e6e1d6] bg-[#f7f4ee] px-4 py-3">
        <fieldset className="flex flex-wrap items-center gap-2">
          <legend className="mr-1 text-xs font-semibold text-stone-600">Màu mực</legend>
          {INKS.map((option) => (
            <button key={option.value} type="button" onClick={() => { onStart(); setInk(option.value); }} aria-label={option.name} aria-pressed={ink === option.value} className={`h-7 w-7 rounded-full border-2 transition ${ink === option.value ? "border-[#9a462c] ring-3 ring-[#9a462c]/20" : "border-white ring-1 ring-[#dcd5c7]"}`} style={{ backgroundColor: option.value }} />
          ))}
          <span className="text-xs text-stone-700">{INKS.find((option) => option.value === ink)?.name}</span>
        </fieldset>
        {mode === "draw" && (
          <label className="flex min-w-44 flex-1 items-center gap-3 text-xs font-semibold text-stone-600">
            Độ dày nét
            <input type="range" min="2" max="12" value={weight} onChange={(event) => { onStart(); setWeight(Number(event.target.value)); }} className="h-2 flex-1 accent-[#9a462c]" />
            <span className="w-8 text-right tabular-nums">{weight}px</span>
          </label>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#e6e1d6] bg-white">
        <div className="flex items-center justify-between border-b border-[#e6e1d6] bg-[#faf8f4] px-4 py-2.5">
          <span className="text-sm font-semibold text-stone-800">Khung chữ ký</span>
          <span className="text-xs text-stone-500">Nền trong suốt</span>
        </div>
        <canvas ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} onPointerDown={startStroke} onPointerMove={continueStroke} onPointerUp={endStroke} onPointerCancel={endStroke} className={`block h-auto w-full touch-none ${mode === "draw" ? "cursor-crosshair" : "cursor-default"}`} style={{ aspectRatio: `${CANVAS_WIDTH} / ${CANVAS_HEIGHT}`, backgroundImage: "linear-gradient(45deg, #f5f2eb 25%, transparent 25%), linear-gradient(-45deg, #f5f2eb 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f5f2eb 75%), linear-gradient(-45deg, transparent 75%, #f5f2eb 75%)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0" }} aria-label={mode === "draw" ? "Khung vẽ chữ ký" : "Bản xem trước chữ ký theo tên"} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {mode === "draw" && (
            <>
              <button type="button" onClick={undo} disabled={strokeCount === 0} className="inline-flex items-center gap-2 rounded-xl border border-[#dcd5c7] bg-white px-3.5 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c] disabled:cursor-not-allowed disabled:opacity-40"><RotateCcw className="h-4 w-4" />Hoàn tác</button>
              <button type="button" onClick={clear} className="inline-flex items-center gap-2 rounded-xl border border-[#dcd5c7] bg-white px-3.5 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"><Trash2 className="h-4 w-4" />Xóa vẽ lại</button>
            </>
          )}
        </div>
        <button type="button" onClick={download} disabled={!hasSignature} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9a462c] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#7f3822] disabled:cursor-not-allowed disabled:opacity-45">
          {downloaded ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
          {downloaded ? "Đã tải chữ ký" : "Tải chữ ký PNG"}
        </button>
      </div>
      <p className="text-xs leading-relaxed text-stone-500">Ảnh được cắt gọn quanh chữ ký, giữ nền trong suốt và xử lý ngay trên thiết bị của bạn.</p>
    </div>
  );
}
