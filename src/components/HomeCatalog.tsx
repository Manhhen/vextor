"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  ArrowUpRight,
  Clock,
  Flame,
} from "lucide-react";
import type { AnalyticsSummary, ToolStats } from "@/lib/analytics-types";
import {
  CATEGORY_MAP,
  TOOL_CATEGORIES,
  type ToolCategoryId,
  type ToolMeta,
} from "@/lib/tool-types";
import { CatalogHero } from "./CatalogHero";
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
    <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-2 text-stone-900 sm:px-8 lg:px-12">
      <CatalogHero
        toolCount={tools.length}
        query={query}
        onQueryChange={setQuery}
        searchRef={searchRef}
      />

      {recentTools.length > 0 && !query && selectedCategory === "all" && (
        <section className="mt-4" aria-labelledby="recent-tools-title">
          <div className="mb-2.5 flex items-center gap-2">
            <Clock aria-hidden="true" className="h-3.5 w-3.5 text-[#a4371c]" />
            <h2
              id="recent-tools-title"
              className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-500"
            >
              Mở gần đây
            </h2>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {recentTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group flex min-w-0 items-center justify-between rounded-xl border border-[#e6e1d6] bg-white px-3.5 py-2.5 text-sm transition-colors hover:border-[#cfa899] hover:bg-[#fdfbfa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c]"
              >
                <span className="min-w-0 pr-3">
                  <span className="block truncate font-medium text-stone-900 group-hover:text-[#a4371c]">
                    {tool.name}
                  </span>
                  <span className="block truncate text-xs text-stone-500">
                    {CATEGORY_MAP[tool.category]?.shortName}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#a4371c]"
                />
              </Link>
            ))}
          </div>
        </section>
      )}

      <section
        id="thu-vien"
        tabIndex={-1}
        className="mt-6 scroll-mt-24 border-t border-[#e6e1d6] pt-6 focus:outline-none"
        aria-label="Lọc công cụ theo danh mục"
      >
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Danh mục công cụ">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c] sm:text-sm sm:font-medium ${
                selectedCategory === "all"
                  ? "border-[#a4371c] bg-[#a4371c] text-white"
                  : "border-[#dcd5c7] bg-white text-stone-700 hover:border-stone-400 hover:bg-[#f2efe7]"
              }`}
            >
              <span>Tất cả</span>
              <span
                className={`tabular-nums ${
                  selectedCategory === "all" ? "text-[#f8dfd8]" : "text-stone-400"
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
                  aria-pressed={active}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c] sm:text-sm sm:font-medium ${
                    active
                      ? "border-[#a4371c] bg-[#a4371c] text-white"
                      : "border-[#dcd5c7] bg-white text-stone-700 hover:border-stone-400 hover:bg-[#f2efe7]"
                  }`}
                >
                  <CategoryIcon category={cat.id} className="h-3.5 w-3.5" />
                  <span>{cat.shortName}</span>
                  <span className={`tabular-nums ${active ? "text-[#f8dfd8]" : "text-stone-400"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
        </div>

        {selectedCategory !== "all" && (
          <div className="mt-2.5 flex flex-col gap-2 rounded-xl border border-[#e6e1d6] bg-white px-4 py-3 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between">
            <span>{CATEGORY_MAP[selectedCategory]?.description}</span>
            <Link
              href={`/nhom/${selectedCategory}`}
              className="shrink-0 font-medium text-[#a4371c] underline decoration-[#d6b3a6] underline-offset-4 hover:decoration-[#a4371c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c]"
            >
              Trang nhóm {CATEGORY_MAP[selectedCategory]?.shortName} →
            </Link>
          </div>
        )}
      </section>

      <section className="mt-5" aria-label="Danh sách công cụ">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e1d6] pb-3">
          <p className="text-sm text-stone-600" aria-live="polite">
            <span className="font-semibold tabular-nums text-stone-900">{filteredTools.length}</span>{" "}
            công cụ
            {query ? (
              <>
                {" "}
                cho <span className="font-medium text-stone-900">“{query}”</span>
              </>
            ) : selectedCategory !== "all" ? (
              <> trong {CATEGORY_MAP[selectedCategory]?.shortName}</>
            ) : null}
          </p>
          <div className="inline-flex shrink-0 rounded-lg border border-[#dcd5c7] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setSortMode("popular")}
              aria-pressed={sortMode === "popular"}
              className={`inline-flex min-h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a4371c] ${
                sortMode === "popular"
                  ? "bg-stone-900 text-white"
                  : "text-stone-600 hover:text-stone-950"
              }`}
            >
              <Flame aria-hidden="true" className="h-3.5 w-3.5" />
              Phổ biến
            </button>
            <button
              type="button"
              onClick={() => setSortMode("name")}
              aria-pressed={sortMode === "name"}
              className={`inline-flex min-h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a4371c] ${
                sortMode === "name"
                  ? "bg-stone-900 text-white"
                  : "text-stone-600 hover:text-stone-950"
              }`}
            >
              <ArrowUpDown aria-hidden="true" className="h-3.5 w-3.5" />
              A–Z
            </button>
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d5cec0] bg-[#f2efe7]/60 px-5 py-12 text-center sm:px-10">
            <p className="text-base font-semibold text-stone-900">
              Không tìm thấy công cụ phù hợp
            </p>
            <p className="mx-auto mt-1.5 max-w-md text-sm leading-6 text-stone-600">
              Thử từ khóa ngắn hơn hoặc chọn lại toàn bộ danh mục.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="mt-4 rounded-lg bg-[#a4371c] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#7f3822] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c]"
            >
              Xem tất cả
            </button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => {
              const cat = CATEGORY_MAP[tool.category];
              const stat = statsBySlug[tool.slug];
              const rank = topPopularRank[tool.slug];
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#e6e1d6] bg-white p-5 transition-colors hover:border-[#cfa899] hover:bg-[#fffefa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c]"
                >
                  <div>
                    <div className="mb-3.5 flex min-w-0 items-center justify-between gap-2">
                      <span className="inline-flex min-w-0 items-center gap-2 text-xs font-medium text-stone-500">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f2efe7] text-[#a4371c]">
                          <CategoryIcon category={tool.category} className="h-3.5 w-3.5" />
                        </span>
                        <span className="truncate">{cat?.shortName ?? tool.category}</span>
                      </span>
                      <div className="flex shrink-0 items-center gap-2">
                        {rank ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#f7ebe6] px-2.5 py-0.5 text-[11px] font-semibold text-[#7b3f2b] tabular-nums">
                            Top {rank} · {stat?.open ?? 0}
                          </span>
                        ) : stat && stat.open > 0 ? (
                          <span className="text-[11px] font-medium text-stone-400 tabular-nums">
                            {stat.open} lượt
                          </span>
                        ) : tool.badge ? (
                          <span className="rounded-full bg-[#f2efe7] px-2.5 py-0.5 text-[11px] font-medium text-stone-600">
                            {tool.badge}
                          </span>
                        ) : null}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 text-stone-300 transition-colors group-hover:text-[#a4371c]"
                        />
                      </div>
                    </div>
                    <h2 className="text-[17px] font-semibold leading-snug tracking-[-0.015em] text-stone-950 group-hover:text-[#a4371c]">
                      {tool.name}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-6 text-stone-600">
                      {tool.shortDesc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
