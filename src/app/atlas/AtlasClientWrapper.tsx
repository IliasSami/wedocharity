"use client";

import dynamic from "next/dynamic";
import type { RawAtlasSeedNode } from "@/components/spatial/SpatialAtlasStudio";

const SpatialAtlasStudio = dynamic(
  () => import("@/components/spatial/SpatialAtlasStudio"),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 flex items-center justify-center bg-[var(--surface-canvas)] text-[var(--ink-secondary)] caption-1">
        Booting 3D Spatial Knowledge Atlas...
      </div>
    ),
  }
);

export default function AtlasClientWrapper({ seeds }: { seeds: RawAtlasSeedNode[] }) {
  return <SpatialAtlasStudio seeds={seeds} />;
}
