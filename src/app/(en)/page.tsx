import type { Metadata } from "next";
import { HomeView, getHomeMetadata } from "@/components/views/CoreViews";

export const metadata: Metadata = getHomeMetadata("en");

export default function Page() {
  return <HomeView locale="en" />;
}
