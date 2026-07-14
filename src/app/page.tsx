import { Metadata } from "next";
import HomeClient from "./HomeClient";
import { getHomeSchema } from "@/lib/schemaGenerator";

export const metadata: Metadata = {
  title: "100% Transparent Mutual Aid in Bangladesh",
  description: "A transparent, youth-led mutual aid collective in Bangladesh providing zero-overhead winter relief, local education grants, and home rehabilitation.",
  alternates: {
    canonical: "https://wedocharity.com"
  },
  openGraph: {
    title: "100% Transparent Mutual Aid in Bangladesh",
    description: "A transparent, youth-led mutual aid collective in Bangladesh providing zero-overhead winter relief, local education grants, and home rehabilitation.",
    url: "https://wedocharity.com",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "100% Transparent Mutual Aid in Bangladesh",
    description: "A transparent, youth-led mutual aid collective in Bangladesh providing zero-overhead winter relief, local education grants, and home rehabilitation.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

export default function Home() {
  const homeSchema = getHomeSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <HomeClient />
    </>
  );
}
