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
const UPSTASH_URL = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/$/, "");
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const REDIS_KEY = "viettools:analytics:v1";

function emptyData(): AnalyticsFileData {
  return {
    bySlug: {},
    updatedAt: new Date().toISOString(),
  };
}

async function readUpstashData(): Promise<AnalyticsFileData | null> {
  if (!UPSTASH_URL || !UPSTASH_TOKEN) return null;
  try {
    const res = await fetch(`${UPSTASH_URL}/get/${encodeURIComponent(REDIS_KEY)}`, {
      headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: string | null };
    if (!json.result) return emptyData();
    const parsed = JSON.parse(json.result) as AnalyticsFileData;
    return parsed && typeof parsed.bySlug === "object" ? parsed : emptyData();
  } catch {
    return null;
  }
}

async function writeUpstashData(data: AnalyticsFileData): Promise<boolean> {
  if (!UPSTASH_URL || !UPSTASH_TOKEN) return false;
  try {
    const res = await fetch(`${UPSTASH_URL}/set/${encodeURIComponent(REDIS_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${UPSTASH_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(JSON.stringify(data)),
    });
    return res.ok;
  } catch {
    return false;
  }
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

async function readStore(): Promise<AnalyticsFileData> {
  const remote = await readUpstashData();
  if (remote) return remote;
  return readAnalyticsFile();
}

async function writeStore(data: AnalyticsFileData): Promise<void> {
  const wroteRemote = await writeUpstashData(data);
  if (!wroteRemote) {
    writeAnalyticsFile(data);
  }
}

function pct(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

export async function recordAnalyticsEvent(
  slug: string,
  event: AnalyticsEventName
): Promise<void> {
  const data = await readStore();
  const current = data.bySlug[slug] ?? { open: 0, start: 0, complete: 0 };
  current[event] = (current[event] ?? 0) + 1;
  current.lastUsedAt = new Date().toISOString();
  data.bySlug[slug] = current;
  data.updatedAt = current.lastUsedAt;
  await writeStore(data);
}

export async function resetAnalyticsData(): Promise<void> {
  await writeStore(emptyData());
}

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  const data = await readStore();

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
