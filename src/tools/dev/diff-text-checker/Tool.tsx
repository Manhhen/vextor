"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Minus, Plus, RotateCcw } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type DiffKind = "added" | "removed" | "same";

interface DiffRow {
  kind: DiffKind;
  text: string;
  lineA: number | null;
  lineB: number | null;
}

const SAMPLE_A = `function greet(name) {
  const message = "Hello, " + name;
  return message;
}

greet("Linh");`;

const SAMPLE_B = `function greet(name) {
  const message = "Xin chào, " + name;
  console.log(message);
  return message;
}

greet("Linh");`;

function normalizeLine(line: string, trimWhitespace: boolean, ignoreCase: boolean) {
  let value = trimWhitespace ? line.trim() : line;
  if (ignoreCase) value = value.toLocaleLowerCase();
  return value;
}

function createDiff(
  textA: string,
  textB: string,
  trimWhitespace: boolean,
  ignoreCase: boolean
): DiffRow[] {
  const linesA = textA.split("\n");
  const linesB = textB.split("\n");
  const normalizedA = linesA.map((line) => normalizeLine(line, trimWhitespace, ignoreCase));
  const normalizedB = linesB.map((line) => normalizeLine(line, trimWhitespace, ignoreCase));
  const rows = linesA.length + 1;
  const cols = linesB.length + 1;
  const table = Array.from({ length: rows }, () => new Uint32Array(cols));

  for (let i = linesA.length - 1; i >= 0; i -= 1) {
    for (let j = linesB.length - 1; j >= 0; j -= 1) {
      table[i][j] =
        normalizedA[i] === normalizedB[j]
          ? table[i + 1][j + 1] + 1
          : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }

  const result: DiffRow[] = [];
  let i = 0;
  let j = 0;
  while (i < linesA.length || j < linesB.length) {
    if (
      i < linesA.length &&
      j < linesB.length &&
      normalizedA[i] === normalizedB[j]
    ) {
      result.push({ kind: "same", text: linesA[i], lineA: i + 1, lineB: j + 1 });
      i += 1;
      j += 1;
    } else if (j < linesB.length && (i >= linesA.length || table[i][j + 1] >= table[i + 1][j])) {
      result.push({ kind: "added", text: linesB[j], lineA: null, lineB: j + 1 });
      j += 1;
    } else {
      result.push({ kind: "removed", text: linesA[i], lineA: i + 1, lineB: null });
      i += 1;
    }
  }
  return result;
}

export default function DiffTextCheckerTool({ onStart, onComplete }: ToolProps) {
  const [textA, setTextA] = useState(SAMPLE_A);
  const [textB, setTextB] = useState(SAMPLE_B);
  const [trimWhitespace, setTrimWhitespace] = useState(false);
  const [ignoreCase, setIgnoreCase] = useState(false);

  const diffRows = useMemo(() => {
    const output: DiffRow[] = [];
    const calculated = createDiff(textA, textB, trimWhitespace, ignoreCase);
    for (let i = 0; i < calculated.length; i += 1) output.push(calculated[i]);
    return output;
  }, [textA, textB, trimWhitespace, ignoreCase]);

  const counts = useMemo(() => {
    let added = 0;
    let removed = 0;
    let same = 0;
    for (let i = 0; i < diffRows.length; i += 1) {
      if (diffRows[i].kind === "added") added += 1;
      else if (diffRows[i].kind === "removed") removed += 1;
      else same += 1;
    }
    return { added, removed, same };
  }, [diffRows]);

  useEffect(() => {
    onComplete();
  }, [diffRows, onComplete]);

  const loadSample = () => {
    onStart();
    setTextA(SAMPLE_A);
    setTextB(SAMPLE_B);
  };

  const handleCopy = async () => {
    onStart();
    const output = diffRows
      .map((row) => {
        const marker = row.kind === "added" ? "+" : row.kind === "removed" ? "-" : " ";
        return `${marker} ${row.text}`;
      })
      .join("\n");
    try {
      await navigator.clipboard.writeText(output);
      onComplete();
    } catch {
      // Clipboard can be unavailable outside a secure browser context.
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-stone-600">So sánh nội dung theo từng dòng, ngay trên trình duyệt.</p>
        <button
          type="button"
          onClick={loadSample}
          className="inline-flex items-center gap-2 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"
        >
          <RotateCcw className="h-4 w-4" /> Dữ liệu mẫu
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="block text-sm font-semibold text-stone-800">Văn bản A <span className="font-normal text-stone-500">(bản cũ)</span></span>
          <textarea
            value={textA}
            onChange={(event) => { onStart(); setTextA(event.target.value); }}
            spellCheck={false}
            aria-label="Văn bản A, bản cũ"
            className="min-h-56 w-full resize-y rounded-xl border border-[#dcd5c7] bg-white p-3 font-mono text-sm leading-6 text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15"
            placeholder="Dán văn bản hoặc code cũ..."
          />
        </label>
        <label className="space-y-2">
          <span className="block text-sm font-semibold text-stone-800">Văn bản B <span className="font-normal text-stone-500">(bản mới)</span></span>
          <textarea
            value={textB}
            onChange={(event) => { onStart(); setTextB(event.target.value); }}
            spellCheck={false}
            aria-label="Văn bản B, bản mới"
            className="min-h-56 w-full resize-y rounded-xl border border-[#dcd5c7] bg-white p-3 font-mono text-sm leading-6 text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15"
            placeholder="Dán văn bản hoặc code mới..."
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-[#e6e1d6] bg-[#f7f4ee] px-4 py-3">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-stone-700">
          <input type="checkbox" checked={trimWhitespace} onChange={(event) => { onStart(); setTrimWhitespace(event.target.checked); }} className="h-4 w-4 rounded border-[#dcd5c7] accent-[#9a462c]" />
          Bỏ qua khoảng trắng đầu/cuối dòng
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-stone-700">
          <input type="checkbox" checked={ignoreCase} onChange={(event) => { onStart(); setIgnoreCase(event.target.checked); }} className="h-4 w-4 rounded border-[#dcd5c7] accent-[#9a462c]" />
          Không phân biệt hoa/thường
        </label>
      </div>

      <section aria-live="polite" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-stone-950">Kết quả so sánh</h3>
          <div className="flex flex-wrap gap-2 text-xs font-semibold tabular-nums">
            <span className="rounded-full border border-[#c8ded1] bg-[#ebf3ee] px-3 py-1 text-[#2c5e46]"><ArrowUp className="mr-1 inline h-3.5 w-3.5" />{counts.added} thêm</span>
            <span className="rounded-full border border-[#ecc8c5] bg-[#fdf0ef] px-3 py-1 text-[#a93730]"><ArrowDown className="mr-1 inline h-3.5 w-3.5" />{counts.removed} xóa</span>
            <span className="rounded-full border border-[#e6e1d6] bg-[#f2efe7] px-3 py-1 text-stone-700"><Minus className="mr-1 inline h-3.5 w-3.5" />{counts.same} giữ nguyên</span>
          </div>
        </div>
        <div className="overflow-x-auto rounded-xl border border-[#e6e1d6] bg-white">
          <div className="min-w-[520px] divide-y divide-[#efebe2] font-mono text-sm">
            {diffRows.map((row, index) => {
              const style = row.kind === "added"
                ? "bg-[#ebf3ee] text-[#1f4432]"
                : row.kind === "removed"
                  ? "bg-[#fdf0ef] text-[#7c2621]"
                  : "text-stone-700";
              const sign = row.kind === "added" ? <Plus className="h-4 w-4" /> : row.kind === "removed" ? <Minus className="h-4 w-4" /> : <span className="inline-block w-4" />;
              return (
                <div key={`${row.kind}-${row.lineA ?? "x"}-${row.lineB ?? "y"}-${index}`} className={`grid grid-cols-[3.5rem_3.5rem_1.5rem_1fr] items-start ${style}`}>
                  <span className="border-r border-[#e6e1d6]/80 px-2 py-1 text-right text-xs text-stone-400 tabular-nums">{row.lineA ?? ""}</span>
                  <span className="border-r border-[#e6e1d6]/80 px-2 py-1 text-right text-xs text-stone-400 tabular-nums">{row.lineB ?? ""}</span>
                  <span className="flex justify-center py-1">{sign}</span>
                  <pre className="min-h-7 whitespace-pre-wrap break-all px-2 py-1">{row.text || " "}</pre>
                </div>
              );
            })}
            {diffRows.length === 0 && <p className="p-4 text-center font-sans text-sm text-stone-500">Chưa có nội dung để so sánh.</p>}
          </div>
          <div className="border-t border-[#e6e1d6] bg-[#faf8f4] px-3 py-2 text-xs text-stone-500">Số bên trái: dòng A · Số kế tiếp: dòng B</div>
        </div>
        <button type="button" onClick={() => void handleCopy()} className="inline-flex items-center gap-2 rounded-lg bg-[#9a462c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]">
          Sao chép kết quả
        </button>
      </section>
    </div>
  );
}
