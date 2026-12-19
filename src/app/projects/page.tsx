import { Metadata } from "next";
import { getProjects } from "@/lib/contentParser";
import { getProjectsListSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = buildPageMetadata({
  title: "19 Completed & Audited Charity Campaigns",
  description:
    "Explore all 19 verified mutual aid campaigns executed by We Do Charity Foundation across Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Gaza with 100% direct disbursement.",
  path: "/projects",
  keywords: [
    "we do charity completed projects",
    "audited charity campaigns bangladesh",
    "sirajganj moulvibazar mutual aid archive",
  ],
});

export default function ProjectsPage() {
  const projects = getProjects();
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
