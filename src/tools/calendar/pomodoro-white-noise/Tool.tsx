"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type SoundId = "rain" | "brown" | "waves" | "focus";
type SoundChannel = { id: SoundId; title: string; detail: string; color: string };
type AudioNodes = { source: AudioBufferSourceNode; gain: GainNode; lfo?: OscillatorNode };

const PRESETS = [
  { label: "25p Làm việc", minutes: 25 },
  { label: "50p Deep Work", minutes: 50 },
  { label: "5p Nghỉ ngắn", minutes: 5 },
  { label: "15p Nghỉ dài", minutes: 15 },
];
const CHANNELS: SoundChannel[] = [
  { id: "rain", title: "Mưa rơi", detail: "Nhiễu hồng lọc dịu", color: "bg-[#5f7d8c]" },
  { id: "brown", title: "Quán cà phê", detail: "Nền nâu ấm áp", color: "bg-[#9a462c]" },
  { id: "waves", title: "Sóng biển", detail: "Nhịp sóng lên xuống", color: "bg-[#2c5e46]" },
  { id: "focus", title: "Gõ nhịp / Lửa trại", detail: "Nhịp nền nhẹ nhàng", color: "bg-[#b57c3a]" },
];

function todayKey() {
  const now = new Date();
  return `pomodoro-count-${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

function createNoiseBuffer(context: AudioContext, kind: SoundId) {
  const length = context.sampleRate * 8;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  let brown = 0;
  let pink0 = 0;
  let pink1 = 0;
  let pink2 = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    brown = (brown + 0.02 * white) / 1.02;
    pink0 = 0.99765 * pink0 + white * 0.099046;
    pink1 = 0.963 * pink1 + white * 0.2965164;
    pink2 = 0.57 * pink2 + white * 1.0526913;
    const pink = (pink0 + pink1 + pink2 + white * 0.1848) * 0.11;
    data[i] = kind === "brown" || kind === "waves" ? brown * 3.2 : kind === "rain" ? pink : white * 0.35;
  }
  return buffer;
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainder = Math.max(0, seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

export default function PomodoroWhiteNoiseTool({ onStart, onComplete }: ToolProps) {
  const [minutes, setMinutes] = useState(25);
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [enabled, setEnabled] = useState<Record<SoundId, boolean>>({ rain: false, brown: false, waves: false, focus: false });
  const [volumes, setVolumes] = useState<Record<SoundId, number>>({ rain: 35, brown: 30, waves: 30, focus: 20 });
  const audioRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<Partial<Record<SoundId, AudioNodes>>>({});
  const completedRef = useRef(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try { setSessions(Number(window.localStorage.getItem(todayKey()) || 0)); } catch { setSessions(0); }
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!running) return;
    const endAt = Date.now() + remaining * 1000;
    const interval = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setRemaining(next);
      if (next === 0) {
        window.clearInterval(interval);
        setRunning(false);
        if (!completedRef.current) {
          completedRef.current = true;
          setSessions((count) => {
            const updated = count + 1;
            try { window.localStorage.setItem(todayKey(), String(updated)); } catch { /* storage may be unavailable */ }
            return updated;
          });
          onComplete();
          const AudioCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
          if (AudioCtor) {
            const context = audioRef.current ?? new AudioCtor();
            audioRef.current = context;
            if (context.state === "suspended") void context.resume();
            const oscillator = context.createOscillator();
            const gain = context.createGain();
            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(660, context.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(880, context.currentTime + 0.18);
            gain.gain.setValueAtTime(0.0001, context.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.65);
            oscillator.connect(gain).connect(context.destination);
            oscillator.start();
            oscillator.stop(context.currentTime + 0.7);
          }
        }
      }
    }, 250);
    return () => window.clearInterval(interval);
  }, [running, remaining, onComplete]);

  const stopChannel = useCallback((id: SoundId) => {
    const nodes = nodesRef.current[id];
    if (!nodes) return;
    try { nodes.source.stop(); } catch { /* already stopped */ }
    nodes.lfo?.stop();
    delete nodesRef.current[id];
  }, []);

  const toggleChannel = async (id: SoundId, turnOn: boolean) => {
    onStart();
    if (!turnOn) {
      stopChannel(id);
      setEnabled((state) => ({ ...state, [id]: false }));
      onComplete();
      return;
    }
    const AudioCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    try {
      const context = audioRef.current ?? new AudioCtor();
      audioRef.current = context;
      if (context.state === "suspended") await context.resume();
      stopChannel(id);
      const source = context.createBufferSource();
      source.buffer = createNoiseBuffer(context, id);
      source.loop = true;
      const filter = context.createBiquadFilter();
      filter.type = id === "rain" ? "highpass" : id === "brown" || id === "waves" ? "lowpass" : "bandpass";
      filter.frequency.value = id === "rain" ? 850 : id === "brown" || id === "waves" ? 520 : 1050;
      filter.Q.value = id === "focus" ? 0.7 : 0.2;
      const gain = context.createGain();
      gain.gain.value = volumes[id] / 100 * 0.32;
      source.connect(filter).connect(gain).connect(context.destination);
      const entry: AudioNodes = { source, gain };
      if (id === "waves" || id === "focus") {
        const lfo = context.createOscillator();
        const depth = context.createGain();
        lfo.frequency.value = id === "waves" ? 0.12 : 2.4;
        depth.gain.value = id === "waves" ? 0.12 : 0.025;
        lfo.connect(depth).connect(gain.gain);
        lfo.start();
        entry.lfo = lfo;
      }
      source.start();
      nodesRef.current[id] = entry;
      setEnabled((state) => ({ ...state, [id]: true }));
      onComplete();
    } catch {
      setEnabled((state) => ({ ...state, [id]: false }));
    }
  };

  useEffect(() => {
    Object.entries(nodesRef.current).forEach(([id, nodes]) => {
      if (nodes && id in volumes) nodes.gain.gain.setTargetAtTime(volumes[id as SoundId] / 100 * 0.32, nodes.gain.context.currentTime, 0.04);
    });
  }, [volumes]);

  useEffect(() => () => {
    Object.keys(nodesRef.current).forEach((id) => stopChannel(id as SoundId));
    if (audioRef.current) void audioRef.current.close();
  }, [stopChannel]);

  const selectPreset = (value: number) => {
    onStart();
    setMinutes(value);
    setRemaining(value * 60);
    completedRef.current = false;
  };

  const startTimer = () => {
    onStart();
    if (remaining <= 0) setRemaining(minutes * 60);
    completedRef.current = false;
    setRunning(true);
  };

  const resetTimer = () => {
    onStart();
    setRunning(false);
    setRemaining(minutes * 60);
    completedRef.current = false;
    onComplete();
  };

  const isBreak = minutes === 5 || minutes === 15;
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-stone-800 bg-[#221f1c] p-5 text-stone-50 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#e2a996]">{isBreak ? "Thời gian nghỉ" : "Không gian tập trung"}</p>
            <h2 className="mt-1 text-xl font-bold text-stone-50">Đồng hồ Pomodoro</h2>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-stone-300 tabular-nums">Hôm nay <strong className="ml-1 text-white tabular-nums">{sessions}</strong> phiên</div>
        </div>
        <div className="my-7 text-center">
          <div className="font-mono text-6xl font-bold tracking-tight text-stone-50 tabular-nums sm:text-7xl" aria-live="polite">{formatTime(remaining)}</div>
          <p className="mt-2 text-sm text-stone-400">{running ? "Đang chạy, cứ tập trung nhé" : "Sẵn sàng cho phiên tiếp theo"}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {PRESETS.map((preset) => <button key={preset.minutes} type="button" onClick={() => selectPreset(preset.minutes)} className={`rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors ${minutes === preset.minutes ? "border-[#9a462c] bg-[#9a462c] text-white" : "border-white/15 bg-white/5 text-stone-200 hover:bg-white/10"}`}>{preset.label}</button>)}
        </div>
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <label className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-stone-200">
            Tùy chỉnh
            <input aria-label="Số phút Pomodoro tùy chỉnh" type="number" min="1" max="180" value={minutes} onChange={(event) => { const value = Math.min(180, Math.max(1, Number(event.target.value) || 1)); onStart(); setMinutes(value); setRemaining(value * 60); setRunning(false); }} className="w-16 rounded-lg bg-white px-2 py-1 text-center font-semibold text-stone-950 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#9a462c]" /> phút
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={() => running ? (onStart(), setRunning(false)) : startTimer()} className="inline-flex min-w-36 items-center justify-center gap-2 rounded-xl bg-[#f7f4ee] px-5 py-3 font-bold text-stone-950 transition-colors hover:bg-white">{running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{running ? "Tạm dừng" : "Bắt đầu"}</button>
            <button type="button" onClick={resetTimer} aria-label="Đặt lại đồng hồ" className="inline-flex items-center justify-center rounded-xl border border-white/15 px-4 py-3 text-stone-100 transition-colors hover:bg-white/10"><RotateCcw className="h-4 w-4" /><span className="sr-only">Đặt lại</span></button>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#e6e1d6] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><div className="flex items-center gap-2"><Volume2 className="h-5 w-5 text-[#9a462c]" /><h2 className="text-lg font-bold text-stone-950">Trộn tiếng nền</h2></div><p className="mt-1 text-sm text-stone-500">Âm thanh tổng hợp ngay trên thiết bị, không cần tải tệp.</p></div>
          <span className="rounded-full border border-[#c8ded1] bg-[#ebf3ee] px-3 py-1 text-xs font-semibold text-[#2c5e46]">Web Audio · ngoại tuyến</span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {CHANNELS.map((channel) => <div key={channel.id} className="rounded-xl border border-[#e6e1d6] bg-[#faf8f4] p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3"><span className={`mt-1 h-3 w-3 rounded-full ${enabled[channel.id] ? channel.color : "bg-stone-300"}`} /><div><h3 className="font-semibold text-stone-950">{channel.title}</h3><p className="text-xs text-stone-500">{channel.detail}</p></div></div>
              <button type="button" role="switch" aria-checked={enabled[channel.id]} aria-label={`${enabled[channel.id] ? "Tắt" : "Bật"} ${channel.title}`} onClick={() => void toggleChannel(channel.id, !enabled[channel.id])} className={`relative h-6 w-11 rounded-full transition-colors ${enabled[channel.id] ? "bg-[#9a462c]" : "bg-stone-300"}`}><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${enabled[channel.id] ? "left-[22px]" : "left-0.5"}`} /></button>
            </div>
            <label className="mt-4 flex items-center gap-3 text-xs text-stone-500">Âm lượng <input type="range" min="0" max="100" value={volumes[channel.id]} onChange={(event) => { onStart(); setVolumes((state) => ({ ...state, [channel.id]: Number(event.target.value) })); }} aria-label={`Âm lượng ${channel.title}`} className="h-2 flex-1 cursor-pointer accent-[#9a462c]" /><span className="w-9 text-right font-semibold text-stone-700 tabular-nums">{volumes[channel.id]}%</span></label>
          </div>)}
        </div>
      </section>
      <p className="text-center text-xs text-stone-500">Gợi ý: bật tiếng nền ở mức nhỏ để giữ sự tập trung và dễ chịu khi nghe lâu.</p>
    </div>
  );
}
