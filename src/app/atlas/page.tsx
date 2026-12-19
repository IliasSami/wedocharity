import { Metadata } from "next";
import Link from "next/link";
import { buildAtlasSeeds } from "@/lib/knowledgeGraph";
import { getAtlasSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import AtlasClientWrapper from "./AtlasClientWrapper";

export const metadata: Metadata = buildPageMetadata({
  title: "3D Spatial Impact & Knowledge Graph Atlas",
  description:
    "Explore We Do Charity Foundation's entire ecosystem in 60 FPS 3D WebGL, interactive constellation knowledge graph, Bezier mind map, and virtualized audit ledger.",
  path: "/atlas",
  keywords: [
    "3d charity impact map bangladesh",
    "we do charity knowledge graph",
    "interactive ngo audit ledger",
    "spatial transparency atlas",
  ],
});

export default function AtlasPage() {
  const seeds = buildAtlasSeeds();
  const schema = getAtlasSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AtlasClientWrapper seeds={seeds} />

      {/* Complete SSR Crawlable Knowledge Graph Index for AI Search Engines & Screen Readers */}
      <section aria-label="Complete Knowledge Graph Entity Directory" className="sr-only">
        <h1>We Do Charity Foundation — Spatial Impact &amp; Knowledge Graph Directory</h1>
        <p>
          Complete server-rendered index of {seeds.length} interconnected foundation entities across
          pillars, audited campaigns, research studies, and newsroom dispatches.
        </p>
        <ul>
          {seeds.map((node) => (
            <li key={node.key}>
              <Link href={node.url}>
                [{node.kind.toUpperCase()}] {node.title}
              </Link>{" "}
              — {node.subtitle}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
