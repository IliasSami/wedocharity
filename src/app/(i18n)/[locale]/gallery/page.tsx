import type { Metadata } from "next";
import { GalleryView, getGalleryMetadata } from "@/components/views/MediaAndDirectoryViews";
import { resolveRouteLocale } from "@/lib/i18n/routeLocale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  return getGalleryMetadata(resolveRouteLocale(raw));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveRouteLocale(raw);
  return <GalleryView locale={locale} />;
}
