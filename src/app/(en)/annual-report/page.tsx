import type { Metadata } from "next";
import { AnnualReportView, getAnnualReportMetadata } from "@/components/views/CoreViews";

export const metadata: Metadata = getAnnualReportMetadata("en");

export default function Page() {
  return <AnnualReportView locale="en" />;
}
