"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, Plus, Trash2, Upload } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

type LetterGrade = "A+" | "A" | "B+" | "B" | "C+" | "C" | "D+" | "D" | "F";
type Course = { id: string; name: string; credits: string; score: string; letter: LetterGrade | "" };

const GRADE_POINTS: Record<LetterGrade, number> = {
  "A+": 4, A: 4, "B+": 3.5, B: 3, "C+": 2.5, C: 2, "D+": 1.5, D: 1, F: 0,
};
const LETTER_SCORE: Record<LetterGrade, number> = {
  "A+": 10, A: 9, "B+": 8.5, B: 8, "C+": 7, C: 6.5, "D+": 5.5, D: 5, F: 0,
};
const STORAGE_KEY = "viettools-gpa-grade-calc-v1";
const newCourse = (): Course => ({ id: `${Date.now()}-${Math.random()}`, name: "", credits: "3", score: "", letter: "" });
const SAMPLE: Course[] = [
  { id: "sample-1", name: "Toán cao cấp", credits: "3", score: "8.2", letter: "" },
  { id: "sample-2", name: "Kinh tế vi mô", credits: "3", score: "", letter: "B+" },
  { id: "sample-3", name: "Tin học đại cương", credits: "2", score: "9.1", letter: "" },
  { id: "sample-4", name: "Tiếng Anh", credits: "3", score: "", letter: "A" },
];

const inputClass = "w-full rounded-xl border border-[#dcd5c7] bg-white px-3 py-2.5 text-sm text-stone-950 outline-none transition-colors focus:border-[#9a462c] focus:ring-3 focus:ring-[#9a462c]/15";
const labelClass = "mb-1.5 block text-xs font-semibold text-stone-600";
const fmt = (value: number) => Number.isFinite(value) ? value.toFixed(2) : "0.00";

export default function GpaGradeCalcTool({ onStart, onComplete }: ToolProps) {
  const [courses, setCourses] = useState<Course[]>(SAMPLE);
  const [loaded, setLoaded] = useState(false);
  const [creditsDone, setCreditsDone] = useState("60");
  const [currentGpa, setCurrentGpa] = useState("3.10");
  const [targetGpa, setTargetGpa] = useState("3.40");
  const [nextCredits, setNextCredits] = useState("15");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let restored: Course[] | null = null;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Course[];
        if (Array.isArray(parsed)) restored = parsed;
      }
    } catch { /* Ignore invalid or unavailable local storage. */ }
    Promise.resolve().then(() => {
      if (restored) setCourses(restored);
      setLoaded(true);
    });
  }, []);

  const results = useMemo(() => {
    let credits = 0;
    let quality4 = 0;
    let quality10 = 0;
    for (const course of courses) {
      const c = Number(course.credits);
      const score = course.letter ? LETTER_SCORE[course.letter] : Number(course.score);
      const point = course.letter ? GRADE_POINTS[course.letter] : score >= 8.5 ? 4 : score >= 8 ? 3.5 : score >= 7 ? 3 : score >= 6.5 ? 2.5 : score >= 5.5 ? 2 : score >= 5 ? 1.5 : score >= 4 ? 1 : 0;
      if (Number.isFinite(c) && c > 0 && Number.isFinite(score) && score >= 0 && score <= 10) {
        credits += c;
        quality4 += point * c;
        quality10 += score * c;
      }
    }
    const gpa4 = credits ? quality4 / credits : 0;
    const average10 = credits ? quality10 / credits : 0;
    const standing = gpa4 >= 3.6 ? "Xuất sắc" : gpa4 >= 3.2 ? "Giỏi" : gpa4 >= 2.5 ? "Khá" : gpa4 >= 2 ? "Trung bình" : "Chưa đạt mức Trung bình";
    return { credits, gpa4, average10, standing };
  }, [courses]);

  const goal = useMemo(() => {
    const done = Number(creditsDone);
    const current = Number(currentGpa);
    const target = Number(targetGpa);
    const next = Number(nextCredits);
    if (![done, current, target, next].every(Number.isFinite) || done < 0 || current < 0 || current > 4 || target < 0 || target > 4 || next <= 0) return null;
    return (target * (done + next) - current * done) / next;
  }, [creditsDone, currentGpa, targetGpa, nextCredits]);

  useEffect(() => {
    if (loaded) onComplete();
  }, [loaded, courses, onComplete]);

  const updateCourse = (id: string, patch: Partial<Course>) => {
    onStart();
    setCourses((items) => items.map((course) => course.id === id ? { ...course, ...patch } : course));
  };
  const addCourse = () => { onStart(); setCourses((items) => [...items, newCourse()]); };
  const loadSample = () => { onStart(); setCourses(SAMPLE.map((course) => ({ ...course, id: `${course.id}-${Date.now()}` }))); setNotice("Đã nạp dữ liệu mẫu sinh viên."); onComplete(); };
  const saveQuick = () => {
    onStart();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(courses)); setNotice("Đã lưu bảng điểm trên trình duyệt này."); onComplete(); }
    catch { setNotice("Trình duyệt không cho phép lưu dữ liệu."); }
  };
  const downloadData = () => {
    onStart();
    const blob = new Blob([JSON.stringify(courses, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "bang-diem-gpa.json"; link.click(); URL.revokeObjectURL(url); onComplete();
  };
  const uploadData = async (file?: File) => {
    if (!file) return;
    onStart();
    try {
      const parsed = JSON.parse(await file.text()) as Course[];
      if (!Array.isArray(parsed) || !parsed.every((item) => item && typeof item.name === "string" && typeof item.credits === "string")) throw new Error("invalid");
      setCourses(parsed.map((item) => ({ ...item, id: `${Date.now()}-${Math.random()}` }))); setNotice("Đã tải bảng điểm từ tệp."); onComplete();
    } catch { setNotice("Tệp JSON không đúng định dạng bảng điểm."); }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#e6e1d6] bg-white p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="text-lg font-bold text-stone-950">Danh sách môn học</h2><p className="mt-1 text-sm text-stone-500">Nhập điểm hệ 10 hoặc chọn điểm chữ cho từng môn.</p></div>
          <button type="button" onClick={loadSample} className="rounded-xl border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Dữ liệu mẫu sinh viên</button>
        </div>
        <div className="space-y-3">
          {courses.map((course, index) => (
            <div key={course.id} className="grid gap-3 rounded-xl border border-[#e6e1d6] bg-[#faf8f4] p-3 sm:grid-cols-[minmax(130px,1.5fr)_90px_120px_110px_40px] sm:items-end">
              <div><label className={labelClass}>Tên môn học</label><input className={inputClass} value={course.name} placeholder={`Môn học ${index + 1}`} onChange={(e) => updateCourse(course.id, { name: e.target.value })} /></div>
              <div><label className={labelClass}>Tín chỉ</label><input className={`${inputClass} tabular-nums`} type="number" min="0" step="0.5" value={course.credits} onChange={(e) => updateCourse(course.id, { credits: e.target.value })} /></div>
              <div><label className={labelClass}>Điểm hệ 10</label><input className={`${inputClass} tabular-nums`} type="number" min="0" max="10" step="0.1" value={course.letter ? "" : course.score} placeholder="0–10" onChange={(e) => updateCourse(course.id, { score: e.target.value, letter: "" })} /></div>
              <div><label className={labelClass}>Hoặc điểm chữ</label><select className={inputClass} value={course.letter} onChange={(e) => updateCourse(course.id, { letter: e.target.value as LetterGrade | "" })}><option value="">Chọn điểm</option>{Object.keys(GRADE_POINTS).map((grade) => <option key={grade} value={grade}>{grade}</option>)}</select></div>
              <button type="button" aria-label={`Xóa môn ${index + 1}`} onClick={() => { onStart(); setCourses((items) => items.filter((item) => item.id !== course.id)); }} className="flex h-10 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-[#fdf0ef] hover:text-[#a93730]"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={addCourse} className="inline-flex items-center gap-1.5 rounded-xl bg-[#9a462c] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]"><Plus className="h-4 w-4" />Thêm môn học</button>
          <button type="button" onClick={saveQuick} className="rounded-xl border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]">Lưu nhanh</button>
          <button type="button" onClick={downloadData} className="inline-flex items-center gap-1.5 rounded-xl border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"><Download className="h-4 w-4" />Tải dữ liệu</button>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#dcd5c7] bg-white px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:border-[#cfa899] hover:bg-[#f7ebe6]/40 hover:text-[#9a462c]"><Upload className="h-4 w-4" />Tải dữ liệu lên<input type="file" accept="application/json,.json" className="hidden" onChange={(e) => { void uploadData(e.target.files?.[0]); e.currentTarget.value = ""; }} /></label>
        </div>
        {notice && <p role="status" className="mt-3 text-sm font-medium text-[#2c5e46]">{notice}</p>}
      </section>

      <section aria-live="polite" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "GPA hệ 4", value: fmt(results.gpa4), detail: "Thang điểm 4", highlight: true },
          { label: "Điểm trung bình hệ 10", value: fmt(results.average10), detail: "Thang điểm 10", highlight: false },
          { label: "Tổng số tín chỉ", value: fmt(results.credits), detail: "Tín chỉ hợp lệ", highlight: false },
          { label: "Xếp loại học lực", value: results.standing, detail: "Theo GPA hệ 4", highlight: false },
        ].map((item) => <div key={item.label} className={`rounded-2xl border p-4 ${item.highlight ? "border-[#e7cfc4] bg-[#f7ebe6]/60" : "border-[#e6e1d6] bg-[#f7f4ee]"}`}><p className={`text-xs font-semibold ${item.highlight ? "text-[#7b3f2b]" : "text-stone-600"}`}>{item.label}</p><p className="mt-2 text-2xl font-bold tracking-tight text-stone-950 tabular-nums">{item.value}</p><p className="mt-1 text-xs text-stone-500">{item.detail}</p></div>)}
      </section>

      <section className="rounded-2xl border border-[#e6dccb] bg-[#f7f3ea] p-4 sm:p-5">
        <div className="mb-4"><h2 className="text-lg font-bold text-stone-950">Tính GPA mục tiêu</h2><p className="mt-1 text-sm text-stone-600">Ước tính GPA trung bình cần đạt trong kỳ tới để chạm mục tiêu tích lũy.</p></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[["Số tín chỉ đã tích lũy", creditsDone, setCreditsDone, "0"], ["GPA hiện tại (hệ 4)", currentGpa, setCurrentGpa, "Ví dụ 3.10"], ["GPA mục tiêu", targetGpa, setTargetGpa, "Ví dụ 3.40"], ["Tín chỉ kỳ tới", nextCredits, setNextCredits, "Ví dụ 15"]].map(([label, value, setter, placeholder]) => <label key={label as string}><span className={labelClass}>{label as string}</span><input className={`${inputClass} tabular-nums`} type="number" min="0" step="0.01" value={value as string} placeholder={placeholder as string} onChange={(e) => { onStart(); (setter as (value: string) => void)(e.target.value); }} /></label>)}
        </div>
        <div className="mt-4 rounded-xl border border-[#e6e1d6] bg-white p-4">
          {!goal && <p className="text-sm text-stone-500">Nhập các giá trị hợp lệ để xem kết quả.</p>}
          {goal !== null && <><p className="text-sm text-stone-600">GPA kỳ tới cần đạt (thang 4)</p><p className="mt-1 text-3xl font-bold text-[#9a462c] tabular-nums">{fmt(goal)}</p><p className="mt-1 text-sm text-stone-600">{goal > 4 ? "Mục tiêu này chưa thể đạt trong một kỳ với thang GPA tối đa 4.0." : goal < 0 ? "Bạn đã vượt mục tiêu theo dữ liệu hiện tại." : "Đây là mức GPA trung bình cần đạt trong kỳ tới."}</p></>}
        </div>
      </section>
      <p className="text-xs leading-relaxed text-stone-500">Bảng quy đổi điểm chữ và ngưỡng xếp loại mang tính tham khảo; hãy đối chiếu quy chế đào tạo của trường bạn.</p>
    </div>
  );
}
