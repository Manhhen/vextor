"use client";

import { useState, type FormEvent } from "react";
import { Clipboard, RefreshCw } from "lucide-react";
import type { ToolProps } from "@/lib/tool-types";

const groups = [
  { label: "Chữ thường", characters: "abcdefghijklmnopqrstuvwxyz" },
  { label: "Chữ hoa", characters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  { label: "Chữ số", characters: "0123456789" },
  { label: "Ký hiệu", characters: "!@#$%^&*()-_=+[]{}:,.?" },
] as const;

type GroupLabel = (typeof groups)[number]["label"];

function createPassword(length: number, alphabets: string[]): string {
  const pool = alphabets.join("");
  const random = new Uint8Array(length);
  const cutoff = Math.floor(256 / pool.length) * pool.length;

  // Reject out-of-range bytes to keep each character equally likely.
  for (;;) {
    crypto.getRandomValues(random);
    let password = "";
    for (const byte of random) {
      if (byte < cutoff) password += pool[byte % pool.length];
    }
    while (password.length < length) {
      const byte = crypto.getRandomValues(new Uint8Array(1))[0];
      if (byte < cutoff) password += pool[byte % pool.length];
    }
    if (alphabets.every((alphabet) => [...password].some((character) => alphabet.includes(character)))) {
      return password;
    }
  }
}

export default function PasswordGenerator({ onStart, onComplete }: ToolProps) {
  const [length, setLength] = useState(20);
  const [selected, setSelected] = useState<GroupLabel[]>(groups.map((group) => group.label));
  const [excludeLookalikes, setExcludeLookalikes] = useState(false);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function editOptions() {
    onStart();
    setPassword("");
    setMessage("");
    setError("");
  }

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    editOptions();
    const alphabets = groups
      .filter(({ label }) => selected.includes(label))
      .map(({ characters }) => excludeLookalikes ? characters.replace(/[0O1lI]/g, "") : characters);

    if (alphabets.length === 0) {
      setError("Hãy chọn ít nhất một nhóm ký tự.");
      return;
    }
    try {
      setPassword(createPassword(length, alphabets));
      onComplete();
    } catch {
      setError("Trình duyệt này không tạo được số ngẫu nhiên. Hãy thử trên trình duyệt khác.");
    }
  }

  async function copy() {
    setMessage("");
    try {
      await navigator.clipboard.writeText(password);
      setMessage("Đã sao chép mật khẩu.");
      onComplete();
    } catch {
      setMessage("Không thể sao chép tự động. Hãy chọn và sao chép mật khẩu trực tiếp.");
    }
  }

  return (
    <form onSubmit={generate} className="space-y-5">
      <label className="block text-sm font-semibold text-stone-800">
        Độ dài <output className="ml-1 tabular-nums text-[#7f3822]">{length} ký tự</output>
        <input type="range" min={8} max={64} value={length}
          onChange={(event) => { editOptions(); setLength(Number(event.target.value)); }}
          className="mt-2 block w-full accent-[#9a462c]" />
      </label>
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-stone-800">Nhóm ký tự</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {groups.map(({ label }) => (
            <label key={label} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#e6e1d6] px-2.5 text-sm text-stone-800">
              <input type="checkbox" className="size-4 shrink-0 accent-[#9a462c]" checked={selected.includes(label)}
                onChange={(event) => {
                  editOptions();
                  setSelected(event.target.checked ? [...selected, label] : selected.filter((group) => group !== label));
                }} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-700">
        <input type="checkbox" className="size-4 shrink-0 accent-[#9a462c]" checked={excludeLookalikes}
          onChange={(event) => { editOptions(); setExcludeLookalikes(event.target.checked); }} />
        Bỏ ký tự dễ nhầm (0, O, 1, l, I)
      </label>
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#9a462c] px-4 text-sm font-semibold text-white hover:bg-[#7f3822]">
          <RefreshCw className="size-4" aria-hidden="true" />{password ? "Tạo mật khẩu mới" : "Tạo mật khẩu"}
        </button>
        <button type="button" onClick={() => void copy()} disabled={!password} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#dcd5c7] px-4 text-sm font-semibold text-stone-700 enabled:hover:bg-[#f7f4ee] disabled:opacity-50">
          <Clipboard className="size-4" aria-hidden="true" />Sao chép
        </button>
      </div>
      {password && (
        <label className="block text-sm font-semibold text-stone-800">
          Mật khẩu đã tạo
          <input readOnly value={password} autoComplete="off" spellCheck={false} onFocus={(event) => event.currentTarget.select()}
            className="mt-2 w-full rounded-xl border border-[#e6e1d6] bg-[#f7f4ee] px-3 py-2.5 font-mono text-base text-stone-950" />
        </label>
      )}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {message && <p role="status" className="text-sm text-stone-700">{message}</p>}
    </form>
  );
}
