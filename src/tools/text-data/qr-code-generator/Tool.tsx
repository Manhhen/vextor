"use client";
/* eslint-disable @next/next/no-img-element -- QR previews use generated data/blob URLs. */

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import type { ToolProps } from "@/lib/tool-types";

type Tab = "text" | "wifi" | "vietqr";

const BANKS = [
  { code: "VCB", name: "Vietcombank" },
  { code: "TCB", name: "Techcombank" },
  { code: "MB", name: "MB Bank" },
  { code: "ACB", name: "ACB" },
  { code: "BIDV", name: "BIDV" },
  { code: "ICB", name: "VietinBank" },
  { code: "VPB", name: "VPBank" },
  { code: "TPB", name: "TPBank" },
  { code: "STB", name: "Sacombank" },
  { code: "VIB", name: "VIB" },
];

function escapeWifi(value: string) {
  return value.replace(/([\\;,:\"])/g, "\\$1");
}

function downloadUrl(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export default function QrCodeGeneratorTool({ onStart, onComplete }: ToolProps) {
  const [tab, setTab] = useState<Tab>("text");
  const [text, setText] = useState("https://viettools.vn");
  const [ssid, setSsid] = useState("Wi-Fi nhà mình");
  const [password, setPassword] = useState("matkhau123");
  const [security, setSecurity] = useState("WPA");
  const [bank, setBank] = useState("VCB");
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [addInfo, setAddInfo] = useState("");
  const [accountName, setAccountName] = useState("");
  const [darkColor, setDarkColor] = useState("#111827");
  const [lightColor, setLightColor] = useState("#ffffff");
  const [size, setSize] = useState(320);
  const [pngUrl, setPngUrl] = useState("");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");

  const qrValue = useMemo(() => {
    if (tab === "text") return text.trim();
    if (tab === "wifi") {
      const type = security === "Không mật khẩu" ? "nopass" : security;
      const pass = security === "Không mật khẩu" ? "" : `P:${escapeWifi(password)};`;
      return `WIFI:T:${type};S:${escapeWifi(ssid)};${pass};`;
    }
    return "";
  }, [tab, text, ssid, password, security]);

  const vietQrUrl = useMemo(() => {
    if (!account.trim()) return "";
    const params = new URLSearchParams();
    if (amount.trim()) params.set("amount", amount.trim());
    if (addInfo.trim()) params.set("addInfo", addInfo.trim());
    if (accountName.trim()) params.set("accountName", accountName.trim());
    const query = params.toString();
    return `https://img.vietqr.io/image/${bank}-${encodeURIComponent(account.trim())}-compact2.png${query ? `?${query}` : ""}`;
  }, [bank, account, amount, addInfo, accountName]);

  useEffect(() => {
    if (tab === "vietqr" || !qrValue) {
      return;
    }
    let active = true;
    const options = {
      width: size,
      margin: 2,
      color: { dark: darkColor, light: lightColor },
      errorCorrectionLevel: "M" as const,
    };
    Promise.all([QRCode.toDataURL(qrValue, options), QRCode.toString(qrValue, { ...options, type: "svg" })])
      .then(([png, vector]) => {
        if (!active) return;
        setPngUrl(png);
        setSvg(vector);
        setError("");
        onComplete();
      })
      .catch(() => {
        if (active) setError("Không thể tạo mã QR. Hãy kiểm tra nội dung và thử lại.");
      });
    return () => {
      active = false;
    };
  }, [tab, qrValue, size, darkColor, lightColor, onComplete]);

  const handleDownload = (format: "png" | "svg") => {
    onStart();
    if (format === "png" && pngUrl) downloadUrl(pngUrl, "ma-qr.png");
    if (format === "svg" && svg) {
      downloadUrl(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, "ma-qr.svg");
    }
    onComplete();
  };

  const inputClass =
    "w-full rounded-xl border border-[#dcd5c7] bg-white px-3.5 py-3 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-[#9a462c] focus:ring-3 focus:ring-[#9a462c]/15";
  const labelClass = "mb-1.5 block text-sm font-semibold text-stone-700";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 rounded-2xl bg-[#f2efe7] p-1.5">
        {([
          ["text", "Link / Văn bản"],
          ["wifi", "Wi-Fi"],
          ["vietqr", "VietQR Ngân hàng"],
        ] as const).map(([id, title]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              onStart();
              setTab(id);
            }}
            className={`flex-1 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
              tab === id ? "bg-white text-stone-950 shadow-xs" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            {title}
          </button>
        ))}
      </div>

      {tab === "text" && (
        <div className="space-y-2">
          <label className={labelClass} htmlFor="qr-text">Đường dẫn hoặc nội dung</label>
          <textarea
            id="qr-text"
            value={text}
            onChange={(event) => { onStart(); setText(event.target.value); }}
            rows={4}
            placeholder="Dán URL hoặc nhập nội dung bất kỳ..."
            className={inputClass}
          />
          <button type="button" onClick={() => { onStart(); setText("https://viettools.vn"); }} className="text-sm font-semibold text-[#9a462c] hover:underline">
            Dùng dữ liệu mẫu
          </button>
        </div>
      )}

      {tab === "wifi" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="wifi-ssid">Tên Wi-Fi (SSID)</label>
            <input id="wifi-ssid" value={ssid} onChange={(event) => { onStart(); setSsid(event.target.value); }} className={inputClass} placeholder="Tên mạng Wi-Fi" />
          </div>
          <div>
            <label className={labelClass} htmlFor="wifi-security">Bảo mật</label>
            <select id="wifi-security" value={security} onChange={(event) => { onStart(); setSecurity(event.target.value); }} className={inputClass}>
              <option>WPA</option><option>WEP</option><option>Không mật khẩu</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="wifi-password">Mật khẩu</label>
            <input id="wifi-password" value={password} disabled={security === "Không mật khẩu"} onChange={(event) => { onStart(); setPassword(event.target.value); }} className={inputClass} placeholder="Mật khẩu Wi-Fi" />
          </div>
          <div className="sm:col-span-2">
            <button type="button" onClick={() => { onStart(); setSsid("Wi-Fi nhà mình"); setPassword("matkhau123"); setSecurity("WPA"); }} className="text-sm font-semibold text-[#9a462c] hover:underline">
              Dùng dữ liệu mẫu
            </button>
          </div>
        </div>
      )}

      {tab === "vietqr" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="vietqr-bank">Ngân hàng</label>
            <select id="vietqr-bank" value={bank} onChange={(event) => { onStart(); setBank(event.target.value); }} className={inputClass}>
              {BANKS.map((item, index) => <option key={`${item.code}-${index}`} value={item.code}>{item.name}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="vietqr-account">Số tài khoản</label>
            <input id="vietqr-account" value={account} onChange={(event) => { onStart(); setAccount(event.target.value); }} className={inputClass} placeholder="Nhập số tài khoản" inputMode="numeric" />
          </div>
          <div>
            <label className={labelClass} htmlFor="vietqr-amount">Số tiền (tùy chọn)</label>
            <input id="vietqr-amount" value={amount} onChange={(event) => { onStart(); setAmount(event.target.value); }} className={inputClass} placeholder="Ví dụ: 100000" inputMode="numeric" />
          </div>
          <div>
            <label className={labelClass} htmlFor="vietqr-name">Tên chủ tài khoản (tùy chọn)</label>
            <input id="vietqr-name" value={accountName} onChange={(event) => { onStart(); setAccountName(event.target.value); }} className={inputClass} placeholder="NGUYEN VAN A" />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="vietqr-info">Nội dung chuyển khoản</label>
            <input id="vietqr-info" value={addInfo} onChange={(event) => { onStart(); setAddInfo(event.target.value); }} className={inputClass} placeholder="Ví dụ: Thanh toan don hang" />
          </div>
          <div className="sm:col-span-2">
            <button type="button" onClick={() => { onStart(); setBank("VCB"); setAccount("0123456789"); setAmount("100000"); setAddInfo("Thanh toan mau"); setAccountName(""); }} className="text-sm font-semibold text-[#9a462c] hover:underline">
              Dùng dữ liệu mẫu
            </button>
            <p className="mt-2 text-xs leading-5 text-stone-500">Ảnh VietQR được tải từ VietQR. Kiểm tra kỹ ngân hàng và số tài khoản trước khi dùng để nhận tiền.</p>
          </div>
        </div>
      )}

      {tab !== "vietqr" && (
        <div className="grid gap-4 rounded-2xl border border-[#e6e1d6] bg-white p-4 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="qr-dark">Màu mã QR</label>
            <input id="qr-dark" type="color" value={darkColor} onChange={(event) => { onStart(); setDarkColor(event.target.value); }} className="h-11 w-full cursor-pointer rounded-lg border border-[#dcd5c7] bg-white p-1" />
          </div>
          <div>
            <label className={labelClass} htmlFor="qr-light">Màu nền</label>
            <input id="qr-light" type="color" value={lightColor} onChange={(event) => { onStart(); setLightColor(event.target.value); }} className="h-11 w-full cursor-pointer rounded-lg border border-[#dcd5c7] bg-white p-1" />
          </div>
          <div>
            <label className={labelClass} htmlFor="qr-size">Kích thước: <span className="tabular-nums">{size}px</span></label>
            <input id="qr-size" type="range" min="160" max="640" step="32" value={size} onChange={(event) => { onStart(); setSize(Number(event.target.value)); }} className="mt-3 w-full accent-[#9a462c]" />
          </div>
        </div>
      )}

      {error && qrValue && <p role="alert" className="rounded-xl border border-[#ecc8c5] bg-[#fdf0ef] px-4 py-3 text-sm text-[#a93730]">{error}</p>}

      <div className="grid gap-5 rounded-2xl border border-[#e6e1d6] bg-[#f7f4ee] p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
        <div className="flex min-h-56 items-center justify-center rounded-xl border border-[#e6e1d6] bg-white p-4">
          {tab === "vietqr" ? (
            vietQrUrl ? <img src={vietQrUrl} alt="Mã QR chuyển khoản VietQR" className="max-h-80 max-w-full object-contain" onLoad={onComplete} /> : <p className="text-center text-sm text-stone-500">Nhập số tài khoản để tạo VietQR.</p>
          ) : qrValue && pngUrl ? <img src={pngUrl} alt="Mã QR vừa tạo" className="h-auto max-w-full" style={{ width: size }} /> : <p className="text-center text-sm text-stone-500">Nhập nội dung để xem mã QR.</p>}
        </div>
        <div className="flex flex-col gap-2 sm:min-w-40">
          {tab === "vietqr" ? (
            <button type="button" disabled={!vietQrUrl} onClick={() => { onStart(); if (vietQrUrl) downloadUrl(vietQrUrl, "vietqr-chuyen-khoan.png"); onComplete(); }} className="rounded-xl bg-[#9a462c] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#7f3822] disabled:cursor-not-allowed disabled:opacity-50">Tải ảnh VietQR</button>
          ) : <>
            <button type="button" disabled={!pngUrl} onClick={() => handleDownload("png")} className="rounded-xl bg-[#9a462c] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#7f3822] disabled:cursor-not-allowed disabled:opacity-50">Tải PNG</button>
            <button type="button" disabled={!svg} onClick={() => handleDownload("svg")} className="rounded-xl border border-[#dcd5c7] bg-white px-4 py-3 text-sm font-bold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c] disabled:cursor-not-allowed disabled:opacity-50">Tải SVG</button>
          </>}
        </div>
      </div>
    </div>
  );
}
