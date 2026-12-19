"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { RawAtlasSeedNode } from "@/components/spatial/SpatialAtlasStudio";

const SpatialAtlasStudio = dynamic(
  () => import("@/components/spatial/SpatialAtlasStudio"),
  { ssr: false }
);

/**
 * Progressive-Enhancement Spatial Studio Wrapper:
 * Without JavaScript (or before client hydration), the server-rendered Knowledge Graph
 * Directory underneath remains 100% visible, styled, and navigable — zero blank loading screen!
 */
export default function AtlasClientWrapper({ seeds }: { seeds: RawAtlasSeedNode[] }) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return null;
  }

  return <SpatialAtlasStudio seeds={seeds} />;
}
