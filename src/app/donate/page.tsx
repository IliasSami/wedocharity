import { Metadata } from "next";
import DonateClient from "./DonateClient";

export const metadata: Metadata = {
  title: "Donate | 100% Transparent Mutual Aid",
  description: "Make a zero-overhead donation to We Do Charity. Support winter relief, education, and community rehabilitation in Bangladesh with full transparent tracking.",
  alternates: {
    canonical: "https://wedocharity.com/donate"
  },
  openGraph: {
    title: "Donate | 100% Transparent Mutual Aid",
    description: "Make a zero-overhead donation to We Do Charity. Support winter relief, education, and community rehabilitation in Bangladesh with full transparent tracking.",
    url: "https://wedocharity.com/donate",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Donate | 100% Transparent Mutual Aid",
    description: "Make a zero-overhead donation to We Do Charity. Support winter relief, education, and community rehabilitation in Bangladesh with full transparent tracking.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

import { getProjects } from "@/lib/contentParser";
import { getDonateSchema } from "@/lib/schemaGenerator";

export default function DonatePage() {
  const projects = getProjects();
  const donateSchema = getDonateSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(donateSchema) }}
      />
      <DonateClient projects={projects} />
    </>
  );
}
