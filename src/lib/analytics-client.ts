"use client";

import type { AnalyticsEventName } from "./analytics-types";

export function trackToolEvent(slug: string, event: AnalyticsEventName): void {
  if (typeof window === "undefined") return;

  try {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, event }),
      keepalive: true,
    }).catch(() => {
      // Non-blocking analytics
    });
  } catch {
    // Non-blocking analytics
  }
}
