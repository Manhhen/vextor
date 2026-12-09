"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, Check, Copy, RefreshCw } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
  fallbackPerUsd: number;
}

const CURRENCIES: CurrencyInfo[] = [
  { code: "VND", name: "Việt Nam Đồng", symbol: "₫", fallbackPerUsd: 25450 },
  { code: "USD", name: "Đô la Mỹ", symbol: "$", fallbackPerUsd: 1 },
  { code: "EUR", name: "Euro", symbol: "€", fallbackPerUsd: 0.92 },
  { code: "JPY", name: "Yên Nhật", symbol: "¥", fallbackPerUsd: 152 },
  { code: "KRW", name: "Won Hàn Quốc", symbol: "₩", fallbackPerUsd: 1390 },
  { code: "CNY", name: "Nhân dân tệ", symbol: "¥", fallbackPerUsd: 7.24 },
  { code: "GBP", name: "Bảng Anh", symbol: "£", fallbackPerUsd: 0.78 },
  { code: "SGD", name: "Đô la Singapore", symbol: "S$", fallbackPerUsd: 1.34 },
  { code: "THB", name: "Baht Thái", symbol: "฿", fallbackPerUsd: 34.3 },
  { code: "AUD", name: "Đô la Úc", symbol: "A$", fallbackPerUsd: 1.54 },
  { code: "TWD", name: "Đài tệ", symbol: "NT$", fallbackPerUsd: 32.4 },
  { code: "CAD", name: "Đô la Canada", symbol: "C$", fallbackPerUsd: 1.4 },
];

const FALLBACK_RATES: Record<string, number> = Object.fromEntries(
  CURRENCIES.map((c) => [c.code, c.fallbackPerUsd])
);

const QUICK_AMOUNTS = [1, 10, 50, 100, 500, 1000, 1000000];

function formatMoney(value: number, currency: string): string {
  if (!Number.isFinite(value)) return "0";
  const isZeroDecimal = currency === "VND" || currency === "JPY" || currency === "KRW";
  return new Intl.NumberFormat("vi-VN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: isZeroDecimal ? 0 : 2,
  }).format(value);
}

export default function CurrencyConverterTool({ onStart, onComplete }: ToolProps) {
  const [amountInput, setAmountInput] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("VND");
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES);
  const [rateSource, setRateSource] = useState<"live" | "fallback">("fallback");
  const [updatedLabel, setUpdatedLabel] = useState<string>("Tỷ giá tham khảo mặc định");
  const [loadingRates, setLoadingRates] = useState(false);
  const [customRateInput, setCustomRateInput] = useState("");
  const [copied, setCopied] = useState(false);

  const applyRateResponse = (data: {
    result?: string;
    rates?: Record<string, number>;
    time_last_update_utc?: string;
  }) => {
    if (data.result === "success" && data.rates) {
      setRates({ ...FALLBACK_RATES, ...data.rates });
      setRateSource("live");
      setUpdatedLabel(
        data.time_last_update_utc
          ? `Cập nhật: ${new Date(data.time_last_update_utc).toLocaleDateString("vi-VN")}`
          : "Tỷ giá trực tuyến"
      );
    }
  };

  const fetchRates = async () => {
    setLoadingRates(true);
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/USD");
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as {
        result?: string;
        rates?: Record<string, number>;
        time_last_update_utc?: string;
      };
      applyRateResponse(data);
    } catch {
      setRateSource("fallback");
      setUpdatedLabel("Đang dùng tỷ giá tham khảo ngoại tuyến");
    } finally {
      setLoadingRates(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Failed"))))
      .then((data) => {
        if (!cancelled) {
          applyRateResponse(
            data as {
              result?: string;
              rates?: Record<string, number>;
              time_last_update_utc?: string;
            }
          );
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRateSource("fallback");
          setUpdatedLabel("Đang dùng tỷ giá tham khảo ngoại tuyến");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const numericAmount = useMemo(() => {
    const cleaned = amountInput.replace(/,/g, "").trim();
    const num = Number(cleaned);
    return Number.isFinite(num) && num >= 0 ? num : 0;
  }, [amountInput]);

  const effectiveUnitRate = useMemo(() => {
    const custom = Number(customRateInput.replace(/,/g, "").trim());
    if (customRateInput.trim() !== "" && Number.isFinite(custom) && custom > 0) {
      return custom;
    }
    const fromPerUsd = rates[from] ?? 1;
    const toPerUsd = rates[to] ?? 1;
    return toPerUsd / fromPerUsd;
  }, [rates, from, to, customRateInput]);

  const converted = numericAmount * effectiveUnitRate;

  useEffect(() => {
    if (numericAmount > 0) {
      onComplete();
    }
  }, [numericAmount, from, to, effectiveUnitRate, onComplete]);

  const handleAmountChange = (val: string) => {
    onStart();
    setAmountInput(val);
  };

  const handleSwap = () => {
    onStart();
    setFrom(to);
    setTo(from);
    setCustomRateInput("");
  };

  const handleCopy = async () => {
    onStart();
    const text = `${formatMoney(numericAmount, from)} ${from} = ${formatMoney(converted, to)} ${to}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onComplete();
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-6">
      {/* Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e6e1d6] bg-[#faf8f4] px-4 py-2.5 text-xs text-stone-600">
        <div className="flex items-center gap-2">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              rateSource === "live" ? "bg-[#2d6a4f]" : "bg-[#b47b2b]"
            }`}
          />
          <span>{updatedLabel}</span>
        </div>
        <button
          type="button"
          onClick={() => void fetchRates()}
          disabled={loadingRates}
          className="inline-flex items-center gap-1 font-semibold text-[#9a462c] transition-colors hover:text-[#7f3822] hover:underline disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loadingRates ? "animate-spin" : ""}`} />
          <span>Làm mới tỷ giá</span>
        </button>
      </div>

      {/* Main inputs */}
      <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-end">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-stone-700">Số tiền cần đổi</label>
          <div className="flex rounded-xl border border-[#dcd5c7] bg-white transition-colors focus-within:border-[#9a462c] focus-within:ring-3 focus-within:ring-[#9a462c]/15">
            <input
              type="number"
              min="0"
              step="any"
              value={amountInput}
              onChange={(e) => handleAmountChange(e.target.value)}
              className="w-full rounded-l-xl px-4 py-3 text-lg font-bold tabular-nums text-stone-950 placeholder:text-stone-400 focus:outline-none"
              placeholder="Nhập số tiền..."
            />
            <select
              value={from}
              onChange={(e) => {
                onStart();
                setFrom(e.target.value);
                setCustomRateInput("");
              }}
              aria-label="Tiền tệ nguồn"
              className="rounded-r-xl border-l border-[#e6e1d6] bg-[#faf8f4] px-3 py-3 text-sm font-semibold text-stone-800 focus:outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} · {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          aria-label="Đảo chiều tiền tệ"
          className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#dcd5c7] bg-white text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </button>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-stone-700">Đổi sang</label>
          <select
            value={to}
            onChange={(e) => {
              onStart();
              setTo(e.target.value);
              setCustomRateInput("");
            }}
            aria-label="Tiền tệ đích"
            className="w-full rounded-xl border border-[#dcd5c7] bg-[#faf8f4] px-4 py-3.5 text-sm font-semibold text-stone-800 transition-colors focus:border-[#9a462c] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} · {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick chips */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-stone-500">Chọn nhanh:</span>
        {QUICK_AMOUNTS.map((val) => (
          <button
            key={val}
            type="button"
            onClick={() => handleAmountChange(String(val))}
            className="rounded-lg border border-[#e6e1d6] bg-[#faf8f4] px-2.5 py-1 text-xs font-semibold tabular-nums text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"
          >
            {new Intl.NumberFormat("vi-VN").format(val)}
          </button>
        ))}
      </div>

      {/* Result box */}
      <div className="rounded-2xl border border-[#e7cfc4] bg-[#f7ebe6]/60 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm tabular-nums text-stone-600">
              {formatMoney(numericAmount, from)} {from} =
            </div>
            <div className="mt-1 text-3xl font-bold tracking-tight tabular-nums text-stone-950 sm:text-4xl">
              {formatMoney(converted, to)} <span className="text-xl text-[#9a462c]">{to}</span>
            </div>
            <div className="mt-2 text-xs tabular-nums text-stone-600">
              1 {from} = {formatMoney(effectiveUnitRate, to)} {to}
            </div>
          </div>

          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center justify-center gap-1.5 self-start rounded-xl bg-[#9a462c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822] sm:self-center"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? "Đã sao chép" : "Sao chép kết quả"}</span>
          </button>
        </div>
      </div>

      {/* Custom Rate Override */}
      <div className="rounded-xl border border-[#e6e1d6] bg-white p-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-stone-800">
              Tự nhập tỷ giá riêng (tùy chọn)
            </div>
            <p className="text-xs text-stone-500">
              Nhập giá 1 {from} bằng bao nhiêu {to} nếu muốn tính theo tỷ giá ngân hàng thực tế.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="0"
              step="any"
              value={customRateInput}
              onChange={(e) => {
                onStart();
                setCustomRateInput(e.target.value);
              }}
              placeholder={`Mặc định ~ ${formatMoney(
                (rates[to] ?? 1) / (rates[from] ?? 1),
                to
              )}`}
              className="w-44 rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-sm tabular-nums text-stone-900 placeholder:text-stone-400 focus:border-[#9a462c] focus:outline-none focus:ring-3 focus:ring-[#9a462c]/15"
            />
            {customRateInput && (
              <button
                type="button"
                onClick={() => setCustomRateInput("")}
                className="text-xs font-semibold text-stone-500 hover:text-stone-800"
              >
                Xóa
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Reference Table */}
      <div>
        <h3 className="mb-2.5 text-sm font-bold text-stone-800">
          Bảng quy đổi nhanh {from} → {to}
        </h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[1, 5, 10, 20, 50, 100, 500, 1000].map((unit) => (
            <div
              key={unit}
              className="flex items-center justify-between rounded-xl border border-[#e6e1d6] bg-[#faf8f4] px-3 py-2 text-xs"
            >
              <span className="font-semibold tabular-nums text-stone-700">
                {unit} {from}
              </span>
              <span className="font-mono font-semibold tabular-nums text-stone-900">
                {formatMoney(unit * effectiveUnitRate, to)} {to}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
