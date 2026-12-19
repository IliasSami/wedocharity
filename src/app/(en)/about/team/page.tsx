import type { Metadata } from "next";
import { TeamView, getTeamMetadata } from "@/components/views/CoreViews";

export const metadata: Metadata = getTeamMetadata("en");

export default function Page() {
  return <TeamView locale="en" />;
}
