import type { Metadata } from "next";
import { getPillars } from "@/lib/contentParser";
import {
  ImpactPillarView,
  getImpactPillarMetadata,
} from "@/components/views/ImpactAndProjectViews";
import { resolveRouteLocale } from "@/lib/i18n/routeLocale";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPillars().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  return getImpactPillarMetadata(slug, resolveRouteLocale(raw));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = resolveRouteLocale(raw);
  return <ImpactPillarView slug={slug} locale={locale} />;
}
