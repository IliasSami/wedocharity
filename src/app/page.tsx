import { Metadata } from "next";
import HomeClient from "./HomeClient";
import { getHomeSchema } from "@/lib/schemaGenerator";
import { getConfig, getProjects } from "@/lib/contentParser";

export const metadata: Metadata = {
  title: "100% Transparent Mutual Aid in Bangladesh",
  description: "We Do Charity is a transparent, youth-led mutual aid collective in Bangladesh. Operating since 2024 with a strict 100% donation policy, we disburse every Taka directly to beneficiaries for winter relief, local education grants, sanitary toilet construction, and home rehabilitation.",
  alternates: {
    canonical: "https://wedocharity.com"
  },
  openGraph: {
    title: "100% Transparent Mutual Aid in Bangladesh",
    description: "We Do Charity is a transparent, youth-led mutual aid collective in Bangladesh. Operating since 2024 with a strict 100% donation policy, we disburse every Taka directly to beneficiaries for winter relief, local education grants, sanitary toilet construction, and home rehabilitation.",
    url: "https://wedocharity.com",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "100% Transparent Mutual Aid in Bangladesh",
    description: "We Do Charity is a transparent, youth-led mutual aid collective in Bangladesh. Operating since 2024 with a strict 100% donation policy, we disburse every Taka directly to beneficiaries for winter relief, local education grants, sanitary toilet construction, and home rehabilitation.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

export default function Home() {
  const homeSchema = getHomeSchema();
  const config = getConfig();
  const projects = getProjects();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <HomeClient config={config} projects={projects} />
    </>
  );
}
