import type { Metadata } from "next";
import { LegalView, getLegalMetadata } from "@/components/views/MediaAndDirectoryViews";

export const metadata: Metadata = getLegalMetadata("privacy", "en");

export default function Page() {
  return <LegalView kind="privacy" locale="en" />;
}
