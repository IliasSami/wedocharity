import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import { NotFoundView } from "@/components/views/MediaAndDirectoryViews";

export const metadata: Metadata = {
  title: "404 - Route Not Found | We Do Charity Foundation",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <SiteShell locale="en">
      <NotFoundView locale="en" />
    </SiteShell>
  );
}
