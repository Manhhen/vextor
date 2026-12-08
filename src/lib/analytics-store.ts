import fs from "node:fs";
import path from "node:path";
import type {
  AnalyticsCounts,
  AnalyticsEventName,
  AnalyticsSummary,
  CategoryStats,
  ToolStats,
} from "./analytics-types";
import { TOOL_METAS } from "./registry.generated";
import { TOOL_CATEGORIES } from "./tool-types";

interface StoredToolMetrics extends AnalyticsCounts {
  lastUsedAt?: string;
}

interface AnalyticsFileData {
  bySlug: Record<string, StoredToolMetrics>;
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "analytics.json");

function emptyData(): AnalyticsFileData {
  return {
    bySlug: {},
    updatedAt: new Date().toISOString(),
  };
}

function readAnalyticsFile(): AnalyticsFileData {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return emptyData();
    }
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as AnalyticsFileData;
    if (!parsed || typeof parsed.bySlug !== "object") {
      return emptyData();
    }
    return parsed;
  } catch {
    return emptyData();
  }
}

function writeAnalyticsFile(data: AnalyticsFileData): void {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Ignore write errors on read-only serverless file systems
  }
}

function pct(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

export function recordAnalyticsEvent(slug: string, event: AnalyticsEventName): void {
  const data = readAnalyticsFile();
  const current = data.bySlug[slug] ?? { open: 0, start: 0, complete: 0 };
  current[event] = (current[event] ?? 0) + 1;
  current.lastUsedAt = new Date().toISOString();
  data.bySlug[slug] = current;
  data.updatedAt = current.lastUsedAt;
  writeAnalyticsFile(data);
}

export function resetAnalyticsData(): void {
  writeAnalyticsFile(emptyData());
}

export function getAnalyticsSummary(): AnalyticsSummary {
  const data = readAnalyticsFile();

  const tools: ToolStats[] = TOOL_METAS.map((meta) => {
    const counts = data.bySlug[meta.slug] ?? { open: 0, start: 0, complete: 0 };
    return {
      slug: meta.slug,
      name: meta.name,
      category: meta.category,
      open: counts.open,
      start: counts.start,
      complete: counts.complete,
      startRate: pct(counts.start, counts.open),
      completeRate: pct(counts.complete, counts.open),
      lastUsedAt: counts.lastUsedAt,
    };
  });

  const categories: CategoryStats[] = TOOL_CATEGORIES.map((cat) => {
    const catTools = tools.filter((t) => t.category === cat.id);
    const open = catTools.reduce((sum, t) => sum + t.open, 0);
    const start = catTools.reduce((sum, t) => sum + t.start, 0);
    const complete = catTools.reduce((sum, t) => sum + t.complete, 0);

    return {
      category: cat.id,
      categoryName: cat.name,
      toolCount: catTools.length,
      open,
      start,
      complete,
      startRate: pct(start, open),
      completeRate: pct(complete, open),
    };
  });

  const totalOpen = tools.reduce((sum, t) => sum + t.open, 0);
  const totalStart = tools.reduce((sum, t) => sum + t.start, 0);
  const totalComplete = tools.reduce((sum, t) => sum + t.complete, 0);

  return {
    totalTools: TOOL_METAS.length,
    totals: {
      open: totalOpen,
      start: totalStart,
      complete: totalComplete,
      startRate: pct(totalStart, totalOpen),
      completeRate: pct(totalComplete, totalOpen),
    },
    categories,
    tools,
    updatedAt: data.updatedAt,
  };
}
