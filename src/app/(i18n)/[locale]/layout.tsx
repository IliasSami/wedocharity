import React from "react";
import type { Metadata } from "next";
import SiteShell, { baseRootMetadata } from "@/components/layout/SiteShell";
import {
  generateNonDefaultLocaleParams,
  resolveRouteLocale,
} from "@/lib/i18n/routeLocale";

export const dynamicParams = false;
export const metadata: Metadata = baseRootMetadata;

export function generateStaticParams() {
  return generateNonDefaultLocaleParams();
}

export default async function LocalizedRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveRouteLocale(rawLocale);
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
