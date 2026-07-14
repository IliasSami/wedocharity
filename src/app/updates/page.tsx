import { getUpdates } from "@/lib/contentParser";
import { Metadata } from "next";
import UpdatesClient from "./UpdatesClient";

export const metadata: Metadata = {
  title: "Field Updates & Financial Reports | We Do Charity",
  description: "Read our latest field reports, financial transparency updates, and stories of mutual aid impact in Bangladesh.",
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
  const allUpdates = getUpdates();
  return (
    <main>
      <UpdatesClient updates={allUpdates} />
    </main>
  );
}
