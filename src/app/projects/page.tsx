import { projects } from "@/data/siteData";
import { Metadata } from "next";
import { getProjectsListSchema } from "@/lib/schemaGenerator";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Humanitarian Projects & Impact Ledger | We Do Charity",
  description: "Browse We Do Charity's completed humanitarian projects across Bangladesh. Explore our transparent impact ledger for winter relief, education, and home repairs.",
};

export default function ProjectsPage() {
  const projectsSchema = getProjectsListSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
      />
      <ProjectsClient projects={projects} />
    </>
  );
}
