"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Gift, History, RotateCw, Users, Volume2, VolumeX } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type Entry = { label: string; weight: number };
const COLORS = ["#9a462c", "#c87d32", "#2c5e46", "#5e4b56", "#3d6073", "#b84a39", "#7b8c52", "#8f5c38", "#6d4c41", "#b06c49"];
const SAMPLE_WHEEL = "An | 1\nBình | 1\nChi | 1\nDũng | 1\nHà | 1\nQuà bí mật | 1";
const SAMPLE_PEOPLE = "An\nBình\nChi\nDũng\nHà\nLinh\nMinh\nPhương\nQuân\nTrang";

function parseEntries(input: string): Entry[] {
  return input.split(/\r?\n/).map((line) => {
    const [rawLabel, rawWeight] = line.split("|");
    const weight = Number(rawWeight?.trim());
    return { label: rawLabel.trim(), weight: Number.isFinite(weight) && weight > 0 ? weight : 1 };
  }).filter((entry) => entry.label);
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const values = new Uint32Array(1);
    crypto.getRandomValues(values);
    const j = Math.floor((values[0] / 4294967296) * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function LuckyWheelTeamPicker({ onStart, onComplete }: ToolProps) {
  const [tab, setTab] = useState<"wheel" | "teams">("wheel");
  const [wheelInput, setWheelInput] = useState(SAMPLE_WHEEL);
  const [peopleInput, setPeopleInput] = useState(SAMPLE_PEOPLE);
  const [teamCount, setTeamCount] = useState(3);
  const [teams, setTeams] = useState<string[][]>([]);
  const [winner, setWinner] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [removeWinner, setRemoveWinner] = useState(false);
  const [sound, setSound] = useState(true);
  const [spinning, setSpinning] = useState(false);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0);
  const entries = useMemo(() => parseEntries(wheelInput), [wheelInput]);

  const drawWheel = useCallback(() => {
    const canvas = canvasRef.current;
    const holder = wheelRef.current;
    if (!canvas || !holder) return;
    const size = Math.max(240, Math.min(holder.clientWidth, 420));
    const ratio = window.devicePixelRatio || 1;
    canvas.width = size * ratio;
    canvas.height = size * ratio;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    const center = size / 2;
    const radius = center - 8;
    ctx.clearRect(0, 0, size, size);
    if (!entries.length) {
      ctx.beginPath(); ctx.arc(center, center, radius, 0, Math.PI * 2); ctx.fillStyle = "#f2efe7"; ctx.fill();
      return;
    }
    const total = entries.reduce((sum, entry) => sum + entry.weight, 0);
    let angle = -Math.PI / 2;
    entries.forEach((entry, index) => {
      const sweep = (entry.weight / total) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(center, center); ctx.arc(center, center, radius, angle, angle + sweep); ctx.closePath();
      ctx.fillStyle = COLORS[index % COLORS.length]; ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); ctx.translate(center, center); ctx.rotate(angle + sweep / 2);
      ctx.textAlign = "right"; ctx.textBaseline = "middle"; ctx.fillStyle = "white";
      ctx.shadowColor = "rgba(28,25,23,.28)"; ctx.shadowBlur = 3;
      ctx.font = `700 ${Math.max(11, Math.min(16, 180 / entries.length))}px ui-sans-serif, system-ui`;
      const label = entry.label.length > 22 ? `${entry.label.slice(0, 20)}…` : entry.label;
      ctx.fillText(label, radius - 18, 0, radius * 0.58); ctx.restore();
      angle += sweep;
    });
    ctx.beginPath(); ctx.arc(center, center, 18, 0, Math.PI * 2); ctx.fillStyle = "white"; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = "#f2efe7"; ctx.stroke();
  }, [entries]);

  useEffect(() => {
    drawWheel();
    const observer = new ResizeObserver(drawWheel);
    if (wheelRef.current) observer.observe(wheelRef.current);
    return () => observer.disconnect();
  }, [drawWheel]);

  const playTone = (frequency: number, duration: number, type: OscillatorType = "sine") => {
    if (!sound || typeof window === "undefined") return;
    const AudioContextClass = window.AudioContext ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      const context = new AudioContextClass();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = type; oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.08, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
      oscillator.connect(gain); gain.connect(context.destination);
      oscillator.start(); oscillator.stop(context.currentTime + duration);
      oscillator.onended = () => void context.close();
    } catch { /* Âm thanh tùy thuộc trình duyệt và cài đặt người dùng. */ }
  };

  const spin = () => {
    if (spinning || entries.length < 2) return;
    onStart(); setSpinning(true); setWinner("");
    const total = entries.reduce((sum, entry) => sum + entry.weight, 0);
    let point = Math.random() * total;
    let chosenIndex = entries.findIndex((entry) => (point -= entry.weight) < 0);
    if (chosenIndex < 0) chosenIndex = entries.length - 1;
    let startAngle = 0;
    for (let i = 0; i < chosenIndex; i++) startAngle += entries[i].weight / total * Math.PI * 2;
    const sweep = entries[chosenIndex].weight / total * Math.PI * 2;
    const target = startAngle + sweep * (0.2 + Math.random() * 0.6);
    const from = rotationRef.current;
    const delta = ((-Math.PI / 2 - target - from) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) + Math.PI * 2 * (5 + Math.random() * 2);
    const started = performance.now();
    let lastTick = -1;
    const animate = (now: number) => {
      const progress = Math.min(1, (now - started) / 4200);
      const eased = 1 - Math.pow(1 - progress, 4);
      rotationRef.current = from + delta * eased;
      if (progress < 1) {
        const tick = Math.floor(eased * 46);
        if (tick !== lastTick) { lastTick = tick; playTone(650 - Math.min(tick, 35) * 7, 0.035, "square"); }
        if (canvasRef.current) canvasRef.current.style.transform = `rotate(${rotationRef.current}rad)`;
        requestAnimationFrame(animate);
      } else {
        const selected = entries[chosenIndex].label;
        setWinner(selected); setHistory((items) => [selected, ...items].slice(0, 12));
        setSpinning(false); onComplete();
        [523, 659, 784, 1047].forEach((frequency, index) => setTimeout(() => playTone(frequency, 0.24), index * 120));
        if (removeWinner) setWheelInput((value) => value.split(/\r?\n/).filter((line) => line.split("|")[0].trim() !== selected).join("\n"));
      }
    };
    requestAnimationFrame(animate);
  };

  const makeTeams = () => {
    onStart();
    const members = peopleInput.split(/\r?\n/).map((name) => name.trim()).filter(Boolean);
    if (!members.length) { setTeams([]); return; }
    const result = Array.from({ length: teamCount }, () => [] as string[]);
    shuffle(members).forEach((name, index) => result[index % teamCount].push(name));
    setTeams(result); onComplete();
  };

  const copyTeams = async () => {
    const text = teams.map((team, index) => `Đội ${index + 1}: ${team.join(", ")}`).join("\n");
    try { await navigator.clipboard.writeText(text); setCopied(true); onComplete(); setTimeout(() => setCopied(false), 1800); } catch { /* Clipboard không khả dụng. */ }
  };

  const sample = () => {
    onStart();
    if (tab === "wheel") setWheelInput(SAMPLE_WHEEL); else setPeopleInput(SAMPLE_PEOPLE);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[#e6e1d6] bg-white">
      <div className="border-b border-[#e6e1d6] bg-[#f2efe7] px-5 py-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-stone-950 sm:text-2xl">Vòng quay &amp; chia đội ngẫu nhiên</h2>
            <p className="mt-1 text-sm text-stone-600">Bốc thăm trực quan hoặc chia nhóm công bằng ngay trên trình duyệt.</p>
          </div>
          <button type="button" onClick={sample} className="rounded-xl border border-[#dcd5c7] bg-white px-3.5 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Dữ liệu mẫu</button>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-[#e6e1d6] bg-[#e9e4d9] p-1">
          <button type="button" onClick={() => setTab("wheel")} className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors ${tab === "wheel" ? "bg-white text-stone-950 shadow-xs" : "text-stone-600 hover:text-stone-950"}`}><RotateCw className="h-4 w-4" /> Vòng quay may mắn</button>
          <button type="button" onClick={() => setTab("teams")} className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors ${tab === "teams" ? "bg-white text-stone-950 shadow-xs" : "text-stone-600 hover:text-stone-950"}`}><Users className="h-4 w-4" /> Chia đội ngẫu nhiên</button>
        </div>
      </div>

      {tab === "wheel" ? <div className="grid gap-7 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,.9fr)]">
        <div className="space-y-4">
          <div><label htmlFor="wheel-items" className="text-sm font-bold text-stone-800">Danh sách tên / phần thưởng</label><p className="mt-1 text-xs text-stone-500">Mỗi dòng một mục. Thêm <code className="rounded bg-[#f2efe7] px-1.5 py-0.5 text-stone-800">| trọng số</code> để chỉnh xác suất.</p></div>
          <textarea id="wheel-items" value={wheelInput} onChange={(event) => { onStart(); setWheelInput(event.target.value); }} rows={9} placeholder={'Tên người chơi\nGiải đặc biệt | 1'} className="w-full resize-y rounded-2xl border border-[#dcd5c7] bg-[#faf8f4] p-4 text-sm leading-6 text-stone-900 outline-none transition-colors focus:border-[#9a462c] focus:bg-white focus:ring-3 focus:ring-[#9a462c]/15" />
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-stone-600">
            <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={removeWinner} onChange={(e) => { onStart(); setRemoveWinner(e.target.checked); }} className="h-4 w-4 accent-[#9a462c]" /> Tự loại người vừa trúng</label>
            <button type="button" onClick={() => { onStart(); setSound((value) => !value); }} className="inline-flex items-center gap-2 rounded-lg text-sm font-medium transition-colors hover:text-[#9a462c]">{sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}{sound ? "Âm thanh đang bật" : "Âm thanh đang tắt"}</button>
          </div>
          <button type="button" disabled={spinning || entries.length < 2} onClick={spin} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#9a462c] px-5 py-4 text-base font-bold text-white transition-colors hover:bg-[#7f3822] disabled:cursor-not-allowed disabled:opacity-50"><RotateCw className={`h-5 w-5 ${spinning ? "animate-spin" : ""}`} />{spinning ? "Đang quay…" : "Quay ngay"}</button>
          {entries.length < 2 && <p className="text-center text-xs text-[#805517]">Cần ít nhất 2 mục để bắt đầu quay.</p>}
        </div>
        <div className="flex flex-col items-center justify-center rounded-3xl border border-[#e6e1d6] bg-[#f7f4ee] p-4 sm:p-6">
          <div ref={wheelRef} className="relative flex w-full justify-center">
            <div className="absolute top-0 z-10 h-0 w-0 border-x-[16px] border-t-[30px] border-x-transparent border-t-stone-900" />
            <canvas ref={canvasRef} className="max-w-full rounded-full border-4 border-white transition-none" />
          </div>
          <div className="mt-5 min-h-14 text-center" aria-live="polite">{winner ? <><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a462c]">Kết quả vừa quay</p><p className="mt-1 text-2xl font-extrabold text-stone-950">{winner}</p></> : <p className="pt-3 text-sm font-medium text-stone-500 tabular-nums">{entries.length} mục trên vòng quay</p>}</div>
        </div>
        {history.length > 0 && <div className="lg:col-span-2"><div className="mb-2 flex items-center gap-2 text-sm font-bold text-stone-700"><History className="h-4 w-4 text-[#9a462c]" /> Lịch sử trúng thưởng</div><div className="flex flex-wrap gap-2">{history.map((name, index) => <span key={`${index}-${name}`} className="rounded-full border border-[#e7cfc4] bg-[#f7ebe6]/60 px-3 py-1.5 text-xs font-semibold text-[#7b3f2b] tabular-nums">{history.length - index}. {name}</span>)}</div></div>}
      </div> : <div className="grid gap-7 p-5 sm:p-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div className="space-y-4"><div><label htmlFor="team-members" className="text-sm font-bold text-stone-800">Danh sách thành viên</label><p className="mt-1 text-xs text-stone-500">Mỗi người một dòng. Thứ tự sẽ được xáo trộn.</p></div><textarea id="team-members" value={peopleInput} onChange={(event) => { onStart(); setPeopleInput(event.target.value); }} rows={11} placeholder="Nhập tên thành viên..." className="w-full resize-y rounded-2xl border border-[#dcd5c7] bg-[#faf8f4] p-4 text-sm leading-6 text-stone-900 outline-none transition-colors focus:border-[#9a462c] focus:bg-white focus:ring-3 focus:ring-[#9a462c]/15" />
          <div className="flex items-center gap-3"><label htmlFor="team-count" className="text-sm font-semibold text-stone-700">Số đội</label><select id="team-count" value={teamCount} onChange={(e) => { onStart(); setTeamCount(Number(e.target.value)); }} className="rounded-xl border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-bold text-stone-900 focus:border-[#9a462c] focus:outline-none">{Array.from({ length: 11 }, (_, index) => index + 2).map((count) => <option key={count} value={count}>{count} đội</option>)}</select><span className="text-xs text-stone-500">2–12 đội</span></div>
          <button type="button" onClick={makeTeams} disabled={!peopleInput.trim()} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#9a462c] px-5 py-4 text-base font-bold text-white transition-colors hover:bg-[#7f3822] disabled:opacity-50"><Users className="h-5 w-5" /> Chia đội ngay</button>
        </div>
        <div className="min-h-72 rounded-3xl border border-[#e6e1d6] bg-[#f7f4ee] p-4 sm:p-6">{teams.length ? <><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-lg font-extrabold text-stone-950">Đội hình của bạn</h3><p className="text-xs text-stone-500 tabular-nums">{teams.reduce((sum, team) => sum + team.length, 0)} thành viên · xáo trộn ngẫu nhiên</p></div><button type="button" onClick={() => void copyTeams()} className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-stone-800">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? "Đã sao chép" : "Sao chép"}</button></div><div className="grid gap-3 sm:grid-cols-2">{teams.map((team, index) => <div key={index} className="rounded-2xl border border-[#e6e1d6] bg-white p-4"><div className="mb-3 flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-xl text-sm font-black text-white tabular-nums" style={{ backgroundColor: COLORS[index % COLORS.length] }}>{index + 1}</span><h4 className="font-bold text-stone-900">Đội {index + 1}</h4><span className="ml-auto rounded-full bg-[#f2efe7] px-2.5 py-1 text-[10px] font-bold text-stone-600 tabular-nums">{team.length} người</span></div><div className="flex flex-wrap gap-1.5">{team.map((person, memberIndex) => <span key={`${person}-${memberIndex}`} className="rounded-lg border border-[#efebe2] bg-[#faf8f4] px-2 py-1 text-xs font-medium text-stone-700">{person}</span>)}</div></div>)}</div></> : <div className="flex h-full min-h-64 flex-col items-center justify-center text-center"><div className="mb-3 rounded-2xl border border-[#e6e1d6] bg-white p-4 text-[#9a462c]"><Gift className="h-7 w-7" /></div><p className="font-bold text-stone-800">Đội của bạn sẽ hiện ở đây</p><p className="mt-1 max-w-xs text-xs leading-5 text-stone-500">Nhập danh sách, chọn số đội rồi nhấn “Chia đội ngay”.</p></div>}</div>
      </div>}
      <div className="flex items-center justify-center border-t border-[#e6e1d6] bg-[#faf8f4] px-4 py-3 text-xs text-stone-500">Danh sách được xử lý ngay trên trình duyệt, không tải lên máy chủ.</div>
    </div>
  );
}
