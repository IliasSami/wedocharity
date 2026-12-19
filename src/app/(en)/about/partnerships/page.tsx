import type { Metadata } from "next";
import { PartnershipsView, getPartnershipsMetadata } from "@/components/views/CoreViews";

export const metadata: Metadata = getPartnershipsMetadata("en");

export default function Page() {
  return <PartnershipsView locale="en" />;
}
