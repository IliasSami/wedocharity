import type { Metadata } from "next";
import { ProjectsHubView, getProjectsHubMetadata } from "@/components/views/ImpactAndProjectViews";

export const metadata: Metadata = getProjectsHubMetadata("en");

export default function Page() {
  return <ProjectsHubView locale="en" />;
}
