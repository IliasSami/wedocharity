import { notFound } from "next/navigation";
import { allProjects } from "@/data/projects";
import { Metadata } from "next";
import ProjectDetailClient from "@/components/project/ProjectDetailClient";

export async function generateStaticParams() {
  return allProjects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = allProjects.find((p) => p.id === id);

  if (!project) return {};

  return {
    title: `${project.name} | We Do Charity`,
    description: project.outcome || project.need || `Audit reports, financial verification, and field outcomes for We Do Charity's campaign: ${project.name}`,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = allProjects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}
