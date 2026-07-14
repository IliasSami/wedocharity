import { siteData, projects } from "@/data/siteData";
import { getAboutSchema } from "@/lib/schemaGenerator";
import AboutClient from "./AboutClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about We Do Charity's mission, vision, and the dedicated youth-led team driving 100% transparent mutual aid and philanthropy in Bangladesh.",
  alternates: {
    canonical: "https://wedocharity.com/about"
  },
  openGraph: {
    title: "About",
    description: "Learn about We Do Charity's mission, vision, and the dedicated youth-led team driving 100% transparent mutual aid and philanthropy in Bangladesh.",
    url: "https://wedocharity.com/about",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "About",
    description: "Learn about We Do Charity's mission, vision, and the dedicated youth-led team driving 100% transparent mutual aid and philanthropy in Bangladesh.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

export default function AboutPage() {
  const totalRaised = projects.reduce((sum, p) => sum + (Number(p.raised_bdt) || 0), 0);
  const totalProjects = projects.length;

  const aboutSchema = getAboutSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <AboutClient 
        totalRaised={totalRaised}
        totalProjects={totalProjects}
        siteData={siteData}
        founders={siteData.founders}
      />
    </>
  );
}
