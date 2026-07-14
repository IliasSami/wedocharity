import { getAboutSchema } from "@/lib/schemaGenerator";
import AboutClient from "./AboutClient";
import { Metadata } from "next";
import { getConfig, getProjects } from "@/lib/contentParser";

export const metadata: Metadata = {
  title: "About Us | We Do Charity",
  description: "Learn about We Do Charity, our mission, transparency model, and the team driving mutual aid in Bangladesh.",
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
  const siteData = getConfig();
  const projects = getProjects();
  
  const totalRaised = projects.reduce((sum: any, p: any) => sum + (Number(p.raised_bdt) || 0), 0);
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
