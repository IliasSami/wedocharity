import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getProjects } from "@/lib/contentParser";
import { getRelatedContentForProject } from "@/lib/knowledgeGraph";
import { Metadata } from "next";
import ProjectDetailClient from "@/components/project/ProjectDetailClient";
import { getProjectDetailSchema } from "@/lib/schemaGenerator";
import {
  OFFICIAL_ENTITY_PROFILES,
  getVideosForProject,
} from "@/lib/entityNetwork";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import MiniKnowledgeGraphFigure, {
  type ConstellationNode,
} from "@/components/interactive/MiniKnowledgeGraphFigure";
import { ArrowUpRight, BookOpen, Layers, Newspaper } from "lucide-react";

export const dynamicParams = false;

export async function generateStaticParams() {
  const allProjects = getProjects();
  return allProjects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const project = getProjects().find((p) => p.id === resolvedParams.id);

  if (!project) return {};

  const title = `${project.name} | Audited Impact Ledger`;
  const description = `Verified financial breakdown, field documentation, and beneficiary outcomes for We Do Charity Campaign #${project.project_number}: ${project.name} (${project.geography}).`;
  const url = `https://wedocharity.com/projects/${resolvedParams.id}`;
  const brandedOg = `/projects/${resolvedParams.id}/opengraph-image`;
  const photo =
    project.images?.find((img) => !/\.(mp4|mov)$/i.test(img)) ||
    "/wedocharity_og_cover_branded.jpg";

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "We Do Charity Foundation",
      images: [
        { url: brandedOg, width: 1200, height: 630, alt: project.name },
        { url: photo, width: 1200, height: 630, alt: project.name },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      site: "@wedo_charity",
      title,
      description,
      images: [brandedOg],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const project = getProjects().find((p) => p.id === resolvedParams.id);

  if (!project) {
    notFound();
  }

  const projectSchema = getProjectDetailSchema(project);
  const related = getRelatedContentForProject(project.id);
  const projectVideos = getVideosForProject(project.id);

  const graphNodes: ConstellationNode[] = [
    ...related.pillars.slice(0, 2).map((pil) => ({
      id: `pil-${pil.slug}`,
      label: pil.shortTitle,
      kind: "Pillar" as const,
      href: `/impact/${pil.slug}`,
    })),
    ...related.blogs.slice(0, 3).map((b) => ({
      id: `blog-${b.slug}`,
      label: b.title,
      kind: "Study" as const,
      href: `/blog/${b.slug}`,
    })),
    ...related.news.slice(0, 1).map((n) => ({
      id: `news-${n.slug}`,
      label: n.title,
      kind: "Dispatch" as const,
      href: `/news/${n.slug}`,
    })),
    {
      id: "ext-yt",
      label: "YouTube @wedocharitywork",
      kind: "External",
      href: OFFICIAL_ENTITY_PROFILES.youtubeHandle,
      external: true,
    },
    {
      id: "ext-fb",
      label: "Facebook /wedocharitywork",
      kind: "External",
      href: OFFICIAL_ENTITY_PROFILES.facebookPage,
      external: true,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <ProjectDetailClient project={project} />

      <section className="py-16 px-6 border-t border-[var(--border-subtle)] bg-[var(--surface-canvas)]">
        <div className="mx-auto max-w-6xl space-y-12">
          <EntityMediaProofHub
            videos={projectVideos}
            heading={`Official YouTube Footage & Cross-Platform Proof for Campaign #${project.project_number}`}
            contextLabel={`Campaign #${project.project_number} • ${project.geography}`}
          />

          <MiniKnowledgeGraphFigure
            centerTitle={`#${project.project_number} ${project.name}`}
            centerKind="Campaign"
            nodes={graphNodes}
          />

          {related.pillars.length > 0 && (
            <div className="space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" /> Connected Impact Focus Areas
              </span>
              <div className="flex flex-wrap gap-3">
                {related.pillars.map((pil) => (
                  <Link
                    key={pil.slug}
                    href={`/impact/${pil.slug}`}
                    className="px-4 py-2.5 rounded-full surface-card hover:border-[var(--border-strong)] title-4 text-[var(--ink-primary)] inline-flex items-center gap-2"
                  >
                    <span>{pil.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {related.blogs.length > 0 && (
            <div className="space-y-5">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5" /> Supporting Field Research &amp; Analysis ({related.blogs.length})
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {related.blogs.slice(0, 6).map((b) => (
                  <Link
                    key={b.slug}
                    href={`/blog/${b.slug}`}
                    className="group surface-card rounded-3xl p-2 hover:border-[var(--border-strong)] transition-colors flex flex-col"
                  >
                    <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                      <Image
                        src={b.heroImage}
                        alt={b.heroAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <span className="caption-4 text-[var(--accent-emerald)] mb-1">
                        {b.clusterLabel}
                      </span>
                      <h3 className="title-3 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] line-clamp-2 mb-2">
                        {b.title}
                      </h3>
                      <p className="caption-2 text-[var(--ink-secondary)] line-clamp-2">
                        {b.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {related.news.length > 0 && (
            <div className="space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-1.5">
                <Newspaper className="h-3.5 w-3.5" /> Official Newsroom Dispatches
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {related.news.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/news/${n.slug}`}
                    className="surface-card rounded-2xl p-4 hover:border-[var(--border-strong)] transition-colors flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
                        {n.publishedAt} • {n.category}
                      </span>
                      <h4 className="title-3 text-[var(--ink-primary)] mt-0.5">{n.title}</h4>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-tertiary)] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
