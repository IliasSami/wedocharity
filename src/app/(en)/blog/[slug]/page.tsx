import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getBlogs, getBlogBySlug } from "@/lib/contentParser";
import { getRelatedContentForBlog } from "@/lib/knowledgeGraph";
import { getBlogPostingSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import {
  OFFICIAL_ENTITY_PROFILES,
  getPrimaryVideoForContent,
} from "@/lib/entityNetwork";
import MarkdownRenderer, { extractMarkdownHeadings } from "@/components/ui/MarkdownRenderer";
import ProjectCard from "@/components/ui/ProjectCard";
import ArticleVisualFigure from "@/components/interactive/ArticleVisualFigure";
import ImpactAllocationSimulator from "@/components/interactive/ImpactAllocationSimulator";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import FieldWitnessVoices from "@/components/interactive/FieldWitnessVoices";
import HumanitarianAuditChallenge from "@/components/interactive/HumanitarianAuditChallenge";
import MiniKnowledgeGraphFigure, {
  type ConstellationNode,
} from "@/components/interactive/MiniKnowledgeGraphFigure";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Layers,
  Newspaper,
  Sparkles,
} from "lucide-react";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getBlogs().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) return {};

  return buildPageMetadata({
    title: article.title,
    description: `${article.excerpt} ${article.directAnswer || ""}`.trim(),
    path: `/blog/${article.slug}`,
    locale: "en",
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: [article.author],
    ogImage: `/blog/${article.slug}/opengraph-image`,
    ogAlt: article.title,
    extraFacts: [
      `Cluster: ${article.clusterLabel}`,
      `Geography: ${article.geography}`,
      ...(article.keyTakeaways || []).slice(0, 3),
    ],
    keywords: [article.primaryKeyword, ...article.secondaryKeywords],
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = getRelatedContentForBlog(slug);
  if (!bundle) {
    notFound();
  }

  const { article, pillar, projects, relatedBlogs, relatedNews } = bundle;
  const schema = getBlogPostingSchema(article);
  const headings = extractMarkdownHeadings(article.content).filter((h) => h.level === 2);

  const primaryVideo = getPrimaryVideoForContent(
    article.pillarSlug,
    article.relatedProjectIds,
    article.slug
  );

  const visualCampaigns = projects.map((p) => ({
    id: p.id,
    label: `#${p.project_number} ${p.name}`,
    raisedBdt: Number(p.raised_bdt) || 0,
    spentBdt: Number(p.spent_bdt) || Number(p.raised_bdt) || 0,
    geography: p.geography,
  }));

  const graphNodes: ConstellationNode[] = [
    ...(pillar
      ? [
          {
            id: `pillar-${pillar.slug}`,
            label: pillar.shortTitle,
            kind: "Pillar" as const,
            href: `/impact/${pillar.slug}`,
          },
        ]
      : []),
    ...projects.slice(0, 2).map((p) => ({
      id: `proj-${p.id}`,
      label: `#${p.project_number} ${p.name}`,
      kind: "Campaign" as const,
      href: `/projects/${p.id}`,
    })),
    ...relatedBlogs.slice(0, 2).map((rb) => ({
      id: `blog-${rb.slug}`,
      label: rb.title,
      kind: "Study" as const,
      href: `/blog/${rb.slug}`,
    })),
    ...relatedNews.slice(0, 1).map((rn) => ({
      id: `news-${rn.slug}`,
      label: rn.title,
      kind: "Dispatch" as const,
      href: `/news/${rn.slug}`,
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
      <article className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-12">
          {/* Breadcrumb & Header */}
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2 caption-3 text-[var(--ink-secondary)]">
              <Link href="/blog" className="hover:text-[var(--ink-primary)] inline-flex items-center gap-1">
                <ArrowLeft className="h-3.5 w-3.5" /> Research Hub
              </Link>
              {pillar && (
                <>
                  <span>/</span>
                  <Link
                    href={`/impact/${pillar.slug}`}
                    className="text-[var(--accent-emerald)] hover:underline"
                  >
                    {pillar.shortTitle}
                  </Link>
                </>
              )}
            </div>

            <h1 className="heading-1 text-[var(--ink-primary)]">{article.title}</h1>
            <p className="body-2 text-[var(--ink-secondary)]">{article.subtitle}</p>

            {/* Author & Freshness Signals */}
            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[var(--border-subtle)] caption-2 text-[var(--ink-secondary)]">
              <div>
                <Link href="/about/team" className="text-[var(--ink-primary)] font-semibold hover:underline">
                  {article.author}
                </Link>{" "}
                • {article.authorRole}
              </div>
              <span className="font-mono caption-4 text-[var(--ink-tertiary)]">
                Published {article.publishedAt} • Updated {article.updatedAt} •{" "}
                {article.readingTimeMinutes} min read
              </span>
            </div>
          </div>

          {/* Real Field Hero Photograph */}
          <figure className="surface-card rounded-3xl p-2 max-w-5xl">
            <div className="relative h-72 sm:h-[420px] w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
              <Image
                src={article.heroImage}
                alt={article.heroAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover"
              />
            </div>
            <figcaption className="px-4 py-2.5 caption-4 text-[var(--ink-tertiary)] flex flex-wrap items-center justify-between gap-2">
              <span>
                Field Record: {article.heroAlt} ({article.geography})
              </span>
              <span className="font-mono text-[var(--accent-emerald)]">
                REAL FIELD PHOTOGRAPHY • ZERO AI IMAGERY
              </span>
            </figcaption>
          </figure>

          {/* Two-Column Article Body + Sticky Knowledge Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-10">
              {/* Front-Loaded Direct Answer Block (~40-65 words for AI Overviews & Answer Engines) */}
              <section
                aria-label="Executive summary"
                className="surface-card rounded-3xl p-6 sm:p-8 space-y-4 border-l-4 border-l-[var(--accent-emerald)]"
              >
                <div className="flex items-center gap-2 caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                  <Sparkles className="h-4 w-4" />
                  <span>Executive Answer</span>
                </div>
                <p className="body-2 text-[var(--ink-primary)] leading-relaxed">
                  {article.directAnswer}
                </p>

                {article.keyTakeaways.length > 0 && (
                  <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2">
                    <span className="caption-3 text-[var(--ink-tertiary)] block">
                      Key Field Takeaways
                    </span>
                    <ul className="space-y-2">
                      {article.keyTakeaways.map((kt) => (
                        <li
                          key={kt}
                          className="flex items-start gap-2.5 body-6 text-[var(--ink-secondary)]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                          <span>{kt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {/* Custom SSR SVG Visual Telemetry Figure */}
              <ArticleVisualFigure
                figureTitle={`Audited Campaign Telemetry: ${article.clusterLabel}`}
                figureSubtitle="Interactive 1:1 ledger comparison across campaigns grounding this research study."
                campaigns={visualCampaigns}
                dataRows={article.dataTable?.rows || []}
              />

              {/* Main Research Body (100% SSR HTML) */}
              <MarkdownRenderer content={article.content} />

              {/* Structured Comparative Data Table */}
              {article.dataTable && article.dataTable.rows.length > 0 && (
                <section className="surface-card rounded-3xl overflow-hidden">
                  <div className="p-5 border-b border-[var(--border-subtle)]">
                    <h2 className="title-2 text-[var(--ink-primary)]">
                      {article.dataTable.caption}
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[var(--surface-subtle)] border-b border-[var(--border-subtle)] caption-3 text-[var(--ink-secondary)]">
                          <th className="p-4">Indicator / Line Item</th>
                          <th className="p-4">Audited Value</th>
                          <th className="p-4">Field Context &amp; Benchmark</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)] caption-1">
                        {article.dataTable.rows.map((r) => (
                          <tr key={r.metric}>
                            <td className="p-4 font-semibold text-[var(--ink-primary)]">
                              {r.metric}
                            </td>
                            <td className="p-4 font-mono text-[var(--accent-emerald)]">
                              {r.value}
                            </td>
                            <td className="p-4 text-[var(--ink-secondary)]">
                              {r.benchmarkOrContext}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Secondary Real Field Photographs */}
              {article.galleryImages && article.galleryImages.length > 0 && (
                <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {article.galleryImages.slice(0, 2).map((imgSrc, idx) => (
                    <figure key={imgSrc} className="surface-card rounded-3xl p-2">
                      <div className="relative h-52 rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                        <Image
                          src={imgSrc}
                          alt={`${article.title} field verification ${idx + 1}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="px-3 pt-2.5 pb-1 caption-4 text-[var(--ink-tertiary)]">
                        On-site verification frame #{idx + 1} • {article.geography}
                      </figcaption>
                    </figure>
                  ))}
                </section>
              )}

              {/* In-Post Interactive Spatial Unit Simulator */}
              <ImpactAllocationSimulator pillarSlug={article.pillarSlug} />

              {/* Official YouTube + Facebook + GBP Connected Entity Hub */}
              <EntityMediaProofHub
                videos={[primaryVideo]}
                heading="Official Field Video & Cross-Platform Verification"
                contextLabel={`YouTube • Facebook • GBP (${article.geography})`}
              />

              {/* Interactive SSR Entity Constellation Graph */}
              <MiniKnowledgeGraphFigure
                centerTitle={article.title}
                centerKind="Research Study"
                nodes={graphNodes}
              />

              {/* Semantic H3 FAQ Block */}
              {article.faqs.length > 0 && (
                <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
                  <h2 className="heading-4 text-[var(--ink-primary)]">
                    Frequently asked questions
                  </h2>
                  <div className="space-y-5">
                    {article.faqs.map((f) => (
                      <div
                        key={f.question}
                        className="pb-5 last:pb-0 border-b last:border-b-0 border-[var(--border-subtle)] space-y-2"
                      >
                        <h3 className="title-2 text-[var(--ink-primary)]">{f.question}</h3>
                        <p className="body-6 text-[var(--ink-secondary)]">{f.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Primary Sources & References */}
              {article.citations.length > 0 && (
                <section className="surface-card rounded-3xl p-6 space-y-3">
                  <h2 className="title-3 text-[var(--ink-primary)]">
                    Sources &amp; Empirical References
                  </h2>
                  <ul className="space-y-2 caption-2 text-[var(--ink-secondary)]">
                    {article.citations.map((cit) => (
                      <li key={`${cit.publisher}-${cit.title}`}>
                        <span className="font-medium text-[var(--ink-primary)]">
                          {cit.publisher} ({cit.year}).
                        </span>{" "}
                        {cit.url ? (
                          <a
                            href={cit.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--accent-emerald)] hover:underline"
                          >
                            {cit.title}
                          </a>
                        ) : (
                          cit.title
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Sticky Knowledge Graph Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              {headings.length > 0 && (
                <div className="surface-card rounded-3xl p-6 space-y-3">
                  <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)] block">
                    In This Study
                  </span>
                  <ul className="space-y-2 caption-2">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="text-[var(--ink-secondary)] hover:text-[var(--accent-emerald)] block"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {pillar && (
                <div className="surface-card rounded-3xl p-6 space-y-3">
                  <span className="caption-4 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5" /> Parent Impact Pillar
                  </span>
                  <h3 className="title-3 text-[var(--ink-primary)]">{pillar.title}</h3>
                  <p className="caption-2 text-[var(--ink-secondary)]">{pillar.tagline}</p>
                  <Link
                    href={`/impact/${pillar.slug}`}
                    className="button-sm text-[var(--accent-emerald)] inline-flex items-center gap-1"
                  >
                    Explore Pillar Hub <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              {article.fanOutQueries.length > 0 && (
                <div className="surface-card rounded-3xl p-6 space-y-3">
                  <span className="caption-4 uppercase tracking-wider text-[var(--ink-tertiary)] block">
                    Fan-Out Queries Answered
                  </span>
                  <ul className="space-y-2 caption-2 text-[var(--ink-secondary)]">
                    {article.fanOutQueries.map((q) => (
                      <li key={q} className="flex items-start gap-2">
                        <span className="text-[var(--accent-emerald)] font-mono">→</span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="surface-card rounded-3xl p-6 space-y-3">
                <h3 className="title-3 text-[var(--ink-primary)]">
                  Support 100% direct fieldwork
                </h3>
                <p className="caption-2 text-[var(--ink-secondary)]">
                  Zero Taka from your donation goes to administration or publishing.
                </p>
                <Link
                  href="/donate"
                  className="w-full button-sm py-3 rounded-xl bg-[var(--accent-emerald)] text-white text-center block"
                >
                  Contribute Directly
                </Link>
                <Link
                  href="/dashboard"
                  className="w-full button-sm py-2.5 rounded-xl bg-[var(--surface-subtle)] text-[var(--ink-primary)] text-center block"
                >
                  Inspect Live Ledger
                </Link>
              </div>
            </aside>
          </div>

          {/* Grounding Verified Projects & Sibling Cluster Studies */}
          {projects.length > 0 && (
            <section className="pt-8 border-t border-[var(--border-subtle)] space-y-6">
              <div className="space-y-1">
                <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                  Primary Field Evidence
                </span>
                <h2 className="heading-4 text-[var(--ink-primary)]">
                  Audited campaigns referenced in this study
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.slice(0, 3).map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </section>
          )}

          {relatedBlogs.length > 0 && (
            <section className="pt-8 border-t border-[var(--border-subtle)] space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" /> Cluster Continuation
                  </span>
                  <h2 className="heading-4 text-[var(--ink-primary)]">
                    Related research in {article.clusterLabel}
                  </h2>
                </div>
                <Link href="/blog" className="caption-3 text-[var(--accent-emerald)]">
                  All Studies →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedBlogs.map((rb) => (
                  <Link
                    key={rb.slug}
                    href={`/blog/${rb.slug}`}
                    className="surface-card rounded-2xl p-4 hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-1.5">
                      <span className="caption-4 text-[var(--accent-emerald)]">
                        {rb.clusterLabel}
                      </span>
                      <h3 className="title-4 text-[var(--ink-primary)] line-clamp-3">
                        {rb.title}
                      </h3>
                    </div>
                    <span className="caption-5 font-mono text-[var(--ink-tertiary)]">
                      {rb.readingTimeMinutes} min read →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {relatedNews.length > 0 && (
            <section className="pt-6 space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-1.5">
                <Newspaper className="h-3.5 w-3.5" /> Related Newsroom Dispatches
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedNews.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/news/${n.slug}`}
                    className="surface-card rounded-2xl p-4 hover:border-[var(--border-strong)] space-y-1.5"
                  >
                    <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
                      {n.publishedAt}
                    </span>
                    <h3 className="title-4 text-[var(--ink-primary)]">{n.title}</h3>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="pt-8 space-y-10 border-t border-[var(--border-subtle)]">
            <FieldWitnessVoices locale="en" />
            <HumanitarianAuditChallenge locale="en" />
          </div>
        </div>
      </article>
    </>
  );
}
