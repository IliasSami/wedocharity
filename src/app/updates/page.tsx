import { allUpdates } from "@/data/updates";
import { Metadata } from "next";
import UpdatesClient from "./UpdatesClient";

export const metadata: Metadata = {
  title: "Updates & Announcements",
  description: "Read the latest field reports, organizational milestones, and announcements from We Do Charity.",
  alternates: {
    canonical: "https://wedocharity.com/updates"
  },
  openGraph: {
    title: "Updates & Announcements | We Do Charity",
    description: "Read the latest field reports, organizational milestones, and announcements from We Do Charity.",
    url: "https://wedocharity.com/updates",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Updates" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Updates & Announcements",
    description: "Read the latest field reports, organizational milestones, and announcements from We Do Charity.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

export default function UpdatesPage() {
  return (
    <main>
      <UpdatesClient updates={allUpdates} />
    </main>
  );
}
