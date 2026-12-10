"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, RefreshCw } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type FieldKey = "id" | "fullName" | "phone" | "email" | "address" | "province" | "dob" | "cccd" | "salaryVnd" | "company";
type Row = Record<string, string | number>;
type Format = "json" | "csv" | "sql" | "table";

const FIELDS: { key: FieldKey; label: string }[] = [
  { key: "id", label: "STT / UUID" }, { key: "fullName", label: "Họ tên" },
  { key: "phone", label: "Số điện thoại" }, { key: "email", label: "Email" },
  { key: "address", label: "Địa chỉ" }, { key: "province", label: "Tỉnh / Thành phố" },
  { key: "dob", label: "Ngày sinh" }, { key: "cccd", label: "CCCD mẫu" },
  { key: "salaryVnd", label: "Mức lương (VND)" }, { key: "company", label: "Công ty" },
];
const DEFAULT_SELECTED: FieldKey[] = FIELDS.map((f) => f.key);
const PROVINCES: [string, string][] = [
  ["Hà Nội", "001"], ["Hà Giang", "002"], ["Cao Bằng", "004"], ["Bắc Kạn", "006"], ["Tuyên Quang", "008"], ["Lào Cai", "010"], ["Điện Biên", "011"], ["Lai Châu", "012"], ["Sơn La", "014"], ["Yên Bái", "015"], ["Hòa Bình", "017"], ["Thái Nguyên", "019"], ["Lạng Sơn", "020"], ["Quảng Ninh", "022"], ["Bắc Giang", "024"], ["Phú Thọ", "025"], ["Vĩnh Phúc", "026"], ["Bắc Ninh", "027"], ["Hải Dương", "030"], ["Hải Phòng", "031"], ["Hưng Yên", "033"], ["Thái Bình", "034"], ["Hà Nam", "035"], ["Nam Định", "036"], ["Ninh Bình", "037"], ["Thanh Hóa", "038"], ["Nghệ An", "040"], ["Hà Tĩnh", "042"], ["Quảng Bình", "044"], ["Quảng Trị", "045"], ["Thừa Thiên Huế", "046"], ["Đà Nẵng", "048"], ["Quảng Nam", "049"], ["Quảng Ngãi", "051"], ["Bình Định", "052"], ["Phú Yên", "054"], ["Khánh Hòa", "056"], ["Ninh Thuận", "058"], ["Bình Thuận", "060"], ["Kon Tum", "062"], ["Gia Lai", "064"], ["Đắk Lắk", "066"], ["Đắk Nông", "067"], ["Lâm Đồng", "068"], ["Bình Phước", "070"], ["Tây Ninh", "072"], ["Bình Dương", "074"], ["Đồng Nai", "075"], ["Bà Rịa - Vũng Tàu", "077"], ["TP. Hồ Chí Minh", "079"], ["Long An", "080"], ["Tiền Giang", "082"], ["Bến Tre", "083"], ["Trà Vinh", "084"], ["Vĩnh Long", "086"], ["Đồng Tháp", "087"], ["An Giang", "089"], ["Kiên Giang", "091"], ["Cần Thơ", "092"], ["Hậu Giang", "093"], ["Sóc Trăng", "094"], ["Bạc Liêu", "095"], ["Cà Mau", "096"],
];
const SURNAMES = ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Huỳnh", "Phan", "Vũ", "Võ", "Đặng", "Bùi", "Đỗ", "Hồ", "Ngô", "Dương", "Lý"];
const MIDDLE = ["Văn", "Thị", "Minh", "Ngọc", "Hoàng", "Gia", "Quốc", "Thanh", "Hữu", "Đức", "Thu", "Bảo"];
const GIVEN = ["An", "Anh", "Bình", "Châu", "Dũng", "Giang", "Hà", "Hải", "Hạnh", "Hiếu", "Hoa", "Hùng", "Hương", "Khánh", "Lan", "Linh", "Long", "Mai", "Minh", "Nam", "Nhi", "Phong", "Phúc", "Quân", "Thảo", "Trang", "Tuấn", "Vy"];
const STREETS = ["Lê Lợi", "Nguyễn Huệ", "Trần Phú", "Điện Biên Phủ", "Lý Thường Kiệt", "Hai Bà Trưng", "Phan Chu Trinh", "Cách Mạng Tháng Tám"];
const COMPANIES = ["Công ty TNHH Sao Việt", "Công ty Cổ phần Ánh Dương", "Công ty TNHH Minh Long", "Công ty Cổ phần Sông Hồng", "Công ty TNHH An Phát", "Công ty Cổ phần Đại Nam", "Công ty TNHH Thành Công", "Công ty Cổ phần Việt Tiến"];
const pick = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];
const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const unaccent = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
const uuid = () => globalThis.crypto?.randomUUID?.() ?? "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => { const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); });
function makeRow(index: number, idMode: "stt" | "uuid" = "stt"): Record<FieldKey, string | number> {
  const [province, code] = pick(PROVINCES);
  const year = rand(1960, 2005);
  const month = rand(1, 12);
  const day = rand(1, new Date(year, month, 0).getDate());
  const fullName = `${pick(SURNAMES)} ${pick(MIDDLE)} ${pick(GIVEN)}`;
  const genderCentury = year >= 2000 ? (Math.random() < 0.5 ? 2 : 3) : (Math.random() < 0.5 ? 0 : 1);
  const cccd = `${code}${genderCentury}${String(year % 100).padStart(2, "0")}${String(rand(0, 999999)).padStart(6, "0")}`;
  const phonePrefix = pick(["032", "033", "034", "035", "036", "037", "038", "039", "052", "056", "058", "059", "070", "076", "077", "078", "079", "081", "082", "083", "084", "085", "086", "088", "089", "090", "091", "094", "096", "097", "098"]);
  return {
    id: idMode === "uuid" ? uuid() : `${index + 1}`,
    fullName,
    phone: `${phonePrefix}${String(rand(0, 9999999)).padStart(7, "0")}`,
    email: `${unaccent(fullName).toLowerCase().replace(/\s+/g, ".")}${rand(1, 99)}@example.com`,
    address: `${rand(1, 999)} ${pick(STREETS)}, ${pick(["Phường 1", "Phường 5", "Phường Tân Định", "Phường Bến Nghé", "Phường Trung Hòa", "Phường Minh Khai"])}, ${province}`,
    province,
    dob: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
    cccd,
    salaryVnd: rand(8, 80) * 500_000,
    company: pick(COMPANIES),
  };
}
function csvCell(value: string | number): string {
  const text = String(value);
  const safe = /^[=+@]/.test(text) || (/^-/.test(text) && !/^-\d+(?:\.\d+)?$/.test(text)) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}
function sqlValue(value: string | number): string { return typeof value === "number" ? String(value) : `'${value.replace(/'/g, "''")}'`; }

export default function VnMockDataGenerator({ onStart, onComplete }: ToolProps) {
  const [count, setCount] = useState(50);
  const [idMode, setIdMode] = useState<"stt" | "uuid">("stt");
  const [selected, setSelected] = useState<FieldKey[]>(DEFAULT_SELECTED);
  const [names, setNames] = useState<Record<FieldKey, string>>(() => Object.fromEntries(FIELDS.map((f) => [f.key, f.key])) as Record<FieldKey, string>);
  const [format, setFormat] = useState<Format>("json");
  const [rows, setRows] = useState<Row[]>(() => Array.from({ length: 50 }, (_, i) => makeRow(i)));
  const [copied, setCopied] = useState(false);
  const columns = FIELDS.filter((f) => selected.includes(f.key));
  const output = useMemo(() => {
    const activeColumns = FIELDS.filter((field) => selected.includes(field.key));
    const data = rows.map((row) => Object.fromEntries(activeColumns.map((field) => [names[field.key] || field.key, row[field.key]])));
    if (format === "json") return JSON.stringify(data, null, 2);
    if (format === "csv") return [activeColumns.map((f) => csvCell(names[f.key] || f.key)).join(","), ...data.map((row) => Object.values(row).map(csvCell).join(","))].join("\r\n");
    if (format === "sql") return data.map((row) => `INSERT INTO users (${Object.keys(row).map((key) => `\`${key.replace(/`/g, "``")}\``).join(", ")}) VALUES (${Object.values(row).map(sqlValue).join(", ")});`).join("\n");
    return "";
  }, [rows, format, selected, names]);
  const generate = () => {
    onStart();
    const safeCount = Math.min(1000, Math.max(5, Number(count) || 5));
    setCount(safeCount);
    setRows(Array.from({ length: safeCount }, (_, i) => makeRow(i, idMode)));
    onComplete();
  };
  const setFieldName = (key: FieldKey, value: string) => { onStart(); setNames((prev) => ({ ...prev, [key]: value })); };
  const toggleField = (key: FieldKey) => { onStart(); setSelected((prev) => prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]); };
  const handleCopy = async () => {
    onStart();
    try {
      await navigator.clipboard.writeText(format === "table" ? JSON.stringify(rows.slice(0, 10), null, 2) : output);
      setCopied(true); onComplete(); window.setTimeout(() => setCopied(false), 1800);
    } catch { /* Clipboard permissions may be unavailable in insecure contexts. */ }
  };
  const download = () => {
    onStart();
    const body = format === "table" ? JSON.stringify(rows, null, 2) : output;
    const mime = format === "csv" ? "text/csv;charset=utf-8" : format === "sql" ? "text/plain;charset=utf-8" : "application/json;charset=utf-8";
    const blob = new Blob([format === "csv" ? `\uFEFF${body}` : body], { type: mime });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `mock-data-vn.${format === "table" ? "json" : format}`; anchor.click(); URL.revokeObjectURL(url); onComplete();
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#e6e1d6] bg-white p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="text-base font-bold text-stone-950">Trường dữ liệu</h2><p className="mt-1 text-sm text-stone-500">Chọn trường cần tạo và đặt tên cột theo ý bạn.</p></div>
          <button type="button" onClick={generate} className="inline-flex items-center gap-2 rounded-xl bg-[#9a462c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]"><RefreshCw className="h-4 w-4" />Tạo lại dữ liệu</button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {FIELDS.map((field) => <div key={field.key} className="flex items-center gap-2 rounded-xl border border-[#e6e1d6] bg-[#faf8f4] p-3">
            <input id={`field-${field.key}`} type="checkbox" checked={selected.includes(field.key)} onChange={() => toggleField(field.key)} aria-label={`Chọn ${field.label}`} className="h-4 w-4 shrink-0 accent-[#9a462c]" />
            <label htmlFor={`field-${field.key}`} className="min-w-0 flex-1 text-sm font-medium text-stone-800">{field.label}</label>
            <input value={names[field.key]} onChange={(e) => setFieldName(field.key, e.target.value)} aria-label={`Tên cột ${field.label}`} className="w-2/5 min-w-0 max-w-28 rounded-lg border border-[#dcd5c7] bg-white px-2.5 py-1.5 text-sm text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" />
          </div>)}
        </div>
      </section>
      <section className="grid gap-4 rounded-2xl border border-[#e6e1d6] bg-white p-4 sm:grid-cols-2 sm:p-5">
        <div><label htmlFor="id-mode" className="mb-2 block text-sm font-semibold text-stone-800">Kiểu trường ID</label><select id="id-mode" value={idMode} onChange={(e) => { onStart(); setIdMode(e.target.value as "stt" | "uuid"); }} className="mb-4 w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15"><option value="stt">Số thứ tự (STT)</option><option value="uuid">UUID</option></select><label htmlFor="row-count" className="mb-2 block text-sm font-semibold text-stone-800">Số dòng (5–1.000)</label><input id="row-count" type="number" min={5} max={1000} value={count} onChange={(e) => { onStart(); setCount(Number(e.target.value)); }} className="w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-sm text-stone-900 tabular-nums focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" /><div className="mt-2 flex flex-wrap gap-2">{[10, 50, 100, 500, 1000].map((n) => <button type="button" key={n} onClick={() => { onStart(); setCount(n); }} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-1 text-xs font-semibold text-stone-700 tabular-nums transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">{n.toLocaleString("vi-VN")}</button>)}</div></div>
        <div><label htmlFor="output-format" className="mb-2 block text-sm font-semibold text-stone-800">Định dạng xuất</label><select id="output-format" value={format} onChange={(e) => { onStart(); setFormat(e.target.value as Format); }} className="w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15"><option value="json">JSON</option><option value="csv">CSV (UTF-8 BOM)</option><option value="sql">SQL INSERT</option><option value="table">Bảng xem trước</option></select><p className="mt-2 text-xs text-stone-500">Dữ liệu được xử lý ngay trên trình duyệt.</p></div>
      </section>
      <section className="overflow-hidden rounded-2xl border border-[#e6e1d6] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e1d6] bg-[#f7f4ee] px-4 py-3"><div className="text-sm font-semibold text-stone-900">Kết quả <span className="font-normal text-stone-500 tabular-nums">· {rows.length.toLocaleString("vi-VN")} dòng</span></div><div className="flex gap-2"><button type="button" onClick={() => void handleCopy()} disabled={selected.length === 0} className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c] disabled:opacity-50">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}{copied ? "Đã sao chép" : "Sao chép"}</button><button type="button" onClick={download} disabled={selected.length === 0} className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 disabled:opacity-50"><Download className="h-3.5 w-3.5" />Tải file</button></div></div>
        {selected.length === 0 ? <p className="p-6 text-center text-sm text-stone-500">Chọn ít nhất một trường để hiển thị kết quả.</p> : format === "table" ? <div className="max-h-[480px] overflow-auto"><table className="min-w-full divide-y divide-[#efebe2] text-left text-xs"><thead className="sticky top-0 bg-[#f7f4ee]"><tr>{columns.map((f) => <th key={f.key} className="whitespace-nowrap px-3 py-2.5 font-semibold text-stone-600">{names[f.key] || f.key}</th>)}</tr></thead><tbody className="divide-y divide-[#efebe2]">{rows.slice(0, 100).map((row, index) => <tr key={index} className="hover:bg-[#faf8f4]">{columns.map((f) => <td key={f.key} className="whitespace-nowrap px-3 py-2 text-stone-800 tabular-nums">{row[f.key]}</td>)}</tr>)}</tbody></table>{rows.length > 100 && <p className="border-t border-[#efebe2] bg-[#faf8f4] p-2 text-center text-xs text-stone-500">Đang xem 100 dòng đầu; tải tệp để lấy đầy đủ {rows.length} dòng.</p>}</div> : <pre className="max-h-[480px] overflow-auto bg-[#1f1c19] p-4 font-mono text-xs leading-5 text-stone-100">{output}</pre>}
      </section>
      <p className="text-xs leading-5 text-stone-500">CCCD, số điện thoại và thông tin khác là dữ liệu tổng hợp ngẫu nhiên để kiểm thử, không dùng xác minh danh tính hoặc liên hệ thực tế.</p>
    </div>
  );
}



