"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, Calendar, Sparkles } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";
import {
  convertLunar2Solar,
  convertSolar2Lunar,
  getCanChiDay,
  getCanChiMonth,
  getCanChiYear,
  getWeekdayVi,
  jdFromDate,
} from "./lunar";

function toIsoDate(year: number, month: number, day: number): string {
  const y = String(year).padStart(4, "0");
  const m = String(month).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function LunarSolarConverterTool({ onStart, onComplete }: ToolProps) {
  const today = useMemo(() => new Date(), []);
  const todayIso = toIsoDate(today.getFullYear(), today.getMonth() + 1, today.getDate());

  const [mode, setMode] = useState<"solar-to-lunar" | "lunar-to-solar">("solar-to-lunar");
  const [solarInput, setSolarInput] = useState(todayIso);

  const initialLunar = useMemo(
    () => convertSolar2Lunar(today.getDate(), today.getMonth() + 1, today.getFullYear()),
    [today]
  );

  const [lunarDay, setLunarDay] = useState(initialLunar.day);
  const [lunarMonth, setLunarMonth] = useState(initialLunar.month);
  const [lunarYear, setLunarYear] = useState(initialLunar.year);
  const [lunarLeap, setLunarLeap] = useState(initialLunar.isLeap);

  const solarParsed = useMemo(() => {
    const [y, m, d] = solarInput.split("-").map(Number);
    if (!y || !m || !d) return null;
    return { year: y, month: m, day: d };
  }, [solarInput]);

  const result = useMemo(() => {
    if (mode === "solar-to-lunar") {
      if (!solarParsed) return null;
      const lunar = convertSolar2Lunar(solarParsed.day, solarParsed.month, solarParsed.year);
      const jd = lunar.jd;
      return {
        valid: true,
        solar: solarParsed,
        lunar,
        jd,
        weekday: getWeekdayVi(jd),
        canChiYear: getCanChiYear(lunar.year),
        canChiMonth: getCanChiMonth(lunar.month, lunar.year),
        canChiDay: getCanChiDay(jd),
      };
    }

    const [sDay, sMonth, sYear] = convertLunar2Solar(lunarDay, lunarMonth, lunarYear, lunarLeap);
    if (sDay === 0) {
      return { valid: false as const };
    }
    const jd = jdFromDate(sDay, sMonth, sYear);
    const verifyLunar = convertSolar2Lunar(sDay, sMonth, sYear);
    return {
      valid: true as const,
      solar: { day: sDay, month: sMonth, year: sYear },
      lunar: verifyLunar,
      jd,
      weekday: getWeekdayVi(jd),
      canChiYear: getCanChiYear(verifyLunar.year),
      canChiMonth: getCanChiMonth(verifyLunar.month, verifyLunar.year),
      canChiDay: getCanChiDay(jd),
    };
  }, [mode, solarParsed, lunarDay, lunarMonth, lunarYear, lunarLeap]);

  const todayJd = useMemo(
    () => jdFromDate(today.getDate(), today.getMonth() + 1, today.getFullYear()),
    [today]
  );

  const nextTetInfo = useMemo(() => {
    const currentLunar = convertSolar2Lunar(
      today.getDate(),
      today.getMonth() + 1,
      today.getFullYear()
    );
    const targetLunarYear = currentLunar.year + 1;
    const [tetD, tetM, tetY] = convertLunar2Solar(1, 1, targetLunarYear, false);
    const tetJd = jdFromDate(tetD, tetM, tetY);
    return {
      lunarYear: targetLunarYear,
      canChi: getCanChiYear(targetLunarYear),
      solarStr: `${String(tetD).padStart(2, "0")}/${String(tetM).padStart(2, "0")}/${tetY}`,
      daysLeft: tetJd - todayJd,
    };
  }, [today, todayJd]);

  useEffect(() => {
    if (result && result.valid) {
      onComplete();
    }
  }, [result, onComplete]);

  const handleSetToday = () => {
    onStart();
    setSolarInput(todayIso);
    setLunarDay(initialLunar.day);
    setLunarMonth(initialLunar.month);
    setLunarYear(initialLunar.year);
    setLunarLeap(initialLunar.isLeap);
  };

  return (
    <div className="space-y-6">
      {/* Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              onStart();
              setMode("solar-to-lunar");
            }}
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              mode === "solar-to-lunar"
                ? "bg-white text-slate-950 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Dương → Âm
          </button>
          <button
            type="button"
            onClick={() => {
              onStart();
              setMode("lunar-to-solar");
            }}
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              mode === "lunar-to-solar"
                ? "bg-white text-slate-950 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Âm → Dương
          </button>
        </div>

        <button
          type="button"
          onClick={handleSetToday}
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-sm font-semibold text-amber-800 hover:bg-amber-100"
        >
          <Calendar className="h-4 w-4" />
          <span>Hôm nay</span>
        </button>
      </div>

      {/* Inputs */}
      {mode === "solar-to-lunar" ? (
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-700">
            Chọn ngày Dương lịch
          </label>
          <input
            type="date"
            value={solarInput}
            min="1900-01-01"
            max="2100-12-31"
            onChange={(e) => {
              onStart();
              setSolarInput(e.target.value);
            }}
            className="w-full max-w-xs rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-semibold text-slate-950 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none"
          />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-4 sm:items-end">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Ngày âm</label>
            <input
              type="number"
              min={1}
              max={30}
              value={lunarDay}
              onChange={(e) => {
                onStart();
                setLunarDay(Math.min(30, Math.max(1, Number(e.target.value) || 1)));
              }}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-semibold text-slate-950 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Tháng âm</label>
            <input
              type="number"
              min={1}
              max={12}
              value={lunarMonth}
              onChange={(e) => {
                onStart();
                setLunarMonth(Math.min(12, Math.max(1, Number(e.target.value) || 1)));
              }}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-semibold text-slate-950 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Năm âm</label>
            <input
              type="number"
              min={1900}
              max={2100}
              value={lunarYear}
              onChange={(e) => {
                onStart();
                setLunarYear(Math.min(2100, Math.max(1900, Number(e.target.value) || 2026)));
              }}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-semibold text-slate-950 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={lunarLeap}
              onChange={(e) => {
                onStart();
                setLunarLeap(e.target.checked);
              }}
              className="h-4 w-4 rounded border-slate-300 text-blue-600"
            />
            <span>Tháng nhuận</span>
          </label>
        </div>
      )}

      {/* Result */}
      {!result || !result.valid ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">
          Không có ngày Âm lịch này (có thể năm {lunarYear} không có tháng {lunarMonth} nhuận).
          Hãy thử bỏ chọn <strong>Tháng nhuận</strong> hoặc đổi ngày khác.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Dương lịch
            </div>
            <div className="mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
              {String(result.solar.day).padStart(2, "0")}/
              {String(result.solar.month).padStart(2, "0")}/{result.solar.year}
            </div>
            <div className="mt-2 text-sm font-medium text-slate-600">
              {result.weekday}
              {result.jd === todayJd
                ? " · Hôm nay"
                : result.jd > todayJd
                  ? ` · Còn ${result.jd - todayJd} ngày nữa`
                  : ` · Đã qua ${todayJd - result.jd} ngày`}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                Âm lịch Việt Nam
              </span>
              {result.lunar.isLeap && (
                <span className="rounded-full bg-amber-200 px-2 py-0.5 text-xs font-bold text-amber-900">
                  Tháng nhuận
                </span>
              )}
            </div>
            <div className="mt-1.5 text-2xl font-bold text-amber-950 sm:text-3xl">
              {String(result.lunar.day).padStart(2, "0")}/
              {String(result.lunar.month).padStart(2, "0")}/{result.lunar.year}
            </div>
            <div className="mt-2 text-sm font-semibold text-amber-900">
              Năm {result.canChiYear}
            </div>
          </div>
        </div>
      )}

      {/* Can Chi details */}
      {result && result.valid && (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Ngày Can Chi</div>
            <div className="mt-1 text-base font-bold text-slate-900">{result.canChiDay}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Tháng Can Chi</div>
            <div className="mt-1 text-base font-bold text-slate-900">{result.canChiMonth}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Năm Can Chi</div>
            <div className="mt-1 text-base font-bold text-slate-900">{result.canChiYear}</div>
          </div>
        </div>
      )}

      {/* Tet countdown */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs sm:text-sm">
        <div className="flex items-center gap-2 text-slate-700">
          <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
          <span>
            Mùng 1 Tết <strong>{nextTetInfo.canChi}</strong> rơi vào{" "}
            <strong>{nextTetInfo.solarStr}</strong> (còn{" "}
            <strong className="text-amber-800">{nextTetInfo.daysLeft} ngày</strong>)
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            onStart();
            setMode(mode === "solar-to-lunar" ? "lunar-to-solar" : "solar-to-lunar");
          }}
          className="hidden shrink-0 items-center gap-1 font-semibold text-blue-600 hover:underline sm:inline-flex"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          Đổi chiều
        </button>
      </div>
    </div>
  );
}
