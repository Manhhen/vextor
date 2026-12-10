"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpDown, ArrowUpRight, ChevronDown, Clock, LayoutGrid } from "lucide-react";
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
const categoryChoices = [
  { id: "all", shortName: "Tất cả công cụ" } as const,
  ...TOOL_CATEGORIES,
];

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

  const activeCategory = selectedCategory === "all" ? null : CATEGORY_MAP[selectedCategory];
  const heading = query.trim() ? "Kết quả tìm kiếm" : activeCategory?.name ?? "Tất cả công cụ";

  return (
    <div className="mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 lg:px-12">
      <CatalogHero toolCount={tools.length} query={query} onQueryChange={setQuery} searchRef={searchRef} />

      {recentTools.length > 0 && !query.trim() && !activeCategory && (
        <section aria-labelledby="recent-tools-title" className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-t border-[#d9d4c9] py-3">
          <h2 id="recent-tools-title" className="inline-flex items-center gap-2 text-sm font-semibold">
            <Clock aria-hidden="true" size={15} /> Mở gần đây
          </h2>
          {recentTools.map((tool) => (
            <Link key={tool.slug} href={`/tools/${tool.slug}`} className="py-1 text-sm text-stone-600 underline decoration-[#c5bdb2] underline-offset-4 hover:text-[#a4371c]">
              {tool.name}
            </Link>
          ))}
        </section>
      )}

      <section id="thu-vien" tabIndex={-1} aria-labelledby="library-heading" className="grid scroll-mt-24 gap-5 border-t border-[#a49e91] pt-6 focus:outline-none sm:pt-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10 xl:gap-14">
        <aside aria-label="Danh mục công cụ" className="min-w-0">
          <div className="hidden lg:block">
            <h2 className="mb-4 flex min-h-9 items-center text-xs font-semibold uppercase tracking-[0.12em] text-stone-600">
              Danh mục
            </h2>
            <div role="group" aria-label="Lọc theo danh mục" className="flex flex-col gap-0.5">
              {categoryChoices.map(({ id, shortName }) => {
                const active = selectedCategory === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(id)}
                    className={`flex min-h-11 w-full items-center gap-3 rounded-md px-3.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c] ${active ? "bg-[#ede3d7] font-semibold text-[#853b21]" : "text-stone-700 hover:bg-[#f0ece3]"}`}
                  >
                    {id === "all" ? <LayoutGrid aria-hidden="true" size={17} /> : <CategoryIcon category={id} className="size-[17px]" />}
                    <span className="flex-1">{shortName}</span>
                    <span className="font-mono text-xs tabular-nums">{countsByCategory[id]}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <label className="flex items-center gap-3 text-sm font-semibold text-stone-700 lg:hidden">
            Danh mục
            <span className="relative min-w-0 flex-1">
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value as ToolCategoryId | "all")}
                className="min-h-11 w-full appearance-none rounded-md border border-[#c9c2b7] bg-[#fffdf9] py-2 pr-9 pl-3 text-base font-medium text-stone-900 focus-visible:outline-2 focus-visible:outline-[#a4371c]"
              >
                {categoryChoices.map(({ id, shortName }) => (
                  <option key={id} value={id}>{id === "all" ? "Tất cả" : shortName} ({countsByCategory[id]})</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" size={15} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2" />
            </span>
          </label>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#cec8bc] pb-3">
            <div className="flex min-w-0 items-baseline gap-2.5">
              <h2 id="library-heading" className="font-display text-[1.7rem] leading-tight tracking-[-0.035em] sm:text-[2rem]">{heading}</h2>
              <span className="font-mono text-xs text-stone-600" aria-live="polite" aria-atomic="true">
                <span className="sr-only">Số công cụ phù hợp </span>{filteredTools.length}
              </span>
            </div>
            <label className="relative inline-flex items-center text-xs font-medium text-stone-700">
              <span className="sr-only">Sắp xếp công cụ</span>
              <ArrowUpDown aria-hidden="true" size={14} className="pointer-events-none absolute left-0" />
              <select
                value={sortMode}
                onChange={(event) => setSortMode(event.target.value as "popular" | "name")}
                className="min-h-11 appearance-none rounded bg-transparent pr-5 pl-5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c]"
              >
                <option value="popular">Phổ biến</option>
                <option value="name">Tên A–Z</option>
              </select>
              <ChevronDown aria-hidden="true" size={13} className="pointer-events-none absolute right-0" />
            </label>
          </div>
          {activeCategory && (
            <Link
              href={`/nhom/${activeCategory.id}`}
              className="mt-3 inline-flex items-center gap-1.5 py-1 text-sm text-[#a4371c] underline decoration-[#d4b0a1] underline-offset-4 hover:decoration-current"
            >
              Xem nhóm {activeCategory.shortName} <ArrowRight aria-hidden="true" size={14} />
            </Link>
          )}
          {filteredTools.length > 0 ? (
            <ul className="grid gap-x-7 sm:grid-cols-2 lg:gap-x-8">
              {filteredTools.map((tool) => (
                <li key={tool.slug} className="min-w-0 border-b border-[#dcd7cd]">
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="group flex h-full items-start gap-3.5 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4371c] sm:py-6"
                  >
                    <span aria-hidden="true" className={`mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg ${CATEGORY_MAP[tool.category].accentClass}`}>
                      <CategoryIcon category={tool.category} className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base leading-snug font-semibold tracking-[-0.02em] text-stone-950 group-hover:text-[#a4371c] sm:text-[1.06rem]">{tool.name}</h3>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-[1.55] text-stone-600">{tool.shortDesc}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" size={15} className="mt-1 shrink-0 text-stone-500 group-hover:text-[#a4371c]" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-12">
              <h3 className="font-display text-xl text-stone-950">Chưa tìm thấy công cụ phù hợp</h3>
              {query.trim() && <p className="mt-2 break-words text-sm text-stone-600">Thử thay “{query.trim()}” bằng một từ khóa khác.</p>}
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("all");
                }}
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#a4371c] underline underline-offset-4"
              >
                Xem tất cả công cụ <ArrowRight aria-hidden="true" size={14} />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
