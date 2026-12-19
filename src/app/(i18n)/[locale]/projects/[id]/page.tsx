import type { Metadata } from "next";
import { getProjects } from "@/lib/contentParser";
import {
  ProjectDetailView,
  getProjectDetailMetadata,
} from "@/components/views/ImpactAndProjectViews";
import { resolveRouteLocale } from "@/lib/i18n/routeLocale";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale: raw, id } = await params;
  return getProjectDetailMetadata(id, resolveRouteLocale(raw));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale: raw, id } = await params;
  const locale = resolveRouteLocale(raw);
  return <ProjectDetailView id={id} locale={locale} />;
}
