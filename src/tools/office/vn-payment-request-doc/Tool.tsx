"use client";

import { Plus, Printer, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { ToolProps } from "@/lib/tool-types";

type Template = "payment" | "handover" | "lease";
type Row = { name: string; quantity: string; unit: string; condition: string; price: string };

const TODAY = new Date().toLocaleDateString("vi-VN");
const INITIAL_ROWS: Row[] = [
  { name: "Văn phòng phẩm", quantity: "2", unit: "bộ", condition: "", price: "150000" },
  { name: "Nước uống cuộc họp", quantity: "3", unit: "thùng", condition: "", price: "85000" },
];
const EMPTY_ROW: Row = { name: "", quantity: "1", unit: "", condition: "", price: "" };

const DIGITS = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];

function readThreeDigits(value: number, full: boolean): string {
  const hundred = Math.floor(value / 100);
  const ten = Math.floor((value % 100) / 10);
  const unit = value % 10;
  const words: string[] = [];
  if (hundred || full) words.push(`${DIGITS[hundred]} trăm`);
  if (ten > 1) {
    words.push(`${DIGITS[ten]} mươi`);
    if (unit === 1) words.push("mốt");
    else if (unit === 4) words.push("tư");
    else if (unit === 5) words.push("lăm");
    else if (unit) words.push(DIGITS[unit]);
  } else if (ten === 1) {
    words.push(`mười${unit === 5 ? " lăm" : unit ? ` ${DIGITS[unit]}` : ""}`);
  } else if (unit) {
    if (hundred || full) words.push("lẻ");
    words.push(DIGITS[unit]);
  }
  return words.join(" ");
}

function amountInWords(amount: number): string {
  const rounded = Math.max(0, Math.round(Number.isFinite(amount) ? amount : 0));
  if (!rounded) return "Không đồng";
  const scales = ["", " nghìn", " triệu", " tỷ", " nghìn tỷ", " triệu tỷ"];
  const groups: number[] = [];
  let rest = rounded;
  while (rest > 0 && groups.length < scales.length) {
    groups.push(rest % 1000);
    rest = Math.floor(rest / 1000);
  }
  const parts: string[] = [];
  for (let i = groups.length - 1; i >= 0; i -= 1) {
    if (!groups[i]) continue;
    parts.push(`${readThreeDigits(groups[i], i < groups.length - 1)}${scales[i]}`);
  }
  return `${parts.join(" ").replace(/\s+/g, " ").trim()} đồng`;
}

function money(value: number): string {
  return new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(value || 0);
}

function Field({ label, value, onChange, placeholder = "Nhập thông tin", type = "text" }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-stone-700">{label}</span>
      <input type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder}
        className="w-full rounded-lg border border-[#dcd5c7] bg-white px-3 py-2.5 text-sm text-stone-950 placeholder:text-stone-400 outline-none transition-colors focus:border-[#9a462c] focus:ring-3 focus:ring-[#9a462c]/15" />
    </label>
  );
}

export default function VnPaymentRequestDoc({ onStart, onComplete }: ToolProps) {
  const [template, setTemplate] = useState<Template>("payment");
  const [data, setData] = useState({
    city: "Hà Nội", date: TODAY, person: "Nguyễn Minh Anh", department: "Phòng Hành chính",
    reason: "Chi phí phục vụ cuộc họp tháng 12", receiver: "Trần Quốc Bảo", handoverDate: TODAY,
    address: "Số 12, phố Hoa Ban, phường Tân Mai, Hà Nội", partyA: "Nguyễn Minh Anh",
    partyB: "Trần Quốc Bảo", rent: "8000000", deposit: "8000000", term: "12 tháng, từ 01/01/2027 đến 31/12/2027",
  });
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS);
  const total = useMemo(() => rows.reduce((sum, row) => sum + (Number(row.quantity) || 0) * (Number(row.price) || 0), 0), [rows]);

  const update = (key: keyof typeof data, value: string) => {
    onStart();
    setData((current) => ({ ...current, [key]: value }));
  };
  const updateRow = (index: number, key: keyof Row, value: string) => {
    onStart();
    setRows((current) => current.map((row, i) => i === index ? { ...row, [key]: value } : row));
  };
  const loadSample = () => {
    onStart();
    setTemplate("payment");
    setRows(INITIAL_ROWS);
    setData({
      city: "Hà Nội", date: TODAY, person: "Nguyễn Minh Anh", department: "Phòng Hành chính",
      reason: "Chi phí phục vụ cuộc họp tháng 12", receiver: "Trần Quốc Bảo", handoverDate: TODAY,
      address: "Số 12, phố Hoa Ban, phường Tân Mai, Hà Nội", partyA: "Nguyễn Minh Anh",
      partyB: "Trần Quốc Bảo", rent: "8000000", deposit: "8000000", term: "12 tháng, từ 01/01/2027 đến 31/12/2027",
    });
    onComplete();
  };
  const printDocument = () => {
    onStart();
    window.print();
    onComplete();
  };

  const heading = template === "payment" ? "GIẤY ĐỀ NGHỊ THANH TOÁN" : template === "handover" ? "BIÊN BẢN BÀN GIAO" : "HỢP ĐỒNG THUÊ PHÒNG / NHÀ Ở";

  return (
    <div className="space-y-6">
      <style>{`
        @page { size: A4; margin: 18mm 20mm; }
        @media print {
          body * { visibility: hidden !important; }
          #payment-doc-print, #payment-doc-print * { visibility: visible !important; }
          #payment-doc-print { position: absolute !important; left: 0 !important; top: 0 !important; width: 170mm !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; border: 0 !important; box-shadow: none !important; }
          #payment-doc-print table { width: 100% !important; border-collapse: collapse !important; }
          #payment-doc-print th, #payment-doc-print td { border: 1px solid #222 !important; padding: 5px !important; }
          #payment-doc-print { font-family: "Times New Roman", serif !important; font-size: 12pt !important; color: #000 !important; }
          #payment-doc-print .print-title { font-size: 16pt !important; }
          #payment-doc-print .no-print { display: none !important; }
        }
      `}</style>

      <section className="rounded-2xl border border-[#e6e1d6] bg-white p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-stone-950">Soạn biểu mẫu hành chính</h2>
            <p className="mt-1 text-sm text-stone-500">Chọn mẫu, nhập thông tin rồi xem bản A4 trước khi in.</p>
          </div>
          <button onClick={loadSample} className="rounded-lg border border-[#e7cfc4] bg-[#f7ebe6]/60 px-3 py-2 text-sm font-semibold text-[#7b3f2b] transition-colors hover:bg-[#f7ebe6]">Điền dữ liệu mẫu</button>
        </div>
        <div className="mb-5 grid gap-2 sm:grid-cols-3" role="tablist" aria-label="Chọn loại biểu mẫu">
          {([["payment", "Đề nghị thanh toán"], ["handover", "Biên bản bàn giao"], ["lease", "Hợp đồng thuê nhà"]] as [Template, string][]).map(([value, label]) => (
            <button key={value} role="tab" aria-selected={template === value} onClick={() => { onStart(); setTemplate(value); }}
              className={`rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${template === value ? "border-[#9a462c] bg-[#9a462c] text-white" : "border-[#dcd5c7] bg-[#faf8f4] text-stone-700 hover:border-[#cfa899] hover:text-[#9a462c]"}`}>{label}</button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Địa điểm lập văn bản" value={data.city} onChange={(v) => update("city", v)} />
          <Field label="Ngày lập" value={data.date} onChange={(v) => update("date", v)} />
          {template === "payment" && <>
            <Field label="Người đề nghị" value={data.person} onChange={(v) => update("person", v)} />
            <Field label="Bộ phận" value={data.department} onChange={(v) => update("department", v)} />
            <div className="sm:col-span-2"><Field label="Lý do chi" value={data.reason} onChange={(v) => update("reason", v)} /></div>
          </>}
          {template === "handover" && <>
            <Field label="Bên giao" value={data.person} onChange={(v) => update("person", v)} />
            <Field label="Bên nhận" value={data.receiver} onChange={(v) => update("receiver", v)} />
            <Field label="Thời gian bàn giao" value={data.handoverDate} onChange={(v) => update("handoverDate", v)} />
            <p className="self-end pb-2 text-xs text-stone-500">Ghi rõ tình trạng thực tế của từng tài sản hoặc hồ sơ.</p>
          </>}
          {template === "lease" && <>
            <Field label="Bên A (bên cho thuê)" value={data.partyA} onChange={(v) => update("partyA", v)} />
            <Field label="Bên B (bên thuê)" value={data.partyB} onChange={(v) => update("partyB", v)} />
            <div className="sm:col-span-2"><Field label="Địa chỉ phòng / nhà ở" value={data.address} onChange={(v) => update("address", v)} /></div>
            <Field label="Giá thuê mỗi tháng (đồng)" value={data.rent} onChange={(v) => update("rent", v)} type="number" />
            <Field label="Tiền đặt cọc (đồng)" value={data.deposit} onChange={(v) => update("deposit", v)} type="number" />
            <div className="sm:col-span-2"><Field label="Thời hạn thuê" value={data.term} onChange={(v) => update("term", v)} /></div>
          </>}
        </div>

        {template !== "lease" && <div className="mt-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div><h3 className="font-bold text-stone-950">Danh sách {template === "payment" ? "khoản chi" : "hạng mục bàn giao"}</h3><p className="text-xs text-stone-500">{template === "payment" ? "Thành tiền tự tính theo số lượng × đơn giá." : "Điền số lượng và tình trạng lúc bàn giao."}</p></div>
            <button onClick={() => { onStart(); setRows((current) => [...current, { ...EMPTY_ROW }]); }} className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"><Plus className="h-4 w-4" />Thêm dòng</button>
          </div>
          <div className="space-y-3">
            {rows.map((row, index) => <div key={index} className="grid grid-cols-1 gap-2 rounded-xl border border-[#e6e1d6] bg-[#faf8f4] p-3 sm:grid-cols-12">
              <input aria-label="Tên hạng mục" placeholder="Tên hạng mục" value={row.name} onChange={(e) => updateRow(index, "name", e.target.value)} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15 sm:col-span-4" />
              <input aria-label="Số lượng" type="number" min="0" placeholder="Số lượng" value={row.quantity} onChange={(e) => updateRow(index, "quantity", e.target.value)} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm tabular-nums text-stone-900 placeholder:text-stone-400 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15 sm:col-span-2" />
              <input aria-label="Đơn vị" placeholder="Đơn vị" value={row.unit} onChange={(e) => updateRow(index, "unit", e.target.value)} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15 sm:col-span-2" />
              {template === "payment" ? <input aria-label="Đơn giá" type="number" min="0" placeholder="Đơn giá (đồng)" value={row.price} onChange={(e) => updateRow(index, "price", e.target.value)} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm tabular-nums text-stone-900 placeholder:text-stone-400 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15 sm:col-span-3" /> : <input aria-label="Tình trạng" placeholder="Tình trạng" value={row.condition} onChange={(e) => updateRow(index, "condition", e.target.value)} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15 sm:col-span-3" />}
              <button aria-label="Xóa dòng" onClick={() => { onStart(); setRows((current) => current.filter((_, i) => i !== index)); }} className="justify-self-end rounded-lg p-2 text-stone-500 transition-colors hover:bg-[#fdf0ef] hover:text-[#a93730]"><Trash2 className="h-4 w-4" /></button>
            </div>)}
          </div>
        </div>}
      </section>

      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="text-lg font-bold text-stone-950">Xem trước khổ giấy A4</h2><p className="text-sm text-stone-500">Bản in chỉ gồm nội dung văn bản, được căn lề phù hợp khổ A4.</p></div>
          <button onClick={printDocument} className="inline-flex items-center gap-2 rounded-lg bg-[#9a462c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]"><Printer className="h-4 w-4" />In / Lưu thành PDF</button>
        </div>
        <article id="payment-doc-print" aria-label="Bản xem trước A4" className="mx-auto min-h-[297mm] w-full max-w-[210mm] overflow-x-auto border border-[#dcd5c7] bg-white px-3 py-6 text-[13px] leading-relaxed text-black sm:px-14 sm:py-12 print:overflow-visible">
          <header className="grid grid-cols-2 gap-5 text-center text-[11px] font-bold leading-snug">
            <div><p>{template === "lease" ? "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM" : "TÊN CƠ QUAN / ĐƠN VỊ"}</p><hr className="mx-auto mt-1 max-w-28" /></div>
            <div><p>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p><p className="mt-1">Độc lập - Tự do - Hạnh phúc</p><hr className="mx-auto mt-1 max-w-28" /></div>
          </header>
          <p className="mt-7 text-right italic">{data.city}, ngày {data.date}</p>
          <h2 className="print-title my-5 text-center text-xl font-bold">{heading}</h2>
          {template === "payment" && <>
            <p>Kính gửi: ................................................................................................</p>
            <p className="mt-2">Tôi tên là: <strong>{data.person || "................................"}</strong> &nbsp;&nbsp; Bộ phận: <strong>{data.department || "................................"}</strong></p>
            <p className="mt-2">Đề nghị thanh toán các khoản chi với lý do: {data.reason || "................................"}</p>
            <table className="mt-4 w-full border-collapse text-left text-xs">
              <thead><tr>{["STT", "Nội dung", "Số lượng", "Đơn vị", "Đơn giá", "Thành tiền"].map((x) => <th key={x} className="border border-black p-1.5 text-center">{x}</th>)}</tr></thead>
              <tbody>{rows.map((row, index) => <tr key={index}><td className="border border-black p-1.5 text-center tabular-nums">{index + 1}</td><td className="border border-black p-1.5">{row.name || " "}</td><td className="border border-black p-1.5 text-center tabular-nums">{row.quantity}</td><td className="border border-black p-1.5 text-center">{row.unit}</td><td className="border border-black p-1.5 text-right tabular-nums">{money(Number(row.price) || 0)}</td><td className="border border-black p-1.5 text-right tabular-nums">{money((Number(row.quantity) || 0) * (Number(row.price) || 0))}</td></tr>)}
                <tr><td colSpan={5} className="border border-black p-1.5 text-right font-bold">Tổng cộng</td><td className="border border-black p-1.5 text-right font-bold tabular-nums">{money(total)} đồng</td></tr></tbody>
            </table>
            <p className="mt-3"><strong>Số tiền bằng chữ:</strong> {amountInWords(total)}.</p>
          </>}
          {template === "handover" && <>
            <p>Hôm nay, ngày {data.handoverDate}, chúng tôi gồm:</p>
            <p className="mt-2">Bên giao: <strong>{data.person || "................................"}</strong></p><p>Bên nhận: <strong>{data.receiver || "................................"}</strong></p>
            <p className="mt-3">Hai bên cùng xác nhận việc bàn giao các hạng mục sau:</p>
            <table className="mt-3 w-full border-collapse text-left text-xs"><thead><tr>{["STT", "Tên tài sản / hồ sơ", "Số lượng", "Đơn vị", "Tình trạng"].map((x) => <th key={x} className="border border-black p-1.5 text-center">{x}</th>)}</tr></thead>
              <tbody>{rows.map((row, index) => <tr key={index}><td className="border border-black p-1.5 text-center">{index + 1}</td><td className="border border-black p-1.5">{row.name || " "}</td><td className="border border-black p-1.5 text-center">{row.quantity}</td><td className="border border-black p-1.5 text-center">{row.unit}</td><td className="border border-black p-1.5">{row.condition || " "}</td></tr>)}</tbody>
            </table><p className="mt-3">Hai bên đã kiểm tra, thống nhất nội dung trên và cùng ký xác nhận. Biên bản được lập thành hai bản có giá trị như nhau, mỗi bên giữ một bản.</p>
          </>}
          {template === "lease" && <>
            <p>Hôm nay, ngày {data.date}, tại {data.city}, chúng tôi gồm:</p>
            <p className="mt-3"><strong>BÊN A (BÊN CHO THUÊ):</strong> {data.partyA || "................................"}</p><p><strong>BÊN B (BÊN THUÊ):</strong> {data.partyB || "................................"}</p>
            <p className="mt-3">Hai bên thỏa thuận việc thuê phòng / nhà ở với các nội dung cơ bản sau:</p>
            <ol className="mt-2 list-decimal space-y-2 pl-6">
              <li><strong>Địa chỉ thuê:</strong> {data.address || "................................"}</li>
              <li><strong>Giá thuê:</strong> {money(Number(data.rent) || 0)} đồng/tháng. Phương thức và thời điểm thanh toán do hai bên thống nhất.</li>
              <li><strong>Tiền đặt cọc:</strong> {money(Number(data.deposit) || 0)} đồng; việc hoàn trả hoặc khấu trừ thực hiện theo thỏa thuận và tình trạng bàn giao.</li>
              <li><strong>Thời hạn thuê:</strong> {data.term || "................................"}</li>
              <li>Bên A bàn giao nhà ở và các tiện ích kèm theo; bên B sử dụng đúng mục đích, giữ gìn tài sản và thanh toán đúng thỏa thuận.</li>
              <li>Mọi sửa đổi hoặc vấn đề phát sinh được hai bên trao đổi và ghi nhận bằng văn bản. Hợp đồng lập thành hai bản, mỗi bên giữ một bản.</li>
            </ol>
            <p className="mt-3">Hai bên đã đọc, hiểu và tự nguyện ký xác nhận các nội dung đã thỏa thuận.</p>
          </>}
          <div className="mt-10 grid grid-cols-2 gap-8 text-center">
            <div><p className="font-bold">{template === "payment" ? "Người đề nghị" : template === "handover" ? "BÊN GIAO" : "BÊN A"}</p><p className="text-[11px] italic">(Ký, ghi rõ họ tên)</p><div className="h-20" /><p className="font-semibold">{template === "payment" ? data.person : template === "handover" ? data.person : data.partyA}</p></div>
            <div><p className="font-bold">{template === "payment" ? "Kế toán / Người duyệt" : template === "handover" ? "BÊN NHẬN" : "BÊN B"}</p><p className="text-[11px] italic">(Ký, ghi rõ họ tên)</p><div className="h-20" /><p className="font-semibold">{template === "handover" ? data.receiver : template === "lease" ? data.partyB : ""}</p></div>
          </div>
        </article>
      </section>
    </div>
  );
}
