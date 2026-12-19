import type { Metadata } from "next";
import { AboutView, getAboutMetadata } from "@/components/views/CoreViews";

export const metadata: Metadata = getAboutMetadata("en");

export default function Page() {
  return <AboutView locale="en" />;
}
