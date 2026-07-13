import { projects } from "@/data/siteData";
import { Metadata } from "next";
import { getProjectsListSchema } from "@/lib/schemaGenerator";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Completed Projects | We Do Charity",
  description: "Browse our completed humanitarian projects across Bangladesh, including winter relief, educational support, and home repairs.",
};

export default function ProjectsPage() {
  const projectsSchema = getProjectsListSchema(projects);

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
