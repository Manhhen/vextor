"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Eraser, Sparkles } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type TransformMode =
  | "remove-accents"
  | "slug"
  | "upper"
  | "lower"
  | "title"
  | "clean-spaces";

function stripVietnameseAccents(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

function toTitleCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/(^|\s)([^\s])/g, (match, space: string, ch: string) => `${space}${ch.toUpperCase()}`);
}

function transformText(input: string, mode: TransformMode, alsoStripAccents: boolean): string {
  let text = input;
  if (alsoStripAccents && mode !== "remove-accents" && mode !== "slug") {
    text = stripVietnameseAccents(text);
  }

  switch (mode) {
    case "remove-accents":
      return stripVietnameseAccents(text);
    case "slug":
      return stripVietnameseAccents(text)
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, " ")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
    case "upper":
      return text.toUpperCase();
    case "lower":
      return text.toLowerCase();
    case "title":
      return toTitleCase(text);
    case "clean-spaces":
      return text
        .split(/\r?\n/)
        .map((line) => line.trim().replace(/\s+/g, " "))
        .filter((line) => line.length > 0)
        .join("\n");
  }
}

const MODES: { id: TransformMode; label: string }[] = [
  { id: "remove-accents", label: "Bỏ dấu tiếng Việt" },
  { id: "slug", label: "Tạo URL Slug (SEO)" },
  { id: "upper", label: "IN HOA" },
  { id: "lower", label: "chữ thường" },
  { id: "title", label: "Viết Hoa Đầu Từ" },
  { id: "clean-spaces", label: "Xóa khoảng trắng thừa" },
];

export default function RemoveVnAccentsTool({ onStart, onComplete }: ToolProps) {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<TransformMode>("remove-accents");
  const [alsoStrip, setAlsoStrip] = useState(false);
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    if (!input) return "";
    return transformText(input, mode, alsoStrip);
  }, [input, mode, alsoStrip]);

  const stats = useMemo(() => {
    const trimmed = input.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const lines = input ? input.split(/\r?\n/).length : 0;
    return { chars: input.length, words, lines };
  }, [input]);

  const handleInputChange = (value: string) => {
    onStart();
    setInput(value);
    if (value.trim().length > 0) {
      onComplete();
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    onStart();
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      onComplete();
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-5">
      {/* Mode buttons */}
      <div className="flex flex-wrap gap-2">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              onStart();
              setMode(m.id);
              if (input.trim()) onComplete();
            }}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              mode === m.id
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode !== "remove-accents" && mode !== "slug" && (
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
          <input
            type="checkbox"
            checked={alsoStrip}
            onChange={(e) => {
              onStart();
              setAlsoStrip(e.target.checked);
            }}
            className="h-4 w-4 rounded border-slate-300 text-blue-600"
          />
          <span>Đồng thời bỏ dấu tiếng Việt</span>
        </label>
      )}

      {/* Textareas */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-700">Văn bản gốc</label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  handleInputChange(
                    "Đường về quê hương Việt Nam, ngày nắng đẹp!   \n\nCông cụ xử lý văn bản siêu nhanh."
                  )
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Dữ liệu mẫu
              </button>
              {input && (
                <button
                  type="button"
                  onClick={() => setInput("")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-600"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  Xóa
                </button>
              )}
            </div>
          </div>

          <textarea
            rows={7}
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Dán hoặc nhập văn bản tiếng Việt vào đây..."
            className="w-full rounded-xl border border-slate-300 p-3.5 text-sm leading-relaxed text-slate-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none"
          />

          <div className="flex gap-4 text-xs text-slate-500">
            <span>{stats.chars} ký tự</span>
            <span>{stats.words} từ</span>
            <span>{stats.lines} dòng</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-700">Kết quả</label>
            <button
              type="button"
              disabled={!output}
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Đã sao chép" : "Sao chép"}</span>
            </button>
          </div>

          <textarea
            rows={7}
            readOnly
            value={output}
            placeholder="Kết quả sẽ hiện tự động ở đây..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-900 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
