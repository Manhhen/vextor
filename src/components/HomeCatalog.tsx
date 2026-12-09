"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  Clock,
  Flame,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { AnalyticsSummary, ToolStats } from "@/lib/analytics-types";
import {
  CATEGORY_MAP,
  TOOL_CATEGORIES,
  type ToolCategoryId,
  type ToolMeta,
} from "@/lib/tool-types";
import { CategoryIcon } from "./CategoryIcon";

const RECENT_STORAGE_KEY = "viettools_recent_slugs";

function normalizeVietnamese(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

const EMPTY_RECENT: string[] = [];
let cachedRawRecent: string | null = null;
let cachedParsedRecent: string[] = EMPTY_RECENT;

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getRecentSnapshot(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY);
    if (raw === cachedRawRecent) return cachedParsedRecent;
    cachedRawRecent = raw;
    if (!raw) {
      cachedParsedRecent = EMPTY_RECENT;
      return cachedParsedRecent;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedParsedRecent = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string").slice(0, 4)
      : EMPTY_RECENT;
    return cachedParsedRecent;
  } catch {
    return EMPTY_RECENT;
  }
}

function getServerRecentSnapshot(): string[] {
  return EMPTY_RECENT;
}

function getUsageScore(stat?: ToolStats): number {
  if (!stat) return 0;
  return stat.complete * 3 + stat.start * 2 + stat.open;
}

export function HomeCatalog({ tools }: { tools: ToolMeta[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ToolCategoryId | "all">("all");
  const [sortMode, setSortMode] = useState<"popular" | "name">("popular");
  const [statsBySlug, setStatsBySlug] = useState<Record<string, ToolStats>>({});
  const recentSlugs = useSyncExternalStore(
    subscribeStorage,
    getRecentSnapshot,
    getServerRecentSnapshot
  );
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/analytics", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AnalyticsSummary | null) => {
        if (!cancelled && data && Array.isArray(data.tools)) {
          setStatsBySlug(Object.fromEntries(data.tools.map((item) => [item.slug, item])));
        }
      })
      .catch(() => {
        // Ignore non-critical popularity fetch failures
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = { all: tools.length };
    for (const cat of TOOL_CATEGORIES) {
      counts[cat.id] = 0;
    }
    for (const tool of tools) {
      counts[tool.category] = (counts[tool.category] ?? 0) + 1;
    }
    return counts;
  }, [tools]);

  const topPopularRank = useMemo(() => {
    const ranked = tools
      .map((tool) => ({ slug: tool.slug, score: getUsageScore(statsBySlug[tool.slug]) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    return Object.fromEntries(ranked.map((item, idx) => [item.slug, idx + 1])) as Record<
      string,
      number
    >;
  }, [tools, statsBySlug]);

  const filteredTools = useMemo(() => {
    const q = normalizeVietnamese(query);
    const matching = tools.filter((tool) => {
      if (selectedCategory !== "all" && tool.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = normalizeVietnamese(
        [tool.name, tool.shortDesc, CATEGORY_MAP[tool.category]?.name ?? "", ...tool.keywords].join(
          " "
        )
      );
      return haystack.includes(q);
    });

    if (sortMode === "name") {
      return [...matching].sort((a, b) => a.name.localeCompare(b.name, "vi"));
    }

    const badgeWeight = (badge?: ToolMeta["badge"]) =>
      badge === "Phổ biến" ? 2 : badge === "Nổi bật" ? 1 : 0;

    return [...matching].sort((a, b) => {
      const scoreDiff = getUsageScore(statsBySlug[b.slug]) - getUsageScore(statsBySlug[a.slug]);
      if (scoreDiff !== 0) return scoreDiff;
      const openDiff = (statsBySlug[b.slug]?.open ?? 0) - (statsBySlug[a.slug]?.open ?? 0);
      if (openDiff !== 0) return openDiff;
      return badgeWeight(b.badge) - badgeWeight(a.badge);
    });
  }, [tools, query, selectedCategory, sortMode, statsBySlug]);

  const recentTools = useMemo(() => {
    const map = new Map(tools.map((t) => [t.slug, t]));
    return recentSlugs.map((slug) => map.get(slug)).filter((t): t is ToolMeta => Boolean(t));
  }, [tools, recentSlugs]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      {/* Hero + Search */}
      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Vextor Tools · Bộ công cụ trực tuyến miễn phí</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Vextor — Cần công cụ gì, mở là dùng ngay
          </h1>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            Kho tiện ích trực tuyến miễn phí tại Vextor: quy đổi ngoại tệ, đổi lịch âm dương, chuẩn
            hóa Excel, tạo VietQR hàng loạt, xử lý ảnh, PDF và tính toán bán hàng ngay trên trình
            duyệt.
          </p>

          <div className="relative mt-6">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm công cụ... (vd: ngoại tệ, âm dương, bỏ dấu, tiktok, pdf) — nhấn / để tìm"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pr-11 pl-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:outline-none sm:text-base"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Recently used */}
      {recentTools.length > 0 && !query && selectedCategory === "all" && (
        <section className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Clock className="h-4 w-4 text-blue-600" />
            <span>Bạn vừa sử dụng</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {recentTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm transition hover:border-blue-300 hover:shadow-sm"
              >
                <div className="min-w-0 pr-2">
                  <div className="truncate font-semibold text-slate-900 group-hover:text-blue-700">
                    {tool.name}
                  </div>
                  <div className="truncate text-xs text-slate-500">
                    {CATEGORY_MAP[tool.category]?.shortName}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Category Filter + Hub Links */}
      <section className="mb-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              selectedCategory === "all"
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <span>Tất cả</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-xs ${
                selectedCategory === "all"
                  ? "bg-white/20 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {countsByCategory.all}
            </span>
          </button>

          {TOOL_CATEGORIES.map((cat) => {
            const count = countsByCategory[cat.id] ?? 0;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                  active
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <CategoryIcon category={cat.id} className="h-3.5 w-3.5" />
                <span>{cat.shortName}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-xs ${
                    active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
          </div>
        </div>
        {selectedCategory !== "all" && (
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
            <span>{CATEGORY_MAP[selectedCategory]?.description}</span>
            <Link
              href={`/nhom/${selectedCategory}`}
              className="ml-3 shrink-0 font-semibold text-blue-600 hover:underline"
            >
              Mở trang nhóm {CATEGORY_MAP[selectedCategory]?.shortName} →
            </Link>
          </div>
        )}
      </section>

      {/* Sort bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <Flame className="h-3.5 w-3.5 text-orange-500" />
          <span>
            {sortMode === "popular"
              ? "Đang tự động đưa công cụ được dùng nhiều lên đầu"
              : "Đang sắp xếp theo bảng chữ cái"}
          </span>
        </div>
        <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
          <button
            type="button"
            onClick={() => setSortMode("popular")}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-semibold transition ${
              sortMode === "popular"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Flame className="h-3 w-3" />
            <span>Dùng nhiều nhất</span>
          </button>
          <button
            type="button"
            onClick={() => setSortMode("name")}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-semibold transition ${
              sortMode === "name"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ArrowUpDown className="h-3 w-3" />
            <span>A–Z</span>
          </button>
        </div>
      </div>

      {/* Tool Grid */}
      {filteredTools.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-800">
            Chưa có công cụ phù hợp với &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Bạn có thể thử từ khóa khác hoặc thêm công cụ này từ danh sách{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">BACKLOG.md</code> bằng
            Orca + Codex.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Xem tất cả công cụ
          </button>
        </div>
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => {
            const cat = CATEGORY_MAP[tool.category];
            const stat = statsBySlug[tool.slug];
            const rank = topPopularRank[tool.slug];
            return (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                        cat?.accentClass ?? "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      <CategoryIcon category={tool.category} className="h-3.5 w-3.5" />
                      <span>{cat?.shortName ?? tool.category}</span>
                    </span>

                    {rank ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-orange-700">
                        <Flame className="h-3 w-3" />
                        <span>Top {rank} · {stat?.open ?? 0} lượt</span>
                      </span>
                    ) : stat && stat.open > 0 ? (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                        {stat.open} lượt dùng
                      </span>
                    ) : (
                      tool.badge && (
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                          {tool.badge}
                        </span>
                      )
                    )}
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-700">
                    {tool.name}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {tool.shortDesc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    {tool.clientOnly !== false && (
                      <>
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Xử lý tại trình duyệt</span>
                      </>
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-blue-600">
                    Mở công cụ
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </section>
      )}
    </div>
  );
}
