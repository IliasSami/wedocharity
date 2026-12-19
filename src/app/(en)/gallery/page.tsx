import type { Metadata } from "next";
import { GalleryView, getGalleryMetadata } from "@/components/views/MediaAndDirectoryViews";

export const metadata: Metadata = getGalleryMetadata("en");

export default function Page() {
  return <GalleryView locale="en" />;
}
