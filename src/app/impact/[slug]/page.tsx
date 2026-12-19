import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPillars, getPillarBySlug } from "@/lib/contentParser";
import { getRelatedContentForPillar } from "@/lib/knowledgeGraph";
import { getPillarSchema } from "@/lib/schemaGenerator";
import {
  OFFICIAL_ENTITY_PROFILES,
  getVideosForPillar,
} from "@/lib/entityNetwork";
import ProjectCard from "@/components/ui/ProjectCard";
import ArticleVisualFigure from "@/components/interactive/ArticleVisualFigure";
import ImpactAllocationSimulator from "@/components/interactive/ImpactAllocationSimulator";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import MiniKnowledgeGraphFigure, {
  type ConstellationNode,
} from "@/components/interactive/MiniKnowledgeGraphFigure";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Newspaper } from "lucide-react";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getPillars().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getPillarBySlug(slug);
  if (!pillar) return {};

  const url = `https://wedocharity.com/impact/${pillar.slug}`;
  const brandedOg = `/impact/${pillar.slug}/opengraph-image`;

  return {
    title: pillar.title,
    description: pillar.summary,
    keywords: [pillar.primaryKeyword, ...pillar.secondaryKeywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${pillar.title} | We Do Charity`,
      description: pillar.summary,
      url,
      siteName: "We Do Charity Foundation",
      images: [
        { url: brandedOg, width: 1200, height: 630, alt: pillar.title },
        { url: pillar.heroImage, width: 1200, height: 630, alt: pillar.heroAlt },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@wedo_charity",
      title: `${pillar.title} | We Do Charity`,
      description: pillar.summary,
      images: [brandedOg],
    },
  };
}

export default async function ImpactPillarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = getRelatedContentForPillar(slug);
  if (!bundle.pillar) {
    notFound();
  }

  const { pillar, projects, blogs, news } = bundle;
  const schema = getPillarSchema(pillar);
  const pillarVideos = getVideosForPillar(pillar.slug);

  const visualCampaigns = projects.map((p) => ({
    id: p.id,
    label: `#${p.project_number} ${p.name}`,
    raisedBdt: Number(p.raised_bdt) || 0,
    spentBdt: Number(p.spent_bdt) || Number(p.raised_bdt) || 0,
    geography: p.geography,
  }));

  const graphNodes: ConstellationNode[] = [
    ...projects.slice(0, 3).map((p) => ({
      id: `proj-${p.id}`,
      label: `#${p.project_number} ${p.name}`,
      kind: "Campaign" as const,
      href: `/projects/${p.id}`,
    })),
    ...blogs.slice(0, 2).map((b) => ({
      id: `blog-${b.slug}`,
      label: b.title,
      kind: "Study" as const,
      href: `/blog/${b.slug}`,
    })),
    ...news.slice(0, 1).map((n) => ({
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
      id: "ext-gbp",
      label: "Google Business Profile HQ",
      kind: "External",
      href: OFFICIAL_ENTITY_PROFILES.gbpCidUrl,
      external: true,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="space-y-4">
            <Link
              href="/impact"
              className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Impact Focus Areas
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] block">
                  {pillar.eyebrow}
                </span>
                <h1 className="heading-1 text-[var(--ink-primary)]">{pillar.title}</h1>
                <p className="body-2 text-[var(--ink-primary)]">{pillar.tagline}</p>
                <p className="body-3 text-[var(--ink-secondary)]">{pillar.summary}</p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/donate"
                    className="button-md px-6 py-3 rounded-full bg-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-hover)] text-white inline-flex items-center gap-2"
                  >
                    <span>Fund This Pillar (0% Fee)</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/apply/micro-grants"
                    className="button-md px-6 py-3 rounded-full surface-card text-[var(--ink-primary)]"
                  >
                    Nominate a Case
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 surface-card rounded-3xl p-2">
                <div className="relative h-72 rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                  <Image
                    src={pillar.heroImage}
                    alt={pillar.heroAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 caption-4 text-[var(--ink-tertiary)]">
                  {pillar.evidenceNote}
                </div>
              </div>
            </div>
          </div>

          {/* Verified Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pillar.metrics.map((m) => (
              <div key={m.label} className="surface-card rounded-3xl p-6 space-y-1.5">
                <span className="caption-4 text-[var(--ink-tertiary)]">{m.label}</span>
                <p className="heading-4 font-mono text-[var(--ink-primary)]">{m.value}</p>
                <p className="caption-2 text-[var(--ink-secondary)]">{m.detail}</p>
              </div>
            ))}
          </div>

          {/* Field Challenge & Execution Methodology */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <section className="lg:col-span-6 surface-card rounded-3xl p-6 sm:p-8 space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                Root Problem Analysis
              </span>
              <h2 className="heading-4 text-[var(--ink-primary)]">{pillar.challengeTitle}</h2>
              {pillar.challengeBody.map((para) => (
                <p key={para} className="body-3 text-[var(--ink-secondary)]">
                  {para}
                </p>
              ))}
            </section>

            <section className="lg:col-span-6 surface-card rounded-3xl p-6 sm:p-8 space-y-5">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                Verification &amp; Delivery Protocol
              </span>
              <h2 className="heading-4 text-[var(--ink-primary)]">{pillar.approachTitle}</h2>
              <div className="space-y-4">
                {pillar.approachSteps.map((st, idx) => (
                  <div
                    key={st.title}
                    className="rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-4 flex items-start gap-3.5"
                  >
                    <span className="font-mono caption-3 text-[var(--accent-emerald)] shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="title-3 text-[var(--ink-primary)]">{st.title}</h3>
                      <p className="body-6 text-[var(--ink-secondary)] mt-1">{st.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Custom SSR Telemetry + Interactive Simulator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              <ArticleVisualFigure
                figureTitle={`${pillar.shortTitle}: Campaign-by-Campaign Ledger`}
                figureSubtitle="Verified BDT raised and direct material deployment across audited projects in this pillar."
                campaigns={visualCampaigns}
              />
            </div>
            <div className="lg:col-span-5">
              <ImpactAllocationSimulator pillarSlug={pillar.slug} />
            </div>
          </div>

          {/* Official YouTube + Facebook + GBP Hub */}
          <EntityMediaProofHub
            videos={pillarVideos}
            heading={`Official ${pillar.shortTitle} Video Dispatches & Entity Verification`}
            contextLabel="YouTube • Facebook • Google Business Profile"
          />

          {/* Verified Field Campaigns in This Pillar */}
          {projects.length > 0 && (
            <section className="space-y-8">
              <div className="space-y-2">
                <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                  Audited Case Studies
                </span>
                <h2 className="heading-3 text-[var(--ink-primary)]">
                  Verified campaigns under {pillar.shortTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </section>
          )}

          {/* Knowledge Graph Neighborhood */}
          <MiniKnowledgeGraphFigure
            centerTitle={pillar.shortTitle}
            centerKind="Pillar Hub"
            nodes={graphNodes}
          />

          {/* Cluster Research Articles */}
          {blogs.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" /> Pillar Knowledge Cluster ({blogs.length} Articles)
                  </span>
                  <h2 className="heading-4 text-[var(--ink-primary)]">
                    In-depth field research &amp; cost benchmarks
                  </h2>
                </div>
                <Link
                  href={`/blog?pillar=${pillar.slug}`}
                  className="caption-3 text-[var(--accent-emerald)] hover:underline"
                >
                  View Cluster →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {blogs.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/blog/${b.slug}`}
                    className="group surface-card rounded-3xl p-2 flex flex-col hover:shadow-[var(--shadow-floating)] transition-shadow"
                  >
                    <div className="relative h-40 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                      <Image
                        src={b.heroImage}
                        alt={b.heroAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <h3 className="title-3 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] line-clamp-2 mb-2">
                        {b.title}
                      </h3>
                      <p className="caption-2 text-[var(--ink-secondary)] line-clamp-3 mb-3">
                        {b.excerpt}
                      </p>
                      <span className="mt-auto caption-4 font-mono text-[var(--ink-tertiary)]">
                        {b.readingTimeMinutes} min read • {b.publishedAt}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Related News Dispatches */}
          {news.length > 0 && (
            <section className="space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-1.5">
                <Newspaper className="h-3.5 w-3.5" /> Official Pillar Dispatches
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {news.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/news/${n.slug}`}
                    className="surface-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-[var(--border-strong)]"
                  >
                    <div>
                      <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
                        {n.publishedAt} • {n.category}
                      </span>
                      <h3 className="title-3 text-[var(--ink-primary)] mt-1">{n.title}</h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-tertiary)] shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* H3 FAQ Block */}
          {pillar.faqs.length > 0 && (
            <section className="surface-card rounded-3xl p-6 sm:p-10 space-y-6">
              <h2 className="heading-4 text-[var(--ink-primary)]">
                Frequently asked questions about {pillar.shortTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pillar.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-5 space-y-2"
                  >
                    <h3 className="title-3 text-[var(--ink-primary)]">{faq.question}</h3>
                    <p className="body-6 text-[var(--ink-secondary)]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
