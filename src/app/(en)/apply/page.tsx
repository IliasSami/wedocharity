import type { Metadata } from "next";
import { ApplyView, getApplyMetadata } from "@/components/views/ActionViews";

export const metadata: Metadata = getApplyMetadata("en");

export default function Page() {
  return <ApplyView locale="en" />;
}
