import type { Metadata } from "next";
import { getPillars } from "@/lib/contentParser";
import {
  ImpactPillarView,
  getImpactPillarMetadata,
} from "@/components/views/ImpactAndProjectViews";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPillars().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getImpactPillarMetadata(slug, "en");
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ImpactPillarView slug={slug} locale="en" />;
}
