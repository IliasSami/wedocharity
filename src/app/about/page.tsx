import { siteData, projects } from "@/data/siteData";
import { getAboutSchema } from "@/lib/schemaGenerator";
import AboutClient from "./AboutClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About We Do Charity | Transparent Philanthropy in Bangladesh",
  description: "Learn about We Do Charity's mission, vision, and the dedicated youth-led team driving 100% transparent mutual aid and philanthropy in Bangladesh.",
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
