import { getAboutSchema } from "@/lib/schemaGenerator";
import AboutClient from "./AboutClient";
import { Metadata } from "next";
import { getConfig, getProjects } from "@/lib/contentParser";

import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About Our 100% Direct Mutual Aid Model",
  description:
    "Learn about We Do Charity Foundation's origin, zero-overhead covenant, regional verification hubs, and the four co-founders driving mutual aid across Bangladesh.",
  path: "/about",
  keywords: [
    "about we do charity foundation",
    "youth led charity bangladesh",
    "100 percent donation model",
  ],
});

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
