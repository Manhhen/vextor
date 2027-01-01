import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  getAnalyticsSummary,
  recordAnalyticsEvent,
  resetAnalyticsData,
} from "@/lib/analytics-store";
import type { AnalyticsEventName } from "@/lib/analytics-types";
import { TOOL_META_BY_SLUG } from "@/lib/registry.generated";
import { checkRateLimit, getClientIp, verifyDashboardToken } from "@/lib/security";

const VALID_EVENTS = new Set<AnalyticsEventName>(["open", "start", "complete"]);

export async function GET() {
  if (!verifyDashboardToken((await cookies()).get("vt_dash_key")?.value, process.env.DASHBOARD_KEY?.trim() || "") || !process.env.DASHBOARD_KEY?.trim()) return NextResponse.json({}, {status:403});
  const summary = await getAnalyticsSummary();
  return NextResponse.json(summary, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`analytics:${ip}`, 120, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  try {
    const raw = await request.text();
    if (raw.length > 512) {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }
    const body = JSON.parse(raw) as {
      slug?: unknown;
      event?: unknown;
    };

    if (typeof body.slug !== "string" || !TOOL_META_BY_SLUG[body.slug]) {
      return NextResponse.json({ error: "Unknown tool slug" }, { status: 400 });
    }
    if (
      typeof body.event !== "string" ||
      !VALID_EVENTS.has(body.event as AnalyticsEventName)
    ) {
      return NextResponse.json({ error: "Invalid event name" }, { status: 400 });
    }

    await recordAnalyticsEvent(body.slug, body.event as AnalyticsEventName);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }
}

export async function DELETE() {
  const requiredKey = process.env.DASHBOARD_KEY?.trim();
  if (!requiredKey) return NextResponse.json({}, { status: 403 });
  {
    const cookieStore = await cookies();
    const token = cookieStore.get("vt_dash_key")?.value;
    if (!verifyDashboardToken(token, requiredKey)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }
  await resetAnalyticsData();
  return NextResponse.json({ ok: true });
}
