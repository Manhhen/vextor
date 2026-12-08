import type { Metadata } from "next";
import { DashboardClient } from "@/components/DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard thống kê công cụ",
  description:
    "Theo dõi lượt mở, lượt bắt đầu, lượt hoàn thành theo từng nhóm công cụ và kiểm tra sitemap.",
};

export default function DashboardPage() {
  return <DashboardClient />;
}
