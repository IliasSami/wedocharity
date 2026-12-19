import type { Metadata } from "next";
import { VolunteerView, getVolunteerMetadata } from "@/components/views/ActionViews";
import { resolveRouteLocale } from "@/lib/i18n/routeLocale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  return getVolunteerMetadata(resolveRouteLocale(raw));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveRouteLocale(raw);
  return <VolunteerView locale={locale} />;
}
