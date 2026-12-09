"use client";

import { useMemo, useState } from "react";
import JSZip from "jszip";
import * as XLSX from "xlsx";
import { Download, FileSpreadsheet, Printer, QrCode, Upload } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type PaymentRow = { id: number; name: string; amount: number; info: string };

const BANKS = [
  ["VCB", "Vietcombank"], ["TCB", "Techcombank"], ["MB", "MB Bank"],
  ["ACB", "ACB"], ["BIDV", "BIDV"], ["ICB", "VietinBank"],
  ["VPB", "VPBank"], ["TPB", "TPBank"], ["VIB", "VIB"],
  ["MSB", "MSB"], ["STB", "Sacombank"], ["HDB", "HDBank"],
  ["SHB", "SHB"], ["EIB", "Eximbank"], ["OCB", "OCB"],
  ["ACB", "ACB"], ["AGR", "Agribank"], ["BVB", "BVBank"],
] as const;

const SAMPLE = "Nguyen Van A | 350000 | Thu quy thang 12\nDon hang DH-102 | 1250000 | Thanh toan don DH-102\nTran Thi B | 200000 | Hoc phi thang 12";

function parseLines(value: string): PaymentRow[] {
  return value.split(/\r?\n/).map((line, index) => {
    const cols = line.includes("|") ? line.split("|") : line.split(/[\t,;]/);
    const amount = Number(String(cols[1] ?? "").replace(/[^\d.-]/g, ""));
    return { id: index, name: String(cols[0] ?? "").trim(), amount, info: String(cols[2] ?? "").trim() };
  }).filter((row) => row.name && Number.isFinite(row.amount) && row.amount > 0);
}

function qrUrl(bank: string, account: string, row: PaymentRow, accountName: string): string {
  const params = new URLSearchParams({ amount: String(Math.round(row.amount)), addInfo: row.info, accountName });
  return `https://img.vietqr.io/image/${bank}-${encodeURIComponent(account)}-compact2.png?${params.toString()}`;
}

const money = (amount: number) => new Intl.NumberFormat("vi-VN").format(amount) + " đ";

export default function VietQrBatchGenerator({ onStart, onComplete }: ToolProps) {
  const [bank, setBank] = useState("VCB");
  const [account, setAccount] = useState("");
  const [accountName, setAccountName] = useState("");
  const [text, setText] = useState(SAMPLE);
  const [busy, setBusy] = useState(false);
  const rows = useMemo(() => parseLines(text), [text]);

  const loadFile = async (file?: File) => {
    if (!file) return;
    onStart();
    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const values = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, raw: false });
      setText(values.map((row) => row.slice(0, 3).map((cell) => String(cell ?? "")).join(" | ")).join("\n"));
    } catch {
      window.alert("Không đọc được tệp. Vui lòng chọn Excel hoặc CSV hợp lệ.");
    }
  };

  const downloadZip = async () => {
    if (!rows.length || !account.trim()) return;
    onStart();
    setBusy(true);
    try {
      const zip = new JSZip();
      await Promise.all(rows.map(async (row, index) => {
        const url = qrUrl(bank, account.trim(), row, accountName.trim());
        const fileBase = `${String(index + 1).padStart(2, "0")}-${row.name.replace(/[\\/:*?"<>|]/g, "_").slice(0, 50)}`;
        try {
          const response = await fetch(url);
          if (!response.ok) throw new Error("QR image unavailable");
          zip.file(`${fileBase}.png`, await response.blob());
        } catch {
          zip.file(`${fileBase}-link.txt`, `Không tải được ảnh tự động. Mở liên kết để xem hoặc tải QR:\n${url}`);
        }
      }));
      const blob = await zip.generateAsync({ type: "blob" });
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = "vietqr-thu-tien.zip";
      anchor.click();
      URL.revokeObjectURL(objectUrl);
      onComplete();
    } finally {
      setBusy(false);
    }
  };

  const ready = Boolean(account.trim());

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#e6e1d6] bg-white p-4 sm:p-5">
        <div className="mb-4 flex items-center gap-2 text-base font-bold text-stone-950"><QrCode className="h-5 w-5 text-[#9a462c]" />Tài khoản nhận chung</div>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="space-y-1.5 text-sm font-semibold text-stone-700">Ngân hàng
            <select value={bank} onChange={(e) => { onStart(); setBank(e.target.value); }} className="w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-3 font-normal text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15">
              {BANKS.map(([code, name], index) => <option key={`${code}-${index}`} value={code}>{name}</option>)}
            </select>
          </label>
          <label className="space-y-1.5 text-sm font-semibold text-stone-700">Số tài khoản
            <input value={account} onChange={(e) => { onStart(); setAccount(e.target.value); }} placeholder="Nhập số tài khoản" className="w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-3 font-normal tabular-nums text-stone-900 placeholder:text-stone-400 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" />
          </label>
          <label className="space-y-1.5 text-sm font-semibold text-stone-700">Tên chủ tài khoản
            <input value={accountName} onChange={(e) => { onStart(); setAccountName(e.target.value); }} placeholder="Ví dụ: NGUYEN VAN A" className="w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-3 font-normal text-stone-900 placeholder:text-stone-400 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" />
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-[#e6e1d6] bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="font-bold text-stone-950">Danh sách cần tạo QR</h2><p className="mt-1 text-xs text-stone-500">Mỗi dòng: Tên người/Mã đơn | Số tiền | Nội dung CK</p></div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { onStart(); setText(SAMPLE); }} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Dữ liệu mẫu</button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"><Upload className="h-3.5 w-3.5" />Tải Excel/CSV<input type="file" accept=".xlsx,.xls,.csv" className="sr-only" onChange={(e) => void loadFile(e.target.files?.[0])} /></label>
          </div>
        </div>
        <textarea value={text} onChange={(e) => { onStart(); setText(e.target.value); }} rows={6} spellCheck={false} className="mt-4 w-full rounded-xl border border-[#dcd5c7] bg-[#faf8f4] p-3 font-mono text-sm text-stone-800 placeholder:text-stone-400 focus:border-[#9a462c] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" placeholder="Nguyen Van A | 350000 | Thu quy thang 12" />
        <div className="mt-2 flex items-center gap-2 text-xs text-stone-500"><FileSpreadsheet className="h-4 w-4 text-stone-400" />Đã nhận diện <strong className="tabular-nums text-stone-900">{rows.length}</strong> dòng hợp lệ. Excel đọc ba cột đầu theo thứ tự trên.</div>
      </section>

      <div className="flex flex-wrap gap-3 print:hidden">
        <button type="button" disabled={!ready || !rows.length || busy} onClick={() => void downloadZip()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9a462c] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#7f3822] disabled:cursor-not-allowed disabled:opacity-50"><Download className="h-4 w-4" />{busy ? "Đang đóng gói…" : "Tải toàn bộ ảnh PNG dạng ZIP"}</button>
        <button type="button" disabled={!ready || !rows.length} onClick={() => { onStart(); window.print(); onComplete(); }} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dcd5c7] bg-white px-4 py-3 text-sm font-bold text-stone-800 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c] disabled:opacity-50"><Printer className="h-4 w-4" />In phiếu thu QR</button>
        {!ready && <span className="self-center text-xs font-medium text-[#805517]">Nhập số tài khoản để tạo mã.</span>}
      </div>

      <section id="vietqr-print-area" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 print:grid-cols-2 print:gap-3">
        {rows.map((row, index) => {
          const src = qrUrl(bank, account.trim() || "0000000000", row, accountName.trim());
          return <article key={`${row.id}-${row.name}`} className="break-inside-avoid rounded-2xl border border-[#e6e1d6] bg-white p-4 print:rounded-lg print:border-stone-400 print:shadow-none">
            <div className="flex items-center justify-between gap-2 border-b border-[#f0ece3] pb-3"><div className="min-w-0"><p className="truncate text-xs font-semibold uppercase tracking-wide text-[#7b3f2b]">Phiếu thu #{index + 1}</p><h3 className="mt-1 truncate font-bold text-stone-950">{row.name}</h3></div><span className="shrink-0 rounded-lg border border-[#e7cfc4] bg-[#f7ebe6]/70 px-2.5 py-1.5 text-sm font-extrabold tabular-nums text-[#7b3f2b]">{money(row.amount)}</span></div>
            <div className="flex justify-center py-3">
              {/* eslint-disable-next-line @next/next/no-img-element -- VietQR image is served dynamically by the QR provider. */}
              <img src={src} alt={`Mã QR chuyển khoản ${row.name}`} width={220} height={220} className="h-52 w-52 rounded-lg object-contain" loading="lazy" />
            </div>
            <dl className="space-y-1.5 border-t border-[#f0ece3] pt-3 text-xs text-stone-600"><div className="flex justify-between gap-3"><dt>Ngân hàng</dt><dd className="text-right font-semibold text-stone-900">{BANKS.find(([code]) => code === bank)?.[1]} · {bank}</dd></div><div className="flex justify-between gap-3"><dt>Số tài khoản</dt><dd className="text-right font-semibold tabular-nums text-stone-900">{account || "Chưa nhập"}</dd></div>{accountName && <div className="flex justify-between gap-3"><dt>Chủ tài khoản</dt><dd className="text-right font-semibold text-stone-900">{accountName}</dd></div>}<div className="flex justify-between gap-3"><dt>Nội dung CK</dt><dd className="max-w-[65%] text-right font-semibold text-stone-900">{row.info || "—"}</dd></div></dl>
          </article>;
        })}
      </section>
      <style jsx global>{`@media print { body * { visibility: hidden !important; } #vietqr-print-area, #vietqr-print-area * { visibility: visible !important; } #vietqr-print-area { position: absolute; inset: 0; width: 100%; padding: 8mm; } @page { size: A4; margin: 6mm; } }`}</style>
    </div>
  );
}
