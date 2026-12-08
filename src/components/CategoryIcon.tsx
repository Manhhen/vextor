import {
  BadgeDollarSign,
  CalendarDays,
  Code2,
  FileSpreadsheet,
  FileText,
  HeartPulse,
  Image as ImageIcon,
  ShoppingBag,
  Type,
} from "lucide-react";
import type { ToolCategoryId } from "@/lib/tool-types";

export function CategoryIcon({
  category,
  className = "w-4 h-4",
}: {
  category: ToolCategoryId;
  className?: string;
}) {
  switch (category) {
    case "office":
      return <FileSpreadsheet className={className} />;
    case "finance":
      return <BadgeDollarSign className={className} />;
    case "calendar":
      return <CalendarDays className={className} />;
    case "image":
      return <ImageIcon className={className} />;
    case "pdf":
      return <FileText className={className} />;
    case "text-data":
      return <Type className={className} />;
    case "seller":
      return <ShoppingBag className={className} />;
    case "dev":
      return <Code2 className={className} />;
    case "life":
      return <HeartPulse className={className} />;
  }
}
