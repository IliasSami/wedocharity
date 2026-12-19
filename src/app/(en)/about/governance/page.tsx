import type { Metadata } from "next";
import { GovernanceView, getGovernanceMetadata } from "@/components/views/CoreViews";

export const metadata: Metadata = getGovernanceMetadata("en");

export default function Page() {
  return <GovernanceView locale="en" />;
}
