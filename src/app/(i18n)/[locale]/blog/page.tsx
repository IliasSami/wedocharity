import type { Metadata } from "next";
import { BlogHubView, getBlogHubMetadata } from "@/components/views/MediaAndDirectoryViews";
import { resolveRouteLocale } from "@/lib/i18n/routeLocale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  return getBlogHubMetadata(resolveRouteLocale(raw));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveRouteLocale(raw);
  return <BlogHubView locale={locale} />;
}
