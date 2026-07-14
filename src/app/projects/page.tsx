import { projects } from "@/data/siteData";
import { Metadata } from "next";
import { getProjectsListSchema } from "@/lib/schemaGenerator";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Humanitarian Projects & Impact Ledger",
  description: "Browse We Do Charity's completed humanitarian projects across Bangladesh. Explore our transparent impact ledger for winter relief, education, and home repairs.",
  alternates: {
    canonical: "https://wedocharity.com/projects"
  },
  openGraph: {
    title: "Humanitarian Projects & Impact Ledger",
    description: "Browse We Do Charity's completed humanitarian projects across Bangladesh. Explore our transparent impact ledger for winter relief, education, and home repairs.",
    url: "https://wedocharity.com/projects",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Humanitarian Projects & Impact Ledger",
    description: "Browse We Do Charity's completed humanitarian projects across Bangladesh. Explore our transparent impact ledger for winter relief, education, and home repairs.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

import { Suspense } from "react";

export default function ProjectsPage() {
  const projectsSchema = getProjectsListSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
      />
      <Suspense fallback={<div>Loading projects...</div>}>
        <ProjectsClient projects={projects} />
      </Suspense>
    </>
  );
}
