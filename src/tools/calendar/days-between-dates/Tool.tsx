"use client";

import { useState, type FormEvent } from "react";
import type { ToolProps } from "@/lib/tool-types";
import {
  firstSupportedDate,
  getDateDistance,
  lastSupportedDate,
  parseDate,
  shiftDate,
} from "./date-calculations";

const inputClass =
  "block w-full min-w-0 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-base text-stone-950 focus:border-[#9a462c] focus:ring-4 focus:ring-[#f7ebe6] focus:outline-none";
const labelClass = "mb-1.5 block text-sm font-semibold text-stone-700";
const buttonClass =
  "w-full rounded-xl bg-[#9a462c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#7f3822] focus-visible:ring-4 focus-visible:ring-[#e6d4ca] sm:w-auto";

const numberFormat = new Intl.NumberFormat("vi-VN");
const weekdayFormat = new Intl.DateTimeFormat("vi-VN", { weekday: "long", timeZone: "UTC" });
const dateError = "Hãy chọn ngày hợp lệ trong khoảng từ 01/01/0001 đến 31/12/9999.";

export default function DaysBetweenDatesTool({ onStart, onComplete }: ToolProps) {
  const [distance, setDistance] = useState<ReturnType<typeof getDateDistance> | null>(null);
  const [shiftedDate, setShiftedDate] = useState<Date | null>(null);
  const [distanceError, setDistanceError] = useState("");
  const [shiftError, setShiftError] = useState("");

  function handleDistance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onStart();
    const values = new FormData(event.currentTarget);
    const start = parseDate(String(values.get("start")));
    const end = parseDate(String(values.get("end")));

    if (!start || !end) {
      setDistanceError(dateError);
      return;
    }

    setDistanceError("");
    setDistance(getDateDistance(start, end));
    onComplete();
  }

  function handleShift(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onStart();
    const values = new FormData(event.currentTarget);
    const start = parseDate(String(values.get("base")));
    const rawAmount = String(values.get("amount"));
    const amount = Number(rawAmount);

    if (!start) {
      setShiftError(dateError);
      return;
    }

    if (!rawAmount || !Number.isSafeInteger(amount) || amount < 0) {
      setShiftError("Hãy nhập số ngày là số nguyên từ 0 trở lên.");
      return;
    }

    const offset = values.get("direction") === "subtract" ? -amount : amount;
    const result = shiftDate(start, offset, values.has("workdays"));

    if (!result) {
      setShiftError("Ngày kết quả nằm ngoài khoảng từ 01/01/0001 đến 31/12/9999.");
      return;
    }

    setShiftError("");
    setShiftedDate(result);
    onComplete();
  }

  return (
    <div className="space-y-7">
      <form
        noValidate
        className="space-y-4"
        onSubmit={handleDistance}
        onChange={() => {
          onStart();
          setDistance(null);
          setDistanceError("");
        }}
      >
        <h2 className="text-lg font-bold text-stone-950">Khoảng cách giữa hai ngày</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="min-w-0">
            <span className={labelClass}>Ngày bắt đầu</span>
            <input
              className={inputClass}
              type="date"
              name="start"
              defaultValue="2026-01-31"
              min={firstSupportedDate}
              max={lastSupportedDate}
              required
            />
          </label>
          <label className="min-w-0">
            <span className={labelClass}>Ngày kết thúc</span>
            <input
              className={inputClass}
              type="date"
              name="end"
              defaultValue="2026-03-05"
              min={firstSupportedDate}
              max={lastSupportedDate}
              required
            />
          </label>
        </div>
        <button type="submit" className={buttonClass}>Tính khoảng cách</button>
        {distanceError && <p role="alert" className="text-sm text-rose-700">{distanceError}</p>}
        <div aria-live="polite">
          {distance && (
            <div className="space-y-3 rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <dt className="text-sm text-stone-600">Tổng số ngày</dt>
                  <dd className="mt-1 text-lg font-bold text-stone-950">
                    {numberFormat.format(distance.days)} ngày
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-stone-600">Ngày làm việc</dt>
                  <dd className="mt-1 text-lg font-bold text-stone-950">{numberFormat.format(distance.workdays)} ngày</dd>
                </div>
                <div>
                  <dt className="text-sm text-stone-600">Theo tuần</dt>
                  <dd className="mt-1 text-lg font-bold text-stone-950">
                    {numberFormat.format(distance.weeks)} tuần {distance.weekRemainder} ngày
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-stone-600">Theo tháng lịch</dt>
                  <dd className="mt-1 text-lg font-bold text-stone-950">
                    {numberFormat.format(distance.months)} tháng {distance.monthRemainder} ngày
                  </dd>
                </div>
              </dl>
              <p className="text-sm text-stone-600">
                Khoảng cách tính từ mốc sớm hơn đến mốc muộn hơn, bỏ qua ngày đầu.
                Ngày làm việc tính từ thứ Hai đến thứ Sáu, kể cả ngày lễ. Nếu tháng đích thiếu ngày tương ứng, công cụ dùng ngày cuối tháng đó.
              </p>
            </div>
          )}
        </div>
      </form>

      <form
        noValidate
        className="space-y-4 border-t border-stone-200 pt-6"
        onSubmit={handleShift}
        onChange={() => {
          onStart();
          setShiftedDate(null);
          setShiftError("");
        }}
      >
        <h2 className="text-lg font-bold text-stone-950">Cộng hoặc trừ ngày</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <label className="col-span-2 min-w-0 sm:col-span-1">
            <span className={labelClass}>Ngày gốc</span>
            <input
              className={inputClass}
              type="date"
              name="base"
              defaultValue="2026-03-06"
              min={firstSupportedDate}
              max={lastSupportedDate}
              required
            />
          </label>
          <label className="min-w-0">
            <span className={labelClass}>Phép tính</span>
            <select className={inputClass} name="direction" defaultValue="add">
              <option value="add">Cộng</option>
              <option value="subtract">Trừ</option>
            </select>
          </label>
          <label className="min-w-0">
            <span className={labelClass}>Số ngày</span>
            <input className={inputClass} type="number" name="amount" defaultValue="5" min={0} step={1} required />
          </label>
        </div>
        <label className="flex cursor-pointer items-start gap-2 text-sm font-medium text-stone-700">
          <input className="mt-0.5 size-4 shrink-0 accent-[#9a462c]" name="workdays" type="checkbox" />
          Chỉ tính ngày làm việc (thứ Hai đến thứ Sáu)
        </label>
        <p className="text-sm text-stone-600">
          Bắt đầu đếm từ ngày kế tiếp khi cộng hoặc ngày liền trước khi trừ.
          Chế độ ngày làm việc vẫn tính ngày lễ rơi vào thứ Hai đến thứ Sáu.
        </p>
        <button type="submit" className={buttonClass}>Tính ngày kết quả</button>
        {shiftError && <p role="alert" className="text-sm text-rose-700">{shiftError}</p>}
        <div aria-live="polite">
          {shiftedDate && (
            <div className="rounded-2xl border border-[#e6d4ca] bg-[#f7f4ee] p-4">
              <p className="text-sm font-semibold text-[#7f3822]">Ngày kết quả</p>
              <p className="mt-1 text-xl font-bold text-stone-950">
                <time dateTime={shiftedDate.toISOString().slice(0, 10)}>
                  <span className="capitalize">{weekdayFormat.format(shiftedDate)}</span>
                  {", "}
                  {shiftedDate.toISOString().slice(0, 10).split("-").reverse().join("/")}
                </time>
              </p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
