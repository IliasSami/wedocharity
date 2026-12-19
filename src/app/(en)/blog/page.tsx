import type { Metadata } from "next";
import { BlogHubView, getBlogHubMetadata } from "@/components/views/MediaAndDirectoryViews";

export const metadata: Metadata = getBlogHubMetadata("en");

export default function Page() {
  return <BlogHubView locale="en" />;
}
