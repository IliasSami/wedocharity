import type { Metadata } from "next";
import { DashboardView, getDashboardMetadata } from "@/components/views/CoreViews";

export const metadata: Metadata = getDashboardMetadata("en");

export default function Page() {
  return <DashboardView locale="en" />;
}
