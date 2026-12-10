"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolProps } from "@/lib/tool-types";

type Sex = "male" | "female";

const ACTIVITY_LEVELS = [
  { label: "Ít vận động", detail: "Ít hoặc không tập luyện", factor: 1.2 },
  { label: "Vận động nhẹ", detail: "Tập nhẹ 1–3 ngày/tuần", factor: 1.375 },
  { label: "Vận động vừa", detail: "Tập vừa 3–5 ngày/tuần", factor: 1.55 },
  { label: "Vận động nhiều", detail: "Tập nặng 6–7 ngày/tuần", factor: 1.725 },
  { label: "Vận động rất nhiều", detail: "Lao động hoặc tập rất nặng", factor: 1.9 },
];

const numberFormat = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 });
const decimalFormat = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });

function Field({
  label,
  unit,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  unit: string;
  value: string;
  min: number;
  max: number;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-stone-700">{label}</span>
      <span className="flex items-center rounded-xl border border-[#dcd5c7] bg-white focus-within:border-[#9a462c] focus-within:ring-3 focus-within:ring-[#9a462c]/15">
        <input
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step="any"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-w-0 flex-1 rounded-l-xl px-4 py-3 text-base font-semibold text-stone-950 tabular-nums focus:outline-none"
          aria-label={`${label} (${unit})`}
        />
        <span className="px-4 text-sm text-stone-500">{unit}</span>
      </span>
    </label>
  );
}

export default function BmiTdeeCalculator({ onStart, onComplete }: ToolProps) {
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState("30");
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("70");
  const [activityIndex, setActivityIndex] = useState(2);

  const result = useMemo(() => {
    const ageValue = Number(age);
    const heightValue = Number(height);
    const weightValue = Number(weight);
    if (
      !Number.isFinite(ageValue) || ageValue < 1 || ageValue > 120 ||
      !Number.isFinite(heightValue) || heightValue < 80 || heightValue > 250 ||
      !Number.isFinite(weightValue) || weightValue < 20 || weightValue > 350
    ) return null;

    const heightMeters = heightValue / 100;
    const bmi = weightValue / (heightMeters * heightMeters);
    const bmr = 10 * weightValue + 6.25 * heightValue - 5 * ageValue + (sex === "male" ? 5 : -161);
    const tdee = bmr * ACTIVITY_LEVELS[activityIndex].factor;
    return {
      bmi,
      bmr,
      tdee,
      idealMin: 18.5 * heightMeters * heightMeters,
      idealMax: 22.9 * heightMeters * heightMeters,
    };
  }, [age, height, weight, sex, activityIndex]);

  useEffect(() => {
    if (result) onComplete();
  }, [result, onComplete]);

  const bmiClass = result
    ? result.bmi < 18.5
      ? "Thiếu cân"
      : result.bmi < 23
        ? "Bình thường"
        : result.bmi < 25
          ? "Thừa cân"
          : "Béo phì"
    : "";
  const whoClass = result
    ? result.bmi < 18.5
      ? "Thiếu cân"
      : result.bmi < 25
        ? "Bình thường"
        : result.bmi < 30
          ? "Thừa cân"
          : "Béo phì"
    : "";

  const setInput = (setter: (value: string) => void) => (value: string) => {
    onStart();
    setter(value);
  };

  const goals = result
    ? [
        { label: "Giảm cân nhẹ", adjustment: -300 },
        { label: "Giảm cân", adjustment: -500 },
        { label: "Giữ cân", adjustment: 0 },
        { label: "Tăng cân nhẹ", adjustment: 300 },
        { label: "Tăng cân", adjustment: 500 },
      ].map((goal) => {
        const calories = Math.max(0, Math.round(result.tdee + goal.adjustment));
        return {
          ...goal,
          calories,
          protein: Math.round((calories * 0.3) / 4),
          carbs: Math.round((calories * 0.45) / 4),
          fat: Math.round((calories * 0.25) / 9),
        };
      })
    : [];

  const applySample = () => {
    onStart();
    setSex("male");
    setAge("30");
    setHeight("170");
    setWeight("70");
    setActivityIndex(2);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e6e1d6] bg-[#f7f4ee] px-4 py-3">
        <div>
          <p className="text-sm font-bold text-stone-950">Thông tin của bạn</p>
          <p className="mt-0.5 text-xs text-stone-600">Kết quả cập nhật ngay khi bạn thay đổi dữ liệu.</p>
        </div>
        <button
          type="button"
          onClick={applySample}
          className="rounded-lg border border-[#dcd5c7] bg-white px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"
        >
          Dữ liệu mẫu
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-stone-700">Giới tính</span>
          <select
            value={sex}
            onChange={(event) => { onStart(); setSex(event.target.value as Sex); }}
            className="w-full rounded-xl border border-[#dcd5c7] bg-white px-4 py-3 text-sm font-medium text-stone-950 focus:border-[#9a462c] focus:ring-3 focus:ring-[#9a462c]/15 focus:outline-none"
          >
            <option value="male">Nam</option>
            <option value="female">Nữ</option>
          </select>
        </label>
        <Field label="Tuổi" unit="tuổi" value={age} min={1} max={120} onChange={setInput(setAge)} />
        <Field label="Chiều cao" unit="cm" value={height} min={80} max={250} onChange={setInput(setHeight)} />
        <Field label="Cân nặng" unit="kg" value={weight} min={20} max={350} onChange={setInput(setWeight)} />
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-semibold text-stone-700">Mức độ vận động</span>
        <select
          value={activityIndex}
          onChange={(event) => { onStart(); setActivityIndex(Number(event.target.value)); }}
          className="w-full rounded-xl border border-[#dcd5c7] bg-white px-4 py-3 text-sm text-stone-950 focus:border-[#9a462c] focus:ring-3 focus:ring-[#9a462c]/15 focus:outline-none"
        >
          {ACTIVITY_LEVELS.map((level, index) => (
            <option key={level.factor} value={index}>{level.label} · {level.detail}</option>
          ))}
        </select>
      </label>

      {result ? (
        <>
          <section aria-label="Kết quả BMI và calo" className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#e7cfc4] bg-[#f7ebe6]/60 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#7b3f2b]">Chỉ số BMI</p>
              <p className="mt-2 text-3xl font-bold text-stone-950 tabular-nums">{decimalFormat.format(result.bmi)}</p>
              <p className="mt-1 text-sm font-semibold text-[#9a462c]">{bmiClass} · Châu Á</p>
              <p className="mt-1 text-xs text-stone-600">WHO: {whoClass}</p>
            </div>
            <div className="rounded-2xl border border-[#e6e1d6] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">BMR · Chuyển hóa cơ bản</p>
              <p className="mt-2 text-3xl font-bold text-stone-950 tabular-nums">{numberFormat.format(result.bmr)}</p>
              <p className="mt-1 text-sm text-stone-600">kcal/ngày · Mifflin–St Jeor</p>
            </div>
            <div className="rounded-2xl border border-[#e6dccb] bg-[#f7f3ea] p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-stone-700">TDEE · Calo duy trì</p>
              <p className="mt-2 text-3xl font-bold text-stone-950 tabular-nums">{numberFormat.format(result.tdee)}</p>
              <p className="mt-1 text-sm text-stone-600">kcal/ngày với mức vận động đã chọn</p>
            </div>
          </section>

          <div className="rounded-xl border border-[#e6e1d6] bg-[#faf8f4] px-4 py-3 text-sm text-stone-700 tabular-nums">
            <span className="font-semibold text-stone-950">Khoảng cân nặng tham khảo:</span>{" "}
            {decimalFormat.format(result.idealMin)}–{decimalFormat.format(result.idealMax)} kg
            <span className="text-stone-500"> (BMI 18,5–22,9 theo ngưỡng Châu Á)</span>
          </div>

          <section>
            <div className="mb-3">
              <h2 className="text-base font-bold text-stone-950">Calo và macro theo mục tiêu</h2>
              <p className="mt-1 text-xs text-stone-500">Macro tham khảo: 30% protein · 45% carb · 25% fat.</p>
            </div>
            <div className="overflow-x-auto rounded-xl border border-[#e6e1d6] bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#f7f4ee] text-xs uppercase tracking-wide text-stone-600">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Mục tiêu</th>
                    <th className="px-4 py-3 text-right font-semibold">Calo/ngày</th>
                    <th className="px-4 py-3 text-right font-semibold">Protein</th>
                    <th className="px-4 py-3 text-right font-semibold">Carb</th>
                    <th className="px-4 py-3 text-right font-semibold">Fat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efebe2]">
                  {goals.map((goal) => (
                    <tr key={goal.label} className={goal.adjustment === 0 ? "bg-[#f7ebe6]/45" : "bg-white"}>
                      <th scope="row" className="px-4 py-3 font-semibold text-stone-900">{goal.label}</th>
                      <td className="px-4 py-3 text-right font-bold text-stone-950 tabular-nums">{numberFormat.format(goal.calories)} kcal</td>
                      <td className="px-4 py-3 text-right text-stone-700 tabular-nums">{goal.protein} g</td>
                      <td className="px-4 py-3 text-right text-stone-700 tabular-nums">{goal.carbs} g</td>
                      <td className="px-4 py-3 text-right text-stone-700 tabular-nums">{goal.fat} g</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <p className="text-xs leading-relaxed text-stone-500">
            Đây là ước tính tham khảo dựa trên công thức Mifflin–St Jeor và hệ số vận động. Nhu cầu thực tế có thể khác nhau; hãy điều chỉnh theo sức khỏe và tư vấn chuyên môn khi cần.
          </p>
        </>
      ) : (
        <div role="status" className="rounded-xl border border-[#e7d6b5] bg-[#fbf4e7] px-4 py-3 text-sm text-[#805517]">
          Vui lòng nhập tuổi từ 1–120, chiều cao từ 80–250 cm và cân nặng từ 20–350 kg để xem kết quả.
        </div>
      )}
    </div>
  );
}
