import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  getAnalyticsSummary,
  recordAnalyticsEvent,
  resetAnalyticsData,
} from "@/lib/analytics-store";
import type { AnalyticsEventName } from "@/lib/analytics-types";
import { TOOL_META_BY_SLUG } from "@/lib/registry.generated";

const VALID_EVENTS = new Set<AnalyticsEventName>(["open", "start", "complete"]);

export async function GET() {
  const summary = await getAnalyticsSummary();
  return NextResponse.json(summary, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      slug?: string;
      event?: AnalyticsEventName;
    };

    if (!body.slug || !TOOL_META_BY_SLUG[body.slug]) {
      return NextResponse.json({ error: "Unknown tool slug" }, { status: 400 });
    }
    if (!body.event || !VALID_EVENTS.has(body.event)) {
      return NextResponse.json({ error: "Invalid event name" }, { status: 400 });
    }

    await recordAnalyticsEvent(body.slug, body.event);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }
}

export async function DELETE() {
  const requiredKey = process.env.DASHBOARD_KEY?.trim();
  if (requiredKey) {
    const cookieStore = await cookies();
    if (cookieStore.get("vt_dash_key")?.value !== requiredKey) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }
  await resetAnalyticsData();
  return NextResponse.json({ ok: true });
}
