import type { Metadata } from "next";
import { getProjects } from "@/lib/contentParser";
import {
  ProjectDetailView,
  getProjectDetailMetadata,
} from "@/components/views/ImpactAndProjectViews";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getProjectDetailMetadata(id, "en");
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProjectDetailView id={id} locale="en" />;
}
