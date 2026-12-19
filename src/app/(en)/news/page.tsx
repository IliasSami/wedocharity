import type { Metadata } from "next";
import { NewsHubView, getNewsHubMetadata } from "@/components/views/MediaAndDirectoryViews";

export const metadata: Metadata = getNewsHubMetadata("en");

export default function Page() {
  return <NewsHubView locale="en" />;
}
