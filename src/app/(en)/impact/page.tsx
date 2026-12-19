import type { Metadata } from "next";
import { ImpactHubView, getImpactHubMetadata } from "@/components/views/ImpactAndProjectViews";

export const metadata: Metadata = getImpactHubMetadata("en");

export default function Page() {
  return <ImpactHubView locale="en" />;
}
