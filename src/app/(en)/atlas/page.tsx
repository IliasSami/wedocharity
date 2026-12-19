import type { Metadata } from "next";
import { AtlasView, getAtlasMetadata } from "@/components/views/MediaAndDirectoryViews";

export const metadata: Metadata = getAtlasMetadata("en");

export default function Page() {
  return <AtlasView locale="en" />;
}
