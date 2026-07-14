import { notFound } from "next/navigation";
import { allProjects } from "@/data/projects";
import { Metadata } from "next";
import ProjectDetailClient from "@/components/project/ProjectDetailClient";
import { getProjectDetailSchema } from "@/lib/schemaGenerator";

export async function generateStaticParams() {
  return allProjects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = allProjects.find((p) => p.id === id);

  if (!project) return {};

  const title = `${project.name} | Impact Ledger`;
  const description = `Audit reports, financial verification, and field outcomes for We Do Charity's campaign: ${project.name}. ${project.outcome || project.need || "View full transparent details."}`;
  const url = `https://wedocharity.com/projects/${id}`;
  const imageUrl = project.images && project.images.length > 0 ? project.images[0] : "/wedocharity_og_cover_branded.jpg";

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: "We Do Charity Impact" }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = allProjects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const projectSchema = getProjectDetailSchema(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <ProjectDetailClient project={project} />
    </>
  );
}
