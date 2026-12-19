import React from "react";
import type { Metadata } from "next";
import SiteShell, { baseRootMetadata } from "@/components/layout/SiteShell";

export const metadata: Metadata = baseRootMetadata;

export default function EnRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
