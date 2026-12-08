"use client";

import { useMemo, useState } from "react";
import { Check, Copy, RotateCcw, ShieldAlert, ShieldCheck, Sparkles } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type Platform = "all" | "facebook" | "tiktok";
type Risk = "red" | "yellow";
interface Rule { term: string; risk: Risk; group: string; suggestion: string; platforms: Platform[] }

const BOTH: Platform[] = ["all", "facebook", "tiktok"];
const RULES: Rule[] = [
  ...["100%", "cam kết khỏi", "khỏi hoàn toàn", "dứt điểm", "vĩnh viễn", "tuyệt đối", "số 1", "duy nhất", "hiệu quả tức thì", "đảm bảo khỏi", "không tác dụng phụ", "trị khỏi"].map((term) => ({ term, risk: "red" as const, group: "Cam kết tuyệt đối / phóng đại", suggestion: "hỗ trợ cải thiện theo nhu cầu", platforms: BOTH })),
  ...["trị mụn", "đặc trị", "chữa khỏi", "giảm cân cấp tốc", "tan mỡ", "tăng cân", "điều trị bệnh", "bệnh lý", "thuốc", "cam kết giảm cân", "trắng cấp tốc", "hết nám", "xóa sẹo", "chẩn đoán", "thay thế thuốc"].map((term) => ({ term, risk: "red" as const, group: "Y tế / Mỹ phẩm / Giảm cân", suggestion: "hỗ trợ chăm sóc da / vóc dáng", platforms: BOTH })),
  ...["vay nhanh", "lãi suất 0%", "làm giàu nhanh", "thu nhập thụ động", "kiếm tiền dễ dàng", "cam kết lợi nhuận", "lợi nhuận khủng", "bao đậu", "xóa nợ", "duyệt vay 100%", "đầu tư chắc thắng"].map((term) => ({ term, risk: "red" as const, group: "Tài chính / Vay / Kiếm tiền", suggestion: "tìm hiểu điều kiện và thông tin chi tiết", platforms: BOTH })),
  ...["chính hãng 100%", "hàng auth", "rep 1:1", "replica 1:1", "hàng fake", "inbox ngay", "comment ngay", "bình luận ngay", "link bio", "shopee", "zalo", "nhắn tin ngay", "chốt đơn ngay", "click vào link", "mua ngay kẻo hết", "khẩn cấp", "giảm giá sốc", "rẻ nhất thị trường", "hoàn tiền chắc chắn"].map((term) => ({ term, risk: "yellow" as const, group: "Tương tác / Chuyển hướng / Thương hiệu", suggestion: "xem thông tin sản phẩm tại kênh chính thức", platforms: BOTH })),
  ...["inbox ngay", "nhắn tin ngay", "comment ngay", "bình luận ngay"].map((term) => ({ term, risk: "yellow" as const, group: "Kêu gọi tương tác (Facebook)", suggestion: "tìm hiểu thêm về sản phẩm", platforms: ["facebook"] as Platform[] })),
  ...["link bio", "shopee", "zalo", "chốt đơn ngay"].map((term) => ({ term, risk: "yellow" as const, group: "Chuyển hướng / CTA (TikTok)", suggestion: "xem hướng dẫn mua hàng trong hồ sơ", platforms: ["tiktok"] as Platform[] })),
];

const SAMPLE = "Cam kết khỏi mụn dứt điểm, hiệu quả 100% và vĩnh viễn! Sản phẩm đặc trị giúp giảm cân cấp tốc, không tác dụng phụ. Vay nhanh lãi suất 0%, làm giàu nhanh với thu nhập thụ động. Hàng chính hãng 100%, inbox ngay hoặc comment ngay, link bio qua Shopee/Zalo chốt đơn ngay!";
const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default function AdBannedWordsChecker({ onStart, onComplete }: ToolProps) {
  const [platform, setPlatform] = useState<Platform>("all");
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");
  const [showSample, setShowSample] = useState(false);

  const found = useMemo(() => {
    if (!text.trim()) return [];
    const enabled = RULES.filter((rule) => platform === "all" || rule.platforms.includes("all") || rule.platforms.includes(platform));
    const results: Array<{ rule: Rule; start: number; end: number; original: string }> = [];
    for (const rule of enabled) {
      const regex = new RegExp(escapeRegExp(rule.term), "giu");
      for (const match of text.matchAll(regex)) {
        const start = match.index ?? 0;
        results.push({ rule, start, end: start + match[0].length, original: match[0] });
      }
    }
    return results.sort((a, b) => a.start - b.start || b.end - a.end).filter((item, index, rows) => !rows.slice(0, index).some((prev) => item.start < prev.end));
  }, [text, platform]);

  const score = Math.max(0, 100 - found.reduce((sum, item) => sum + (item.rule.risk === "red" ? 13 : 5), 0));
  const fixedText = useMemo(() => {
    let output = text;
    for (const item of [...found].sort((a, b) => b.start - a.start)) output = output.slice(0, item.start) + item.rule.suggestion + output.slice(item.end);
    return output;
  }, [text, found]);

  const replaceOne = (target: (typeof found)[number]) => {
    onStart();
    const next = text.slice(0, target.start) + target.rule.suggestion + text.slice(target.end);
    setText(next);
    setNotice(`Đã thay “${target.original}” bằng gợi ý.`);
    onComplete();
  };
  const copyText = async (value: string) => {
    onStart();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setNotice("Đã sao chép văn bản.");
      onComplete();
      window.setTimeout(() => setCopied(false), 1800);
    } catch { setNotice("Không thể sao chép. Hãy kiểm tra quyền clipboard của trình duyệt."); }
  };
  const applyAll = () => {
    onStart();
    setText(fixedText);
    setNotice("Đã thay các cụm đang được nhận diện bằng gợi ý.");
    onComplete();
  };

  const highlightParts = found.reduce<{ cursor: number; nodes: React.ReactNode[] }>((state, item, index) => ({
    cursor: item.end,
    nodes: [...state.nodes, <span key={`${item.start}-${index}`}>{text.slice(state.cursor, item.start)}<mark className={item.rule.risk === "red" ? "rounded bg-red-100 px-0.5 text-red-900 ring-1 ring-red-200" : "rounded bg-amber-100 px-0.5 text-amber-950 ring-1 ring-amber-200"} title={`${item.rule.group} · ${item.rule.risk === "red" ? "Rủi ro cao" : "Cần cân nhắc"}`}>{item.original}</mark></span>],
  }), { cursor: 0, nodes: [] });
  const highlighted = highlightParts.nodes;

  return <div className="space-y-6">
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700 sm:flex-row sm:items-center sm:gap-3">Nền tảng
        <select value={platform} onChange={(e) => { onStart(); setPlatform(e.target.value as Platform); }} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-medium focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100">
          <option value="all">Tất cả nền tảng</option><option value="facebook">Facebook Ads</option><option value="tiktok">TikTok Ads / TikTok Shop</option>
        </select>
      </label>
      <button type="button" onClick={() => { onStart(); setText(SAMPLE); setShowSample(true); setNotice("Đã nạp dữ liệu mẫu với nhiều cụm từ rủi ro."); onComplete(); }} className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-50"><Sparkles className="h-4 w-4"/>Dữ liệu mẫu</button>
    </div>

    <div className="space-y-2"><div className="flex items-center justify-between gap-2"><label htmlFor="ad-copy" className="text-sm font-bold text-slate-800">Nội dung quảng cáo / kịch bản</label><span className="text-xs text-slate-500">{text.length.toLocaleString("vi-VN")} ký tự</span></div>
      <textarea id="ad-copy" value={text} onChange={(e) => { onStart(); setText(e.target.value); setShowSample(false); setNotice(""); }} placeholder="Dán caption, lời thoại video hoặc kịch bản bán hàng tại đây..." rows={7} className="w-full resize-y rounded-2xl border border-slate-300 bg-white p-4 text-sm leading-7 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
      {text && <button type="button" onClick={() => { onStart(); setText(""); setNotice(""); }} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"><RotateCcw className="h-3.5 w-3.5"/>Xóa nội dung</button>}
    </div>

    {text.trim() && <>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5" aria-live="polite">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">{score >= 80 ? <ShieldCheck className="h-9 w-9 text-emerald-600"/> : <ShieldAlert className="h-9 w-9 text-amber-600"/>}<div><div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Điểm an toàn tham khảo</div><div className={`text-3xl font-black ${score >= 80 ? "text-emerald-700" : score >= 50 ? "text-amber-700" : "text-red-700"}`}>{score}<span className="text-base font-semibold text-slate-400">/100</span></div></div></div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold"><span className="rounded-full bg-red-50 px-3 py-1.5 text-red-800">Đỏ: {found.filter((x) => x.rule.risk === "red").length}</span><span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-900">Vàng: {found.filter((x) => x.rule.risk === "yellow").length}</span></div>
        </div>
        <p className="mt-3 text-xs leading-5 text-slate-500">Điểm chỉ dựa trên từ khóa nhận diện, không bảo đảm quảng cáo được duyệt. Cần xem xét cả ngữ cảnh và chính sách hiện hành.</p>
      </section>

        <section className="space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-bold text-slate-800">Bản xem trước có đánh dấu</h3><div className="flex gap-3 text-xs"><span className="text-red-700">■ Đỏ · rủi ro cao</span><span className="text-amber-700">■ Vàng · cân nhắc</span></div></div><div className="min-h-24 whitespace-pre-wrap break-words rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-800">{highlighted}{text.slice(highlightParts.cursor)}</div></section>

      <section className="space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-bold text-slate-800">Cụm từ phát hiện <span className="text-slate-500">({found.length})</span></h3><p className="mt-1 text-xs text-slate-500">Gợi ý mang tính tham khảo; hãy kiểm tra để giữ thông tin chính xác.</p></div>{found.length > 0 && <button type="button" onClick={applyAll} className="rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700">Thay tất cả gợi ý</button>}</div>
        {found.length === 0 ? <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">Chưa tìm thấy cụm từ trong từ điển ở nền tảng đã chọn. Nội dung vẫn cần được xem xét theo ngữ cảnh.</div> : <ul className="space-y-2">{found.map((item, i) => <li key={`${item.start}-${i}`} className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className={`rounded-md px-2 py-0.5 text-xs font-bold ${item.rule.risk === "red" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-900"}`}>{item.original}</span><span className="text-xs text-slate-500">{item.rule.group}</span></div><div className="mt-1 text-xs text-slate-600">Gợi ý: <span className="font-semibold text-emerald-800">{item.rule.suggestion}</span></div></div><button type="button" onClick={() => replaceOne(item)} className="shrink-0 rounded-lg border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-50">Thay nhanh</button></li>)}</ul>}
      </section>

      <section className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 sm:p-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="text-sm font-bold text-blue-950">Văn bản sau khi áp dụng gợi ý</h3><p className="mt-1 text-xs text-blue-800">{found.length ? "Các cụm nhận diện được sẽ được thay bằng cách diễn đạt tham khảo." : "Không có cụm nào cần thay theo từ điển hiện tại."}</p></div><button type="button" onClick={() => void copyText(fixedText)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700">{copied ? <Check className="h-4 w-4"/> : <Copy className="h-4 w-4"/>}{copied ? "Đã sao chép" : "Sao chép bản đã sửa"}</button></div><p className="mt-3 whitespace-pre-wrap break-words rounded-xl bg-white/80 p-3 text-sm leading-6 text-slate-800">{fixedText}</p></section>
      {notice && <p role="status" className="text-xs font-medium text-slate-600">{notice}</p>}
      {showSample && <p className="text-xs text-slate-500">Dữ liệu mẫu gồm các ví dụ ở nhiều nhóm để bạn thử chức năng đánh dấu và thay thế.</p>}
    </>}
    <p className="text-xs leading-5 text-slate-500">Công cụ chạy trên trình duyệt và chỉ dò các cụm nằm trong từ điển. Đây không phải tư vấn pháp lý hay kết luận chính thức của Meta hoặc TikTok.</p>
  </div>;
}
