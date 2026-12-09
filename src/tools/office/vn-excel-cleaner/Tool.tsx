"use client";

import { useMemo, useState } from "react";
import { Download, FileSpreadsheet } from "lucide-react";
import * as XLSX from "xlsx";
import type { ToolProps } from "@/lib/tool-types";

type Matrix = string[][];
type Charset = "auto" | "tcvn3" | "vni" | "none";

// TCVN3 stores Vietnamese letters in Latin-1/extended positions. The table
// covers the complete commonly used lowercase and uppercase character set.
const TCVN3: Record<string, string> = {
  "¸":"á", "µ":"à", "¶":"ả", "·":"ã", "¹":"ạ", "¨":"ă", "¾":"ắ", "»":"ằ", "¼":"ẳ", "½":"ẵ", "Æ":"ặ",
  "©":"â", "Ê":"ấ", "Ç":"ầ", "È":"ẩ", "É":"ẫ", "Ë":"ậ", "®":"đ", "Ð":"Đ",
  "×":"é", "Ì":"è", "Î":"ẻ", "Ï":"ẽ", "Ñ":"ẹ", "ª":"ê", "Õ":"ế", "Ò":"ề", "Ó":"ể", "Ô":"ễ", "Ö":"ệ",
  "Ý":"í", "Ø":"ì", "Þ":"ỉ", "ß":"ĩ", "Ü":"ị", "ó":"ó", "ò":"ò", "ỏ":"ỏ", "õ":"õ", "ọ":"ọ",
  "«":"ô", "è":"ố", "å":"ồ", "æ":"ổ", "ç":"ỗ", "¬":"ơ", "í":"ớ", "ë":"ở", "ì":"ỡ", "î":"ợ",
  "ù":"ù", "û":"ủ", "ü":"ũ", "þ":"ụ", "­":"ư", "ø":"ứ", "ö":"ử", "÷":"ữ",
  "ú":"ý", "ý":"ỹ",
};

// VNI-Windows is represented by character plus tone sequences in exported
// documents. Common VNI sequences are converted in longest-first order.
const VNI: Record<string, string> = {
  "aù":"à", "aø":"á", "aû":"ả", "aõ":"ã", "aï":"ạ", "aê":"ă", "aêù":"ằ", "aêø":"ắ", "aêû":"ẳ", "aêõ":"ẵ", "aêï":"ặ",
  "aâ":"â", "aá":"ầ", "aà":"ấ", "aå":"ẩ", "aã":"ẫ", "aä":"ậ", "ñ":"đ",
  "eù":"è", "eø":"é", "eû":"ẻ", "eõ":"ẽ", "eï":"ẹ", "eâ":"ê", "eá":"ề", "eà":"ế", "eå":"ể", "eã":"ễ", "eä":"ệ",
  "iù":"ì", "iø":"í", "iû":"ỉ", "iõ":"ĩ", "iï":"ị", "où":"ò", "oø":"ó", "oû":"ỏ", "oõ":"õ", "oï":"ọ",
  "oâ":"ô", "oá":"ồ", "oà":"ố", "oå":"ổ", "oã":"ỗ", "oä":"ộ", "ô":"ơ", "ôù":"ờ", "ôø":"ớ", "ôû":"ở", "ôõ":"ỡ", "ôï":"ợ",
  "uù":"ù", "uø":"ú", "uû":"ủ", "uõ":"ũ", "uï":"ụ", "ö":"ư", "öù":"ừ", "öø":"ứ", "öû":"ử", "öõ":"ữ", "öï":"ự",
  "yù":"ỳ", "yø":"ý", "yû":"ỷ", "yõ":"ỹ", "yï":"ỵ",
};

const SAMPLE = "Họ tên\tPhòng ban\tGhi chú\nNguyeãn Thò Minh Anh\t Keá toaùn  \t\n\nToân Nöõ Coâng Taèng\tNhân sự\t kiểm   tra  \nNGUYỄN VĂN AN\tKế toán\tDữ liệu mẫu";

function decode(value: string, charset: Charset): string {
  let mode = charset;
  if (mode === "auto") mode = /[¸µ¶·¹¨©®ÐÊÇÈÉËÌÎÏÑªÕÒÓÔÖÝÞßÜ«¬­]/.test(value) ? "tcvn3" : /[ùøûõïñö]/i.test(value) ? "vni" : "none";
  if (mode === "tcvn3") return [...value].map((c) => TCVN3[c] ?? TCVN3[c.toLowerCase()]?.toUpperCase() ?? c).join("");
  if (mode === "vni") {
    let result = value;
    for (const [from, to] of Object.entries(VNI).sort((a, b) => b[0].length - a[0].length)) {
      result = result.replaceAll(from, to).replaceAll(from.toUpperCase(), to.toUpperCase());
    }
    return result;
  }
  return value;
}

function parseTSV(text: string): Matrix {
  return text.replace(/^\uFEFF/, "").split(/\r?\n/).map((line) => line.split("\t"));
}

export default function VnExcelCleaner({ onStart, onComplete }: ToolProps) {
  const [source, setSource] = useState(SAMPLE);
  const [data, setData] = useState<Matrix>(() => parseTSV(SAMPLE));
  const [charset, setCharset] = useState<Charset>("auto");
  const [cleanSpaces, setCleanSpaces] = useState(true);
  const [dropBlank, setDropBlank] = useState(true);
  const [titleCase, setTitleCase] = useState(false);
  const [splitNames, setSplitNames] = useState(false);
  const [nameCol, setNameCol] = useState(0);
  const [notice, setNotice] = useState("");

  const processed = useMemo(() => {
    const rows = data.map((row) => row.map((cell) => {
      let text = decode(String(cell ?? ""), charset);
      if (cleanSpaces) text = text.replace(/\s+/g, " ").trim();
      if (titleCase && text) text = text.toLocaleLowerCase("vi-VN").replace(/(^|\s)\p{L}/gu, (s) => s.toLocaleUpperCase("vi-VN"));
      return text;
    }));
    const filtered = dropBlank ? rows.filter((row) => row.some((cell) => cell !== "")) : rows;
    if (splitNames && filtered.length > 1) {
      const col = Math.min(nameCol, Math.max(0, ...filtered.map((r) => r.length - 1)));
      const header = filtered[0];
      header.splice(col + 1, 0, "Tên đệm", "Tên");
      for (const row of filtered.slice(1)) {
        const parts = (row[col] ?? "").split(" ").filter(Boolean);
        const first = parts.shift() ?? "";
        const last = parts.pop() ?? "";
        row.splice(col + 1, 0, parts.join(" "), last);
        if (!first && !last) row.splice(col + 1, 2, "", "");
      }
      header[col] = `${header[col] || "Họ tên"} (Họ)`;
    }
    return filtered;
  }, [data, charset, cleanSpaces, dropBlank, titleCase, splitNames, nameCol]);

  const removed = Math.max(0, data.length - processed.length);
  const updateText = (value: string) => {
    onStart(); setSource(value); setData(parseTSV(value)); setNotice("");
  };
  const loadSample = () => { onStart(); setSource(SAMPLE); setData(parseTSV(SAMPLE)); setNotice("Đã nạp dữ liệu mẫu."); };
  const loadFile = async (file?: File) => {
    if (!file) return;
    onStart(); setNotice("");
    try {
      const bytes = await file.arrayBuffer();
      const workbook = XLSX.read(bytes, { type: "array", codepage: 65001 });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      setData(XLSX.utils.sheet_to_json<string[]>(sheet, { header: 1, defval: "", raw: false }) as Matrix);
      setSource(XLSX.utils.sheet_to_csv(sheet, { FS: "\t" }));
      setNotice(`Đã đọc ${file.name}.`);
    } catch { setNotice("Không đọc được tệp. Hãy thử lưu lại dưới dạng XLSX hoặc CSV."); }
  };
  const download = (kind: "xlsx" | "csv") => {
    onStart();
    const csvValue = (value: unknown) => {
      const text = String(value);
      const safe = /^[=+@]/.test(text) || (/^-/.test(text) && !/^-\d+(?:\.\d+)?$/.test(text)) ? `'${text}` : text;
      return `"${safe.replaceAll('"', '""')}"`;
    };
    const csv = "\uFEFF" + processed.map((row) => row.map(csvValue).join(",")).join("\r\n");
    let blob: Blob;
    let filename: string;
    if (kind === "csv") { blob = new Blob([csv], { type: "text/csv;charset=utf-8" }); filename = "du-lieu-da-chuan-hoa.csv"; }
    else {
      const sheet = XLSX.utils.aoa_to_sheet(processed);
      const book = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(book, sheet, "Du lieu sach");
      const bytes = XLSX.write(book, { type: "array", bookType: "xlsx" });
      blob = new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); filename = "du-lieu-da-chuan-hoa.xlsx";
    }
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url); onComplete();
  };
  const preview = (rows: Matrix) => rows.slice(0, 50);

  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6e1d6] bg-[#faf8f4] p-4">
      <div className="flex items-center gap-3"><FileSpreadsheet className="h-6 w-6 text-[#9a462c]"/><div><p className="font-semibold text-stone-950">Dọn bảng tính ngay trên trình duyệt</p><p className="text-sm text-stone-600">Hỗ trợ XLSX, XLS, CSV và dán bảng từ Excel.</p></div></div>
      <button onClick={loadSample} className="inline-flex items-center gap-2 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Dùng dữ liệu mẫu</button>
    </div>
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="space-y-2"><label className="text-sm font-semibold text-stone-800">Dán dữ liệu dạng bảng</label><textarea value={source} onChange={(e) => updateText(e.target.value)} rows={8} className="w-full rounded-xl border border-[#dcd5c7] bg-white p-3 font-mono text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15" placeholder="Sao chép vùng Excel rồi dán vào đây..."/><label className="inline-flex cursor-pointer items-center rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Chọn tệp Excel/CSV<input type="file" accept=".xlsx,.xls,.csv" className="sr-only" onChange={(e) => void loadFile(e.target.files?.[0])}/></label>{notice && <p className="text-sm text-stone-600">{notice}</p>}</section>
      <section className="space-y-3 rounded-xl border border-[#e6e1d6] bg-white p-4"><label className="block text-sm font-semibold text-stone-900">Tùy chọn làm sạch</label>
        <label className="flex items-center justify-between gap-3 text-sm text-stone-700"><span>Bảng mã nguồn</span><select value={charset} onChange={(e) => { onStart(); setCharset(e.target.value as Charset); }} className="rounded-lg border border-[#dcd5c7] bg-white px-2.5 py-1.5 text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15"><option value="auto">Tự nhận diện</option><option value="tcvn3">TCVN3 (.VnTime)</option><option value="vni">VNI-Windows</option><option value="none">Không chuyển mã</option></select></label>
        {[[cleanSpaces,setCleanSpaces,"Xóa khoảng trắng thừa"],[dropBlank,setDropBlank,"Xóa dòng trống"],[titleCase,setTitleCase,"Viết hoa đầu mỗi từ"]].map(([checked,set,label])=><label key={String(label)} className="flex items-center gap-2 text-sm text-stone-700"><input type="checkbox" checked={checked as boolean} onChange={(e)=>{onStart();(set as (x:boolean)=>void)(e.target.checked);}} className="rounded border-[#dcd5c7] accent-[#9a462c]"/>{label as string}</label>)}
        <label className="flex items-center gap-2 text-sm text-stone-700"><input type="checkbox" checked={splitNames} onChange={(e)=>{onStart();setSplitNames(e.target.checked);}} className="rounded border-[#dcd5c7] accent-[#9a462c]"/>Tách họ tên thành Họ, Tên đệm, Tên</label>
        {splitNames && <label className="flex items-center justify-between gap-2 text-sm text-stone-700">Cột họ tên<select value={nameCol} onChange={(e)=>setNameCol(Number(e.target.value))} className="max-w-56 rounded-lg border border-[#dcd5c7] bg-white px-2.5 py-1.5 text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15">{(data[0] ?? []).map((h,i)=><option key={i} value={i}>{h || `Cột ${i+1}`}</option>)}</select></label>}
      </section>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#c8ded1] bg-[#ebf3ee] px-4 py-3"><p className="text-sm text-[#2c5e46]">Kết quả: <b className="tabular-nums">{processed.length}</b> dòng · đã dọn <b className="tabular-nums">{removed}</b> dòng trống</p><div className="flex gap-2"><button onClick={()=>download("xlsx")} disabled={!processed.length} className="inline-flex items-center gap-2 rounded-lg bg-[#9a462c] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822] disabled:opacity-40"><Download className="h-4 w-4"/>Tải XLSX</button><button onClick={()=>download("csv")} disabled={!processed.length} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c] disabled:opacity-40">Tải CSV UTF-8</button></div></div>
    <div className="grid gap-4 xl:grid-cols-2">{[["Trước khi xử lý",data],["Sau khi xử lý",processed]].map(([title,rows])=><section key={title as string} className="min-w-0"><h3 className="mb-2 text-sm font-bold text-stone-800">{title as string} · tối đa 50 dòng</h3><div className="max-h-80 overflow-auto rounded-xl border border-[#e6e1d6] bg-white"><table className="min-w-full border-collapse text-left text-xs"><tbody>{preview(rows as Matrix).map((row,r)=><tr key={r} className="border-b border-[#f0ece3] last:border-b-0">{row.map((cell,c)=><td key={c} className="max-w-52 whitespace-pre-wrap px-3 py-2 text-stone-700">{cell}</td>)}</tr>)}</tbody></table></div></section>)}</div>
  </div>;
}
