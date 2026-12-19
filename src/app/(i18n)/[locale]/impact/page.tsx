import type { Metadata } from "next";
import { ImpactHubView, getImpactHubMetadata } from "@/components/views/ImpactAndProjectViews";
import { resolveRouteLocale } from "@/lib/i18n/routeLocale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  return getImpactHubMetadata(resolveRouteLocale(raw));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveRouteLocale(raw);
  return <ImpactHubView locale={locale} />;
}
