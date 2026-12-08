"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { trackToolEvent } from "@/lib/analytics-client";
import { TOOL_LOADERS } from "@/lib/registry.generated";
import type { ToolComponent } from "@/lib/tool-types";

const RECENT_STORAGE_KEY = "viettools_recent_slugs";

export function ToolRunner({ slug }: { slug: string }) {
  const [ToolComp, setToolComp] = useState<ToolComponent | null>(null);
  const [asyncError, setAsyncError] = useState<string | null>(null);
  const loaderExists = Boolean(TOOL_LOADERS[slug]);

  const trackedOpen = useRef(false);
  const trackedStart = useRef(false);
  const trackedComplete = useRef(false);

  useEffect(() => {
    trackedOpen.current = false;
    trackedStart.current = false;
    trackedComplete.current = false;

    const loader = TOOL_LOADERS[slug];
    if (!loader) {
      return;
    }

    let cancelled = false;
    loader()
      .then((mod) => {
        if (!cancelled) {
          setToolComp(() => mod.default);
          setAsyncError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAsyncError("Không thể tải công cụ. Vui lòng thử tải lại trang.");
        }
      });

    if (!trackedOpen.current) {
      trackedOpen.current = true;
      trackToolEvent(slug, "open");
    }

    try {
      const saved = localStorage.getItem(RECENT_STORAGE_KEY);
      const list = saved ? (JSON.parse(saved) as string[]) : [];
      const next = [slug, ...list.filter((item) => item !== slug)].slice(0, 6);
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore localStorage errors
    }

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const handleStart = useCallback(() => {
    if (trackedStart.current) return;
    trackedStart.current = true;
    trackToolEvent(slug, "start");
  }, [slug]);

  const handleComplete = useCallback(() => {
    if (!trackedStart.current) {
      trackedStart.current = true;
      trackToolEvent(slug, "start");
    }
    if (trackedComplete.current) return;
    trackedComplete.current = true;
    trackToolEvent(slug, "complete");
  }, [slug]);

  if (!loaderExists || asyncError) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
        {!loaderExists ? "Không tìm thấy module cho công cụ này." : asyncError}
      </div>
    );
  }

  if (!ToolComp) {
    return (
      <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-8">
        <div className="flex items-center gap-2.5 text-sm text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
          <span>Đang tải công cụ...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <ToolComp slug={slug} onStart={handleStart} onComplete={handleComplete} />
    </div>
  );
}
