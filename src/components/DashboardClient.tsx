"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  ExternalLink,
  Globe,
  Lock,
  MousePointerClick,
  Play,
  RefreshCw,
  RotateCcw,
  TrendingUp,
} from "lucide-react";
import type { AnalyticsSummary } from "@/lib/analytics-types";
import { CATEGORY_MAP, TOOL_CATEGORIES, type ToolCategoryId } from "@/lib/tool-types";
import { CategoryIcon } from "./CategoryIcon";

interface SitemapCheckItem {
  url: string;
  status: number;
  ok: boolean;
}

export function DashboardClient() {
  const [authState, setAuthState] = useState<{
    checked: boolean;
    protected: boolean;
    authorized: boolean;
  }>({ checked: false, protected: false, authorized: false });
  const [keyInput, setKeyInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<ToolCategoryId | "all">("all");
  const [sitemapChecks, setSitemapChecks] = useState<SitemapCheckItem[] | null>(null);
  const [checkingSitemap, setCheckingSitemap] = useState(false);

  const fetchSummaryData = useCallback(async () => {
    const res = await fetch("/api/analytics", { cache: "no-store" });
    return (await res.json()) as AnalyticsSummary;
  }, []);

  const loadSummary = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchSummaryData();
      setSummary(data);
    } finally {
      setLoading(false);
    }
  }, [fetchSummaryData]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/dashboard-auth", { cache: "no-store" })
      .then((res) => res.json() as Promise<{ protected: boolean; authorized: boolean }>)
      .then((auth) => {
        if (cancelled) return;
        setAuthState({
          checked: true,
          protected: auth.protected,
          authorized: auth.authorized,
        });
        if (auth.authorized) {
          return fetchSummaryData().then((data) => {
            if (!cancelled) setSummary(data);
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [fetchSummaryData]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/dashboard-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: keyInput }),
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setAuthError(data.error || "Mã quản trị không đúng.");
      return;
    }
    setKeyInput("");
    setAuthState((prev) => ({ ...prev, authorized: true }));
    await loadSummary();
  };

  const handleLogout = async () => {
    await fetch("/api/dashboard-auth", { method: "DELETE" });
    setAuthState((prev) => ({ ...prev, authorized: false }));
    setSummary(null);
  };

  const handleReset = async () => {
    await fetch("/api/analytics", { method: "DELETE" });
    await loadSummary();
  };

  const handleCheckSitemap = async () => {
    setCheckingSitemap(true);
    try {
      const res = await fetch("/sitemap.xml", { cache: "no-store" });
      const xml = await res.text();
      const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
      const results = await Promise.all(
        urls.map(async (rawUrl) => {
          try {
            const parsed = new URL(rawUrl);
            const checkRes = await fetch(parsed.pathname, { cache: "no-store" });
            return { url: parsed.pathname, status: checkRes.status, ok: checkRes.ok };
          } catch {
            return { url: rawUrl, status: 0, ok: false };
          }
        })
      );
      setSitemapChecks(results);
    } finally {
      setCheckingSitemap(false);
    }
  };

  const filteredTools = useMemo(() => {
    if (!summary) return [];
    const base =
      selectedCategory === "all"
        ? summary.tools
        : summary.tools.filter((t) => t.category === selectedCategory);
    return [...base].sort((a, b) => b.open - a.open || b.complete - a.complete);
  }, [summary, selectedCategory]);

  const filteredCategories = useMemo(() => {
    if (!summary) return [];
    const active = summary.categories.filter((c) => c.toolCount > 0);
    if (selectedCategory === "all") return active;
    return active.filter((c) => c.category === selectedCategory);
  }, [summary, selectedCategory]);

  const topGroup = useMemo(() => {
    if (!summary) return null;
    const withTraffic = summary.categories.filter((c) => c.open > 0);
    if (withTraffic.length === 0) return null;
    return [...withTraffic].sort(
      (a, b) => b.complete - a.complete || b.open - a.open
    )[0];
  }, [summary]);

  if (!authState.checked) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center text-sm text-stone-500">
        Đang kiểm tra quyền truy cập...
      </div>
    );
  }

  if (authState.protected && !authState.authorized) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <form
          onSubmit={(e) => void handleUnlock(e)}
          className="space-y-4 rounded-2xl border border-[#e6e1d6] bg-white p-6"
        >
          <div className="flex items-center gap-2 text-stone-900">
            <Lock className="h-5 w-5 text-[#9a462c]" />
            <h1 className="text-lg font-semibold">Khu vực quản trị nội bộ</h1>
          </div>
          <p className="text-xs text-stone-600">
            Nhập mã <code className="font-mono">DASHBOARD_KEY</code> để xem thống kê và kiểm tra
            sitemap.
          </p>
          <input
            type="password"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="Nhập mã quản trị..."
            className="w-full rounded-xl border border-[#dcd5c7] bg-[#faf8f4] px-3.5 py-2.5 text-sm focus:border-[#9a462c] focus:bg-white focus:outline-none"
          />
          {authError && <p className="text-xs font-medium text-[#a93730]">{authError}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#9a462c] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f3822]"
          >
            Mở khóa Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      {!authState.protected && (
        <div className="rounded-xl border border-[#e7d6b5] bg-[#fbf4e7] px-4 py-2.5 text-xs text-[#805517]">
          Mẹo bảo mật: Trang này đã ẩn khỏi menu công khai và chặn Google index (
          <code className="font-mono">noindex</code>). Để khóa thêm bằng mật khẩu, hãy đặt biến môi
          trường <code className="font-mono">DASHBOARD_KEY</code> trên Cloudflare Workers.
        </div>
      )}
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-stone-950">Dashboard Theo Dõi Công Cụ</h1>
          <p className="mt-1 text-sm text-stone-600">
            So sánh <strong>Lượt mở → Bắt đầu → Hoàn thành</strong> theo từng nhóm để chọn nhóm
            đáng mở rộng tiếp bằng Orca + Codex.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void loadSummary()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#dcd5c7] bg-white px-3.5 py-2 text-sm font-medium text-stone-700 hover:bg-[#f7f4ee]"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Làm mới</span>
          </button>
          <button
            type="button"
            onClick={() => void handleCheckSitemap()}
            disabled={checkingSitemap}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#e7cfc4] bg-[#f7ebe6] px-3.5 py-2 text-sm font-medium text-[#7b3f2b] hover:bg-[#f1ddd5] disabled:opacity-60"
          >
            <Globe className="h-4 w-4" />
            <span>{checkingSitemap ? "Đang kiểm tra..." : "Kiểm tra Sitemap"}</span>
          </button>
          <button
            type="button"
            onClick={() => void handleReset()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#dcd5c7] bg-white px-3.5 py-2 text-sm font-medium text-stone-600 hover:bg-[#fdf0ef] hover:text-[#a93730]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset số liệu</span>
          </button>
          {authState.protected && (
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#dcd5c7] bg-white px-3.5 py-2 text-sm font-medium text-stone-700 hover:bg-[#f7f4ee]"
            >
              <Lock className="h-4 w-4" />
              <span>Khóa lại</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
            selectedCategory === "all"
              ? "border-stone-900 bg-stone-900 text-white"
              : "border-[#dcd5c7] bg-white text-stone-700 hover:bg-[#f7f4ee]"
          }`}
        >
          Tất cả nhóm
        </button>
        {TOOL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              selectedCategory === cat.id
                ? "border-[#9a462c] bg-[#9a462c] text-white"
                : "border-[#dcd5c7] bg-white text-stone-700 hover:bg-[#f7f4ee]"
            }`}
          >
            <CategoryIcon category={cat.id} className="h-3.5 w-3.5" />
            <span>{cat.shortName}</span>
          </button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#e6e1d6] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500">
            <span>Tổng số công cụ</span>
            <Activity className="h-4 w-4 text-[#9a462c]" />
          </div>
          <div className="mt-2 text-3xl font-bold tabular-nums text-stone-950">
            {summary?.totalTools ?? "—"}
          </div>
          <p className="mt-1 text-xs text-stone-500 tabular-nums">
            {(summary?.totalTools ?? 0) + 1} URL trong sitemap.xml
          </p>
        </div>

        <div className="rounded-2xl border border-[#e6e1d6] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500">
            <span>Lượt mở (Open)</span>
            <MousePointerClick className="h-4 w-4 text-stone-600" />
          </div>
          <div className="mt-2 text-3xl font-bold tabular-nums text-stone-950">
            {summary?.totals.open ?? 0}
          </div>
          <p className="mt-1 text-xs text-stone-500">Tổng lượt truy cập trang công cụ</p>
        </div>

        <div className="rounded-2xl border border-[#e6e1d6] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500">
            <span>Lượt bắt đầu (Start)</span>
            <Play className="h-4 w-4 text-[#92580a]" />
          </div>
          <div className="mt-2 text-3xl font-bold tabular-nums text-stone-950">
            {summary?.totals.start ?? 0}
          </div>
          <p className="mt-1 text-xs text-stone-500 tabular-nums">
            Tỷ lệ tương tác: {summary?.totals.startRate ?? 0}%
          </p>
        </div>

        <div className="rounded-2xl border border-[#e6e1d6] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500">
            <span>Hoàn thành (Complete)</span>
            <CheckCircle2 className="h-4 w-4 text-[#2d6a4f]" />
          </div>
          <div className="mt-2 text-3xl font-bold tabular-nums text-[#2d6a4f]">
            {summary?.totals.complete ?? 0}
          </div>
          <p className="mt-1 text-xs text-stone-500 tabular-nums">
            Tỷ lệ dùng xong: {summary?.totals.completeRate ?? 0}%
          </p>
        </div>
      </div>

      {/* Insight banner */}
      {topGroup && (
        <div className="flex items-start gap-3 rounded-2xl border border-[#c8ded1] bg-[#ebf3ee] p-4 text-sm text-[#234d39]">
          <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-[#2d6a4f]" />
          <div>
            <strong>Nhóm nổi bật nhất hiện tại: {topGroup.categoryName}</strong> —{" "}
            {topGroup.open} lượt mở, {topGroup.start} lượt bắt đầu, {topGroup.complete} lượt
            hoàn thành ({topGroup.completeRate}%). Bạn có thể ưu tiên giao Codex mở rộng thêm
            các công cụ cùng nhóm này trong <code className="font-mono text-xs">BACKLOG.md</code>.
          </div>
        </div>
      )}

      {/* Sitemap Verification Results */}
      {sitemapChecks && (
        <div className="rounded-2xl border border-[#e6e1d6] bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold text-stone-900">
              Kết quả kiểm tra Sitemap ({sitemapChecks.filter((i) => i.ok).length}/
              {sitemapChecks.length} URL OK)
            </h2>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#9a462c] hover:underline"
            >
              Mở sitemap.xml <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {sitemapChecks.map((item) => (
              <div
                key={item.url}
                className="flex items-center justify-between rounded-xl border border-[#e6e1d6] px-3 py-2 text-xs"
              >
                <span className="truncate font-mono text-stone-700">{item.url}</span>
                <span
                  className={`ml-2 shrink-0 rounded-full px-2 py-0.5 font-semibold tabular-nums ${
                    item.ok
                      ? "bg-[#ebf3ee] text-[#2c5e46]"
                      : "bg-[#fdf0ef] text-[#a93730]"
                  }`}
                >
                  {item.status || "ERR"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Group Comparison */}
      <section className="rounded-2xl border border-[#e6e1d6] bg-white p-5">
        <h2 className="mb-4 text-base font-semibold text-stone-900">So sánh theo nhóm công cụ</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#e6e1d6] text-xs uppercase text-stone-500">
                <th className="py-2.5 pr-4">Nhóm</th>
                <th className="px-3 py-2.5 text-right">Số tool</th>
                <th className="px-3 py-2.5 text-right">Lượt mở</th>
                <th className="px-3 py-2.5 text-right">Bắt đầu</th>
                <th className="px-3 py-2.5 text-right">Hoàn thành</th>
                <th className="pl-3 py-2.5 text-right">Tỷ lệ xong</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0ece3]">
              {filteredCategories.map((cat) => (
                <tr key={cat.category} className="hover:bg-[#faf8f4]">
                  <td className="py-3 pr-4 font-medium text-stone-900">
                    <span className="inline-flex items-center gap-2">
                      <CategoryIcon category={cat.category} className="h-4 w-4 text-stone-500" />
                      {cat.categoryName}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-stone-600">{cat.toolCount}</td>
                  <td className="px-3 py-3 text-right font-semibold tabular-nums text-stone-900">{cat.open}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-[#92580a]">{cat.start}</td>
                  <td className="px-3 py-3 text-right font-semibold tabular-nums text-[#2d6a4f]">
                    {cat.complete}
                  </td>
                  <td className="pl-3 py-3 text-right tabular-nums text-stone-600">{cat.completeRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Per-Tool Table */}
      <section className="rounded-2xl border border-[#e6e1d6] bg-white p-5">
        <h2 className="mb-4 text-base font-semibold text-stone-900">
          Chi tiết từng công cụ ({filteredTools.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#e6e1d6] text-xs uppercase text-stone-500">
                <th className="py-2.5 pr-4">Công cụ</th>
                <th className="px-3 py-2.5">Nhóm</th>
                <th className="px-3 py-2.5 text-right">Mở</th>
                <th className="px-3 py-2.5 text-right">Bắt đầu</th>
                <th className="px-3 py-2.5 text-right">Hoàn thành</th>
                <th className="pl-3 py-2.5 text-right">Tỷ lệ xong</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0ece3]">
              {filteredTools.map((tool) => (
                <tr key={tool.slug} className="hover:bg-[#faf8f4]">
                  <td className="py-3 pr-4">
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="font-semibold text-[#9a462c] hover:underline"
                    >
                      {tool.name}
                    </Link>
                    <div className="font-mono text-xs text-stone-400">/tools/{tool.slug}</div>
                  </td>
                  <td className="px-3 py-3 text-stone-600">
                    {CATEGORY_MAP[tool.category]?.shortName ?? tool.category}
                  </td>
                  <td className="px-3 py-3 text-right font-semibold tabular-nums text-stone-900">
                    {tool.open}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-[#92580a]">{tool.start}</td>
                  <td className="px-3 py-3 text-right font-semibold tabular-nums text-[#2d6a4f]">
                    {tool.complete}
                  </td>
                  <td className="pl-3 py-3 text-right tabular-nums text-stone-600">{tool.completeRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
