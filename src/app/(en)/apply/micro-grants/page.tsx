import type { Metadata } from "next";
import { MicroGrantsView, getMicroGrantsMetadata } from "@/components/views/ActionViews";

export const metadata: Metadata = getMicroGrantsMetadata("en");

export default function Page() {
  return <MicroGrantsView locale="en" />;
}
