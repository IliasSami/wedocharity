import type { Metadata } from "next";
import { HtmlSitemapView, getHtmlSitemapMetadata } from "@/components/views/MediaAndDirectoryViews";

export const metadata: Metadata = getHtmlSitemapMetadata("en");

export default function Page() {
  return <HtmlSitemapView locale="en" />;
}
