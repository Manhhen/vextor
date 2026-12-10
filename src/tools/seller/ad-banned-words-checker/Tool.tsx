"use client";

import { useMemo, useState } from "react";
import { Check, Copy, RotateCcw, ShieldAlert, ShieldCheck } from "lucide-react";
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
    nodes: [...state.nodes, <span key={`${item.start}-${index}`}>{text.slice(state.cursor, item.start)}<mark className={item.rule.risk === "red" ? "rounded bg-[#fdf0ef] px-0.5 text-[#a93730] ring-1 ring-[#ecc8c5]" : "rounded bg-[#fbf4e7] px-0.5 text-[#805517] ring-1 ring-[#e7d6b5]"} title={`${item.rule.group} · ${item.rule.risk === "red" ? "Rủi ro cao" : "Cần cân nhắc"}`}>{item.original}</mark></span>],
  }), { cursor: 0, nodes: [] });
  const highlighted = highlightParts.nodes;

  return <div className="space-y-6">
    <div className="flex flex-col gap-3 rounded-2xl border border-[#e6e1d6] bg-[#faf8f4] p-4 sm:flex-row sm:items-center sm:justify-between">
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-stone-700 sm:flex-row sm:items-center sm:gap-3">Nền tảng
        <select value={platform} onChange={(e) => { onStart(); setPlatform(e.target.value as Platform); }} className="rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 font-medium text-stone-900 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15">
          <option value="all">Tất cả nền tảng</option><option value="facebook">Facebook Ads</option><option value="tiktok">TikTok Ads / TikTok Shop</option>
        </select>
      </label>
      <button type="button" onClick={() => { onStart(); setText(SAMPLE); setShowSample(true); setNotice("Đã nạp dữ liệu mẫu với nhiều cụm từ rủi ro."); onComplete(); }} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dcd5c7] bg-white px-4 py-2.5 text-sm font-bold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Dữ liệu mẫu</button>
    </div>

    <div className="space-y-2"><div className="flex items-center justify-between gap-2"><label htmlFor="ad-copy" className="text-sm font-bold text-stone-800">Nội dung quảng cáo / kịch bản</label><span className="text-xs tabular-nums text-stone-500">{text.length.toLocaleString("vi-VN")} ký tự</span></div>
      <textarea id="ad-copy" value={text} onChange={(e) => { onStart(); setText(e.target.value); setShowSample(false); setNotice(""); }} placeholder="Dán caption, lời thoại video hoặc kịch bản bán hàng tại đây..." rows={7} className="w-full resize-y rounded-2xl border border-[#dcd5c7] bg-white p-4 text-sm leading-7 text-stone-950 outline-none transition-colors placeholder:text-stone-400 focus:border-[#9a462c] focus:ring-3 focus:ring-[#9a462c]/15" />
      {text && <button type="button" onClick={() => { onStart(); setText(""); setNotice(""); }} className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-800"><RotateCcw className="h-3.5 w-3.5"/>Xóa nội dung</button>}
    </div>

    {text.trim() && <>
      <section className="rounded-2xl border border-[#e6e1d6] bg-white p-4 sm:p-5" aria-live="polite">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">{score >= 80 ? <ShieldCheck className="h-9 w-9 text-[#2d6a4f]"/> : <ShieldAlert className="h-9 w-9 text-[#b47b2b]"/>}<div><div className="text-xs font-semibold uppercase tracking-wide text-stone-500">Điểm an toàn tham khảo</div><div className={`text-3xl font-black tabular-nums ${score >= 80 ? "text-[#2c5e46]" : score >= 50 ? "text-[#805517]" : "text-[#a93730]"}`}>{score}<span className="text-base font-semibold text-stone-400">/100</span></div></div></div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold tabular-nums"><span className="rounded-full border border-[#ecc8c5] bg-[#fdf0ef] px-3 py-1.5 text-[#a93730]">Đỏ: {found.filter((x) => x.rule.risk === "red").length}</span><span className="rounded-full border border-[#e7d6b5] bg-[#fbf4e7] px-3 py-1.5 text-[#805517]">Vàng: {found.filter((x) => x.rule.risk === "yellow").length}</span></div>
        </div>
        <p className="mt-3 text-xs leading-5 text-stone-500">Điểm chỉ dựa trên từ khóa nhận diện, không bảo đảm quảng cáo được duyệt. Cần xem xét cả ngữ cảnh và chính sách hiện hành.</p>
      </section>

        <section className="space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-bold text-stone-800">Bản xem trước có đánh dấu</h3><div className="flex gap-3 text-xs"><span className="text-[#a93730]">■ Đỏ · rủi ro cao</span><span className="text-[#805517]">■ Vàng · cân nhắc</span></div></div><div className="min-h-24 whitespace-pre-wrap break-words rounded-2xl border border-[#e6e1d6] bg-[#faf8f4] p-4 text-sm leading-7 text-stone-800">{highlighted}{text.slice(highlightParts.cursor)}</div></section>

      <section className="space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-bold text-stone-800">Cụm từ phát hiện <span className="tabular-nums text-stone-500">({found.length})</span></h3><p className="mt-1 text-xs text-stone-500">Gợi ý mang tính tham khảo; hãy kiểm tra để giữ thông tin chính xác.</p></div>{found.length > 0 && <button type="button" onClick={applyAll} className="rounded-xl bg-[#9a462c] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#7f3822]">Thay tất cả gợi ý</button>}</div>
        {found.length === 0 ? <div className="rounded-xl border border-[#c8ded1] bg-[#ebf3ee] p-4 text-sm text-[#2c5e46]">Chưa tìm thấy cụm từ trong từ điển ở nền tảng đã chọn. Nội dung vẫn cần được xem xét theo ngữ cảnh.</div> : <ul className="space-y-2">{found.map((item, i) => <li key={`${item.start}-${i}`} className="flex flex-col gap-2 rounded-xl border border-[#e6e1d6] bg-white p-3 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className={`rounded-md px-2 py-0.5 text-xs font-bold ${item.rule.risk === "red" ? "bg-[#fdf0ef] text-[#a93730]" : "bg-[#fbf4e7] text-[#805517]"}`}>{item.original}</span><span className="text-xs text-stone-500">{item.rule.group}</span></div><div className="mt-1 text-xs text-stone-600">Gợi ý: <span className="font-semibold text-[#2c5e46]">{item.rule.suggestion}</span></div></div><button type="button" onClick={() => replaceOne(item)} className="shrink-0 rounded-lg border border-[#c8ded1] bg-[#ebf3ee]/50 px-3 py-1.5 text-xs font-bold text-[#2c5e46] transition-colors hover:bg-[#ebf3ee]">Thay nhanh</button></li>)}</ul>}
      </section>

      <section className="rounded-2xl border border-[#e7cfc4] bg-[#f7ebe6]/60 p-4 sm:p-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="text-sm font-bold text-stone-950">Văn bản sau khi áp dụng gợi ý</h3><p className="mt-1 text-xs text-[#7b3f2b]">{found.length ? "Các cụm nhận diện được sẽ được thay bằng cách diễn đạt tham khảo." : "Không có cụm nào cần thay theo từ điển hiện tại."}</p></div><button type="button" onClick={() => void copyText(fixedText)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9a462c] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#7f3822]">{copied ? <Check className="h-4 w-4"/> : <Copy className="h-4 w-4"/>}{copied ? "Đã sao chép" : "Sao chép bản đã sửa"}</button></div><p className="mt-3 whitespace-pre-wrap break-words rounded-xl border border-[#e6e1d6] bg-white p-3 text-sm leading-6 text-stone-800">{fixedText}</p></section>
      {notice && <p role="status" className="text-xs font-medium text-stone-600">{notice}</p>}
      {showSample && <p className="text-xs text-stone-500">Dữ liệu mẫu gồm các ví dụ ở nhiều nhóm để bạn thử chức năng đánh dấu và thay thế.</p>}
    </>}
    <p className="text-xs leading-5 text-stone-500">Công cụ chạy trên trình duyệt và chỉ dò các cụm nằm trong từ điển. Đây không phải tư vấn pháp lý hay kết luận chính thức của Meta hoặc TikTok.</p>
  </div>;
}
