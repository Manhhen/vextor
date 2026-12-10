"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Link2, Plus, Trash2, Users } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type Person = { id: string; name: string };
type Expense = { id: string; title: string; amount: number; paidBy: string; participants: string[] };
type BillData = { people: Person[]; expenses: Expense[] };

const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const sample: BillData = {
  people: ["An", "Bình", "Chi", "Dũng"].map((name, i) => ({ id: `p${i + 1}`, name })),
  expenses: [
    { id: "e1", title: "Ăn tối", amount: 1200000, paidBy: "p1", participants: ["p1", "p2", "p3", "p4"] },
    { id: "e2", title: "Bia và đồ nhắm", amount: 600000, paidBy: "p2", participants: ["p1", "p2", "p4"] },
    { id: "e3", title: "Thuê phòng", amount: 1600000, paidBy: "p3", participants: ["p1", "p2", "p3", "p4"] },
    { id: "e4", title: "Taxi", amount: 400000, paidBy: "p4", participants: ["p1", "p2", "p3", "p4"] },
  ],
};

const money = (value: number) => `${new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(Math.round(value))} ₫`;
const encodeData = (value: BillData) => btoa(unescape(encodeURIComponent(JSON.stringify(value))));
const decodeData = (value: string): BillData => JSON.parse(decodeURIComponent(escape(atob(value)))) as BillData;

function settle(data: BillData) {
  const paid = new Map(data.people.map((p) => [p.id, 0]));
  const owed = new Map(data.people.map((p) => [p.id, 0]));
  let total = 0;
  for (const expense of data.expenses) {
    const amount = Math.max(0, Number(expense.amount) || 0);
    const participants = data.people.filter((p) => expense.participants.includes(p.id));
    total += amount;
    if (paid.has(expense.paidBy)) paid.set(expense.paidBy, (paid.get(expense.paidBy) ?? 0) + amount);
    if (participants.length) {
      const cents = Math.round(amount);
      const share = Math.floor(cents / participants.length);
      const remainder = cents - share * participants.length;
      participants.forEach((p, index) => owed.set(p.id, (owed.get(p.id) ?? 0) + share + (index < remainder ? 1 : 0)));
    }
  }
  const balances = data.people.map((p) => ({
    ...p,
    paid: paid.get(p.id) ?? 0,
    cost: owed.get(p.id) ?? 0,
    balance: (paid.get(p.id) ?? 0) - (owed.get(p.id) ?? 0),
  }));
  const debtors = balances.filter((p) => p.balance < 0).map((p) => ({ ...p, left: -p.balance })).sort((a, b) => b.left - a.left);
  const creditors = balances.filter((p) => p.balance > 0).map((p) => ({ ...p, left: p.balance })).sort((a, b) => b.left - a.left);
  const transfers: { from: string; to: string; amount: number }[] = [];
  let d = 0;
  let c = 0;
  while (d < debtors.length && c < creditors.length) {
    const amount = Math.min(debtors[d].left, creditors[c].left);
    if (amount > 0) transfers.push({ from: debtors[d].name, to: creditors[c].name, amount });
    debtors[d].left -= amount;
    creditors[c].left -= amount;
    if (debtors[d].left < 0.5) d++;
    if (creditors[c].left < 0.5) c++;
  }
  return { total, balances, transfers };
}

export default function ComplexSplitBillTool({ onStart, onComplete }: ToolProps) {
  const [data, setData] = useState<BillData>(sample);
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const result = useMemo(() => settle(data), [data]);

  useEffect(() => {
    const hash = window.location.hash;
    const encoded = hash.startsWith("#data=") ? hash.slice(6) : "";
    if (!encoded) return;
    let timeout: number | undefined;
    try {
      const parsed = decodeData(encoded);
      if (Array.isArray(parsed.people) && Array.isArray(parsed.expenses)) {
        timeout = window.setTimeout(() => setData(parsed), 0);
      }
    } catch {
      // Keep the sample if a shared link is incomplete or malformed.
    }
    return () => {
      if (timeout !== undefined) window.clearTimeout(timeout);
    };
  }, []);

  const update = (next: BillData) => {
    onStart();
    setData(next);
    onComplete();
  };
  const loadSample = () => update(sample);
  const addPerson = () => update({ ...data, people: [...data.people, { id: newId(), name: `Bạn ${data.people.length + 1}` }] });
  const removePerson = (id: string) => update({
    people: data.people.filter((p) => p.id !== id),
    expenses: data.expenses.map((e) => ({ ...e, participants: e.participants.filter((pid) => pid !== id), paidBy: e.paidBy === id ? (data.people.find((p) => p.id !== id)?.id ?? "") : e.paidBy })),
  });
  const addExpense = () => {
    if (!data.people.length) return;
    update({ ...data, expenses: [...data.expenses, { id: newId(), title: "Khoản chi mới", amount: 0, paidBy: data.people[0].id, participants: data.people.map((p) => p.id) }] });
  };
  const updateExpense = (id: string, patch: Partial<Expense>) => update({ ...data, expenses: data.expenses.map((e) => e.id === id ? { ...e, ...patch } : e) });
  const summary = [
    `Chia tiền nhóm · Tổng chi: ${money(result.total)}`,
    ...result.balances.map((p) => `${p.name}: chi phí thực ${money(p.cost)}, đã ứng ${money(p.paid)}`),
    "",
    "Chuyển khoản:",
    ...(result.transfers.length ? result.transfers.map((t) => `${t.from} → ${t.to}: ${money(t.amount)}`) : ["Không cần chuyển khoản, mọi người đã cân bằng."]),
  ].join("\n");
  const copy = async (kind: "text" | "link") => {
    onStart();
    try {
      const content = kind === "text" ? summary : `${window.location.href.split("#")[0]}#data=${encodeData(data)}`;
      await navigator.clipboard.writeText(content);
      if (kind === "text") setCopied(true); else setLinkCopied(true);
      onComplete();
      window.setTimeout(() => kind === "text" ? setCopied(false) : setLinkCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable outside a secure browser context.
    }
  };

  const inputClass = "min-w-0 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm text-stone-950 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15";
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6e1d6] bg-[#f7f4ee] p-4">
        <div><p className="font-bold text-stone-950">Chia công bằng theo từng khoản</p><p className="text-sm text-stone-600">Chọn đúng người tham gia, kể cả khoản bia hay taxi riêng.</p></div>
        <button type="button" onClick={loadSample} className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Dữ liệu mẫu chuyến đi chơi</button>
      </div>

      <section className="space-y-3">
        <div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-lg font-bold text-stone-950"><Users className="h-5 w-5 text-[#9a462c]" /> Thành viên</h2><button type="button" onClick={addPerson} className="inline-flex items-center gap-1 rounded-lg bg-[#9a462c] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]"><Plus className="h-4 w-4" /> Thêm người</button></div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{data.people.map((person) => <div key={person.id} className="flex items-center gap-2 rounded-xl border border-[#e6e1d6] bg-white p-2"><input aria-label="Tên thành viên" value={person.name} onChange={(e) => update({ ...data, people: data.people.map((p) => p.id === person.id ? { ...p, name: e.target.value } : p) })} className={`${inputClass} flex-1`} /><button type="button" onClick={() => removePerson(person.id)} aria-label={`Xóa ${person.name}`} className="rounded-lg p-2 text-stone-400 transition-colors hover:bg-[#fdf0ef] hover:text-[#a93730]"><Trash2 className="h-4 w-4" /></button></div>)}</div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between"><h2 className="text-lg font-bold text-stone-950">Các khoản chi</h2><button type="button" onClick={addExpense} disabled={!data.people.length} className="inline-flex items-center gap-1 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c] disabled:opacity-50"><Plus className="h-4 w-4" /> Thêm khoản</button></div>
        {data.expenses.map((expense, index) => <article key={expense.id} className="space-y-3 rounded-2xl border border-[#e6e1d6] bg-white p-4">
          <div className="grid gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]">
            <label className="space-y-1 text-xs font-semibold text-stone-600">Khoản chi<input value={expense.title} onChange={(e) => updateExpense(expense.id, { title: e.target.value })} className={`${inputClass} w-full`} placeholder="Ví dụ: Ăn tối" /></label>
            <label className="space-y-1 text-xs font-semibold text-stone-600">Số tiền (₫)<input type="number" min="0" value={expense.amount} onChange={(e) => updateExpense(expense.id, { amount: Number(e.target.value) })} className={`${inputClass} w-full tabular-nums`} /></label>
            <label className="space-y-1 text-xs font-semibold text-stone-600">Ai đã trả trước?<select value={expense.paidBy} onChange={(e) => updateExpense(expense.id, { paidBy: e.target.value })} className={`${inputClass} w-full`}>{data.people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
            <button type="button" onClick={() => update({ ...data, expenses: data.expenses.filter((e) => e.id !== expense.id) })} aria-label={`Xóa khoản ${index + 1}`} className="mt-5 rounded-lg p-2 text-stone-400 transition-colors hover:bg-[#fdf0ef] hover:text-[#a93730]"><Trash2 className="h-4 w-4" /></button>
          </div>
          <fieldset><legend className="mb-2 text-xs font-semibold text-stone-600">Ai tham gia khoản này?</legend><div className="flex flex-wrap gap-2">{data.people.map((p) => <label key={p.id} className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors ${expense.participants.includes(p.id) ? "border-[#cfa899] bg-[#f7ebe6]/70 text-[#7b3f2b]" : "border-[#e6e1d6] bg-[#faf8f4] text-stone-600"}`}><input type="checkbox" checked={expense.participants.includes(p.id)} onChange={(e) => updateExpense(expense.id, { participants: e.target.checked ? [...expense.participants, p.id] : expense.participants.filter((id) => id !== p.id) })} className="accent-[#9a462c]" />{p.name}</label>)}</div></fieldset>
        </article>)}
      </section>

      <section className="space-y-4 rounded-2xl border border-[#e6dccb] bg-[#f7f3ea] p-4 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-semibold text-[#7b3f2b]">Tổng chi tiêu cả nhóm</p><p className="text-3xl font-extrabold tracking-tight text-stone-950 tabular-nums">{money(result.total)}</p></div><div className="flex flex-wrap gap-2"><button type="button" onClick={() => void copy("text")} className="inline-flex items-center gap-2 rounded-xl bg-[#9a462c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? "Đã sao chép" : "Sao chép kết quả gửi Zalo/Messenger"}</button><button type="button" onClick={() => void copy("link")} className="inline-flex items-center gap-2 rounded-xl border border-[#dcd5c7] bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">{linkCopied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}{linkCopied ? "Đã sao chép link" : "Tạo Link chia sẻ"}</button></div></div>
        <div className="overflow-x-auto rounded-xl border border-[#e6e1d6] bg-white"><table className="w-full min-w-[500px] text-left text-sm"><thead className="bg-[#faf8f4] text-xs uppercase text-stone-600"><tr><th className="px-4 py-3">Thành viên</th><th className="px-4 py-3">Đã ứng</th><th className="px-4 py-3">Chi phí thực</th><th className="px-4 py-3">Còn lại</th></tr></thead><tbody className="divide-y divide-[#efebe2]">{result.balances.map((p) => <tr key={p.id}><td className="px-4 py-3 font-semibold text-stone-950">{p.name || "Chưa đặt tên"}</td><td className="px-4 py-3 tabular-nums text-stone-700">{money(p.paid)}</td><td className="px-4 py-3 tabular-nums text-stone-700">{money(p.cost)}</td><td className={`px-4 py-3 font-semibold tabular-nums ${p.balance > 0 ? "text-[#2c5e46]" : p.balance < 0 ? "text-[#a93730]" : "text-stone-500"}`}>{p.balance > 0 ? `Nhận ${money(p.balance)}` : p.balance < 0 ? `Trả ${money(-p.balance)}` : "Đã cân bằng"}</td></tr>)}</tbody></table></div>
        <div><h3 className="mb-2 font-bold text-stone-950">Gợi ý chuyển khoản gọn</h3>{result.transfers.length ? <ul className="space-y-2">{result.transfers.map((t, i) => <li key={`${i}-${t.from}-${t.to}`} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e6e1d6] bg-white px-4 py-3 text-sm"><span><strong>{t.from}</strong><span className="mx-2 text-[#9a462c]">→</span><strong>{t.to}</strong></span><span className="font-bold text-stone-950 tabular-nums">{money(t.amount)}</span></li>)}</ul> : <p className="rounded-xl border border-[#e6e1d6] bg-white p-4 text-sm text-stone-600">Chưa có công nợ cần thanh toán.</p>}</div>
        <p className="text-xs text-stone-500">Mỗi khoản chia đều cho người được chọn tham gia. Link chia sẻ mã hóa bảng chi vào URL để mở lại trên trình duyệt.</p>
      </section>
    </div>
  );
}
