import type { Metadata } from "next";
import { FaqView, getFaqMetadata } from "@/components/views/ActionViews";

export const metadata: Metadata = getFaqMetadata("en");

export default function Page() {
  return <FaqView locale="en" />;
}
