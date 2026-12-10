"use client";

import { useState, type FormEvent } from "react";
import { Clipboard } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type Mode = "encode" | "decode";
const sample = "Xin chào, Vextor!";
const maxInputLength = 250_000;
const fieldClass = "mt-1.5 block w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-base text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-2 focus:ring-[#9a462c]/20";

function encode(source: string, urlSafe: boolean): string {
  const bytes = new TextEncoder().encode(source);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);

  const base64 = btoa(binary);
  return urlSafe ? base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : base64;
}

function decode(source: string, urlSafe: boolean): string {
  const compact = source.replace(/[\t\n\f\r ]/g, "");
  const alphabet = urlSafe ? /^[A-Za-z0-9_-]+={0,2}$/ : /^[A-Za-z0-9+/]+={0,2}$/;
  if (!alphabet.test(compact)) {
    throw new Error("Chuỗi không đúng định dạng đã chọn. Hãy kiểm tra Base64 chuẩn hoặc Base64URL.");
  }

  const normalized = urlSafe ? compact.replace(/-/g, "+").replace(/_/g, "/") : compact;
  let bytes: Uint8Array<ArrayBuffer>;
  try {
    bytes = Uint8Array.from(atob(normalized), (character) => character.charCodeAt(0));
  } catch {
    throw new Error("Chuỗi Base64 chưa đầy đủ hoặc có dấu đệm không hợp lệ.");
  }

  try {
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    throw new Error("Nội dung giải mã không phải văn bản UTF-8.");
  }
}

export default function Base64EncoderDecoder({ onStart, onComplete }: ToolProps) {
  const [mode, setMode] = useState<Mode>("encode");
  const [urlSafe, setUrlSafe] = useState(false);
  const [input, setInput] = useState(sample);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function resetResult() {
    onStart();
    setResult(null);
    setError("");
    setMessage("");
  }

  function convert(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    resetResult();
    if (!input || input.length > maxInputLength) {
      setError("Hãy nhập nội dung từ 1 đến 250.000 ký tự.");
      return;
    }

    try {
      setResult(mode === "encode" ? encode(input, urlSafe) : decode(input, urlSafe));
      onComplete();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Không thể chuyển đổi nội dung.");
    }
  }

  async function copy() {
    if (result === null) return;
    try {
      await navigator.clipboard.writeText(result);
      setMessage("Đã sao chép kết quả.");
      onComplete();
    } catch {
      setMessage("Không thể sao chép tự động. Hãy chọn và sao chép trong ô kết quả.");
    }
  }

  function reverse() {
    if (result === null) return;
    setInput(result);
    setMode(mode === "encode" ? "decode" : "encode");
    resetResult();
  }

  return (
    <form onSubmit={convert} className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold text-stone-800">
          Thao tác
          <select className={fieldClass} value={mode} onChange={(event) => { resetResult(); setMode(event.target.value as Mode); }}>
            <option value="encode">Mã hóa văn bản</option>
            <option value="decode">Giải mã Base64</option>
          </select>
        </label>
        <label className="text-sm font-semibold text-stone-800">
          Định dạng
          <select className={fieldClass} value={urlSafe ? "url" : "standard"} onChange={(event) => { resetResult(); setUrlSafe(event.target.value === "url"); }}>
            <option value="standard">Base64 chuẩn</option>
            <option value="url">Base64URL</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold text-stone-800">
        {mode === "encode" ? "Văn bản UTF-8" : "Chuỗi Base64"}
        <textarea rows={4} className={fieldClass + " font-mono"} maxLength={maxInputLength} spellCheck={false}
          value={input} onChange={(event) => { resetResult(); setInput(event.target.value); }} />
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" className="min-h-11 rounded-xl bg-[#9a462c] px-4 text-sm font-semibold text-white hover:bg-[#7f3822]">
          Chuyển đổi
        </button>
        <button type="button" onClick={() => { resetResult(); setInput(mode === "encode" ? sample : encode(sample, urlSafe)); }}
          className="min-h-11 rounded-xl border border-[#dcd5c7] px-4 text-sm font-semibold text-stone-700 hover:bg-[#f7f4ee]">
          Dữ liệu mẫu
        </button>
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {result !== null && (
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-stone-800">
            Kết quả
            <textarea rows={4} className={fieldClass + " bg-[#f7f4ee] font-mono"} readOnly value={result} spellCheck={false} />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => void copy()} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#dcd5c7] px-3 text-sm font-semibold text-stone-700 hover:bg-[#f7f4ee]">
              <Clipboard className="size-4" aria-hidden="true" />Sao chép
            </button>
            <button type="button" onClick={reverse} disabled={result.length > maxInputLength} className="min-h-11 rounded-xl border border-[#dcd5c7] px-3 text-sm font-semibold text-stone-700 enabled:hover:bg-[#f7f4ee] disabled:opacity-50">
              Dùng làm đầu vào
            </button>
          </div>
        </div>
      )}
      {message && <p role="status" className="text-sm text-stone-700">{message}</p>}
    </form>
  );
}
