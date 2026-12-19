import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getNews, getNewsBySlug } from "@/lib/contentParser";
import { getRelatedContentForNews } from "@/lib/knowledgeGraph";
import { getNewsArticleSchema } from "@/lib/schemaGenerator";
import {
  OFFICIAL_ENTITY_PROFILES,
  getPrimaryVideoForContent,
} from "@/lib/entityNetwork";
import MarkdownRenderer from "@/components/ui/MarkdownRenderer";
import ProjectCard from "@/components/ui/ProjectCard";
import ArticleVisualFigure from "@/components/interactive/ArticleVisualFigure";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import MiniKnowledgeGraphFigure, {
  type ConstellationNode,
} from "@/components/interactive/MiniKnowledgeGraphFigure";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getNews().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) return {};

  const url = `https://wedocharity.com/news/${item.slug}`;
  const brandedOg = `/news/${item.slug}/opengraph-image`;

  return {
    title: item.title,
    description: item.excerpt,
    keywords: [item.primaryKeyword, ...item.secondaryKeywords],
    alternates: { canonical: url },
    openGraph: {
      title: item.title,
      description: item.excerpt,
      url,
      siteName: "We Do Charity Foundation",
      images: [
        { url: brandedOg, width: 1200, height: 630, alt: item.title },
        { url: item.heroImage, width: 1200, height: 630, alt: item.heroAlt },
      ],
      type: "article",
      publishedTime: item.publishedAt,
      modifiedTime: item.updatedAt || item.publishedAt,
      authors: [item.author],
    },
    twitter: {
      card: "summary_large_image",
      site: "@wedo_charity",
      creator: item.author.toLowerCase().includes("ilias") ? "@IliasSami_" : "@wedo_charity",
      title: item.title,
      description: item.excerpt,
      images: [brandedOg],
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = getRelatedContentForNews(slug);
  if (!bundle) {
    notFound();
  }

  const { item, pillar, projects, blogs, moreNews } = bundle;
  const schema = getNewsArticleSchema(item);

  const primaryVideo = getPrimaryVideoForContent(
    item.pillarSlug,
    item.relatedProjectIds,
    item.slug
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
    ...blogs.slice(0, 2).map((b) => ({
      id: `blog-${b.slug}`,
      label: b.title,
      kind: "Study" as const,
      href: `/blog/${b.slug}`,
    })),
    {
      id: "ext-fb",
      label: "Facebook /wedocharitywork",
      kind: "External",
      href: OFFICIAL_ENTITY_PROFILES.facebookPage,
      external: true,
    },
    {
      id: "ext-yt",
      label: "YouTube @wedocharitywork",
      kind: "External",
      href: OFFICIAL_ENTITY_PROFILES.youtubeHandle,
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
        <div className="mx-auto max-w-5xl space-y-12">
          <div className="space-y-4 max-w-3xl">
            <Link
              href="/news"
              className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Foundation Newsroom
            </Link>
            <div className="flex flex-wrap items-center gap-2 caption-4 font-mono text-[var(--accent-emerald)]">
              <span>{item.category.toUpperCase()}</span>
              <span>•</span>
              <span>{item.publishedAt}</span>
              <span>•</span>
              <span>{item.location}</span>
            </div>
            <h1 className="heading-1 text-[var(--ink-primary)]">{item.title}</h1>
            <p className="body-2 text-[var(--ink-secondary)]">{item.subtitle}</p>
          </div>

          <figure className="surface-card rounded-3xl p-2">
            <div className="relative h-72 sm:h-[400px] w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
              <Image
                src={item.heroImage}
                alt={item.heroAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>
            <figcaption className="px-4 py-2.5 caption-4 text-[var(--ink-tertiary)] flex flex-wrap items-center justify-between gap-2">
              <span>{item.heroAlt}</span>
              <span className="font-mono text-[var(--accent-emerald)]">
                VERIFIED DISPATCH RECORD
              </span>
            </figcaption>
          </figure>

          <section
            aria-label="Dispatch summary"
            className="surface-card rounded-3xl p-6 sm:p-8 space-y-4 border-l-4 border-l-[var(--accent-emerald)]"
          >
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Dispatch Summary • {item.dateline}
            </span>
            <p className="body-2 text-[var(--ink-primary)]">{item.directSummary}</p>
            {item.highlights.length > 0 && (
              <ul className="space-y-2 pt-3 border-t border-[var(--border-subtle)]">
                {item.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 body-6 text-[var(--ink-secondary)]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <ArticleVisualFigure
            figureTitle={`Audited Financial Telemetry: ${item.dateline}`}
            figureSubtitle="Verified raised vs direct field disbursement for campaigns covered in this release."
            campaigns={visualCampaigns}
          />

          <div className="max-w-3xl">
            <MarkdownRenderer content={item.content} />
          </div>

          {item.galleryImages && item.galleryImages.length > 0 && (
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {item.galleryImages.slice(0, 2).map((imgSrc, idx) => (
                <figure key={imgSrc} className="surface-card rounded-3xl p-2">
                  <div className="relative h-52 rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                    <Image
                      src={imgSrc}
                      alt={`${item.title} dispatch frame ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover"
                    />
                  </div>
                </figure>
              ))}
            </section>
          )}

          <EntityMediaProofHub
            videos={[primaryVideo]}
            heading="Official Video Dispatch & Connected Entity Profiles"
            contextLabel={`YouTube • Facebook • GBP (${item.location})`}
          />

          <MiniKnowledgeGraphFigure
            centerTitle={item.title}
            centerKind="Dispatch"
            nodes={graphNodes}
          />

          {item.faqs.length > 0 && (
            <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
              <h2 className="heading-5 text-[var(--ink-primary)]">Dispatch Q&amp;A</h2>
              <div className="space-y-4">
                {item.faqs.map((f) => (
                  <div
                    key={f.question}
                    className="pb-4 last:pb-0 border-b last:border-b-0 border-[var(--border-subtle)] space-y-1.5"
                  >
                    <h3 className="title-3 text-[var(--ink-primary)]">{f.question}</h3>
                    <p className="body-6 text-[var(--ink-secondary)]">{f.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section className="pt-8 border-t border-[var(--border-subtle)] space-y-6">
              <h2 className="heading-4 text-[var(--ink-primary)]">
                Audited Campaigns Covered in This Release
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.slice(0, 3).map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </section>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[var(--border-subtle)]">
            {blogs.length > 0 && (
              <div className="space-y-3">
                <h2 className="title-2 text-[var(--ink-primary)]">Supporting Research Studies</h2>
                <div className="space-y-2.5">
                  {blogs.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/blog/${b.slug}`}
                      className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-[var(--border-strong)]"
                    >
                      <span className="title-4 text-[var(--ink-primary)]">{b.title}</span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--ink-tertiary)] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {moreNews.length > 0 && (
              <div className="space-y-3">
                <h2 className="title-2 text-[var(--ink-primary)]">More Newsroom Releases</h2>
                <div className="space-y-2.5">
                  {moreNews.map((mn) => (
                    <Link
                      key={mn.slug}
                      href={`/news/${mn.slug}`}
                      className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-[var(--border-strong)]"
                    >
                      <div>
                        <span className="caption-5 font-mono text-[var(--ink-tertiary)] block">
                          {mn.publishedAt}
                        </span>
                        <span className="title-4 text-[var(--ink-primary)]">{mn.title}</span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[var(--ink-tertiary)] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {pillar && (
            <div className="surface-card rounded-2xl p-5 flex items-center justify-between">
              <span className="caption-1 text-[var(--ink-secondary)]">
                Impact Focus Area:{" "}
                <strong className="text-[var(--ink-primary)]">{pillar.title}</strong>
              </span>
              <Link
                href={`/impact/${pillar.slug}`}
                className="caption-3 text-[var(--accent-emerald)] hover:underline"
              >
                Explore Pillar →
              </Link>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
