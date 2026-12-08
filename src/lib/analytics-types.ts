import type { ToolCategoryId } from "./tool-types";

export type AnalyticsEventName = "open" | "start" | "complete";

export interface AnalyticsCounts {
  open: number;
  start: number;
  complete: number;
}

export interface ToolStats extends AnalyticsCounts {
  slug: string;
  name: string;
  category: ToolCategoryId;
  startRate: number;
  completeRate: number;
  lastUsedAt?: string;
}

export interface CategoryStats extends AnalyticsCounts {
  category: ToolCategoryId;
  categoryName: string;
  toolCount: number;
  startRate: number;
  completeRate: number;
}

export interface AnalyticsSummary {
  totalTools: number;
  totals: AnalyticsCounts & {
    startRate: number;
    completeRate: number;
  };
  categories: CategoryStats[];
  tools: ToolStats[];
  updatedAt: string;
}
