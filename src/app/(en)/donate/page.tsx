import type { Metadata } from "next";
import { DonateView, getDonateMetadata } from "@/components/views/ActionViews";

export const metadata: Metadata = getDonateMetadata("en");

export default function Page() {
  return <DonateView locale="en" />;
}
