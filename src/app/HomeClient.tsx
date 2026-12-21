"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileSpreadsheet,
  Newspaper,
  ShieldCheck,
} from "lucide-react";
import TransparencyCalculator from "@/components/ui/TransparencyCalculator";
import LazyVideo from "@/components/ui/LazyVideo";
import InteractiveStats from "@/components/ui/InteractiveStats";
import ProjectCard from "@/components/ui/ProjectCard";
import TaglineReveal from "@/components/ui/TaglineReveal";
import SpatialTiltCard from "@/components/ui/SpatialTiltCard";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import FieldWitnessVoices from "@/components/interactive/FieldWitnessVoices";
import HumanitarianAuditChallenge from "@/components/interactive/HumanitarianAuditChallenge";
import { OFFICIAL_YOUTUBE_VIDEOS } from "@/lib/entityNetwork";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { getUiMicroStrings } from "@/lib/i18n/uiStrings";
import type { SiteDictionary } from "@/lib/i18n/dictionaries";
import type { Project } from "@/types/project";
import type { BlogArticle, ImpactPillar, NewsItem } from "@/types/content";

const BangladeshImpactDiorama3D = dynamic(
  () => import("@/components/spatial/BangladeshImpactDiorama3D"),
  {
    loading: () => (
      <div className="surface-card rounded-3xl p-8 space-y-4">
        <p className="caption-3 text-[var(--ink-tertiary)] font-mono">
          REGIONAL OPERATIONS HUBS • BANGLADESH
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 caption-2 text-[var(--ink-secondary)]">
          <span>Sirajganj (13 campaigns)</span>
          <span>Moulvibazar &amp; Sylhet (5 campaigns)</span>
          <span>Kushtia (Madrasa infrastructure)</span>
          <span>Gopalganj (Household relief)</span>
          <span>Mirpur, Dhaka (Operations HQ)</span>
        </div>
      </div>
    ),
  }
);

export default function HomeClient({
  locale = "en",
  dict,
  stats,
  projects,
  pillars,
  latestBlogs,
  latestNews,
}: {
  config?: any;
  locale?: LocaleCode;
  dict: SiteDictionary;
  stats: {
    total_raised: number;
    total_spent: number;
    lives_impacted: number;
    completed_projects: number;
  };
  projects: Project[];
  pillars: ImpactPillar[];
  latestBlogs: BlogArticle[];
  latestNews: NewsItem[];
}) {
  const hp = dict.pages.home;
  const common = dict.ui.common;
  const ms = getUiMicroStrings(locale);
  const totalRaised =
    stats?.total_raised ||
    projects.reduce((sum, p) => sum + (Number(p.raised_bdt) || 0), 0);

  const renderBiDiSafe = (text: string) => {
    const parts = text.split(/(৳[\d,]+(?:\s*BDT)?|\b\d+(?:\.\d+)?%)/g);
    return parts.map((part, idx) =>
      /^(?:৳[\d,]+|\d+(?:\.\d+)?%)/.test(part) ? (
        <bdi key={idx} dir="ltr">
          {part}
        </bdi>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION — Pure SSR Spatial Layout + HD 720p/1080p Field Media */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-6">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="mx-auto max-w-[700px] text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-card caption-3 text-[var(--ink-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
              <span>{hp.eyebrow}</span>
            </div>

            <h1 className="heading-1 hero-ink-gradient pb-1">{hp.h1}</h1>

            <p className="body-3 sm:text-lg text-[var(--ink-secondary)] max-w-[640px] mx-auto">
              {hp.lead}
            </p>

            {/* Primary CTA + Secondary Ledger Link */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href={localizeHref("/donate", locale)}
                className="w-full sm:w-auto button-md px-6 py-3.5 rounded-full cta-emerald transition-all duration-300 active:scale-[0.98] inline-flex items-center justify-center gap-2"
              >
                <span>{common.donateNow}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href={localizeHref("/dashboard", locale)}
                className="w-full sm:w-auto button-md px-6 py-3.5 rounded-full surface-card text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors duration-300 inline-flex items-center justify-center gap-2"
              >
                <FileSpreadsheet className="h-4 w-4 text-[var(--ink-secondary)]" />
                <span>{common.inspectLedger}</span>
              </Link>
            </div>

            <p className="caption-2 text-[var(--ink-tertiary)] font-mono text-balance">
              {renderBiDiSafe(hp.proofLine)}
            </p>
          </div>

          {/* Spatial Bento Hero Stage — Crisp 1280x720 HD R2 Stream + 2048px WebP Field Frames */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8 surface-card rounded-3xl p-2">
              <div className="relative h-[320px] sm:h-[420px] w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                <LazyVideo
                  src="https://pub-71a8f65ebded4b039b2330b002892a4b.r2.dev/projects/project-3/1245509093244578.mp4"
                  poster="/projects/project-16/122226802352572098.webp"
                  youtubeHdUrl="https://www.youtube.com/watch?v=0A1n644ss2Y"
                  youtubeHdLabel={common.watchHdYoutube}
                  controls
                  autoPlay={false}
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute top-4 start-4 end-4 z-20 flex flex-wrap items-center justify-between gap-2">
                  <div className="pointer-events-auto glass-island rounded-full px-3.5 py-1.5 caption-3 text-[var(--ink-primary)]">
                    {hp.heroVideoCaption}
                  </div>
                  <Link
                    href={localizeHref("/gallery", locale)}
                    className="pointer-events-auto glass-island rounded-full px-3.5 py-1.5 caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
                  >
                    <span>{hp.heroArchiveCta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <Link
                href={localizeHref("/projects/project-ramadan-2026", locale)}
                className="group surface-card rounded-3xl p-2 flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
              >
                <div className="relative h-44 rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                  <Image
                    src="/projects/project-18/122233984802572098.webp"
                    alt="Ramadan 2026 Day-1 Zakat distribution in Sirajganj"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <span className="caption-4 font-mono text-[var(--ink-tertiary)]" dir="ltr">
                    #18 • SIRAJGANJ • ৳85,800 BDT
                  </span>
                  <p className="title-3 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] mt-0.5 transition-colors">
                    {projects.find((p) => p.id === "project-ramadan-2026")?.name ||
                      "Day-1 Ramadan Zakat Rations"}
                  </p>
                </div>
              </Link>

              <div className="surface-card rounded-3xl p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <ShieldCheck className="h-6 w-6 text-[var(--accent-emerald)]" />
                  <span className="caption-4 font-mono px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                    <bdi dir="ltr">0%</bdi> {common.overhead.toUpperCase()}
                  </span>
                </div>
                <div className="my-4">
                  <p className="heading-3 font-mono text-[var(--ink-primary)]" dir="ltr">
                    100%
                  </p>
                  <p className="caption-1 text-[var(--ink-secondary)] mt-1">
                    <bdi dir="ltr">৳{totalRaised.toLocaleString()} BDT</bdi> • {projects.length}{" "}
                    {common.campaigns}
                  </p>
                </div>
                <Link
                  href={localizeHref("/annual-report", locale)}
                  className="caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
                >
                  <span>{dict.pages.annualReport.h1}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PURE SSR WORD-BY-WORD TAGLINE REVEAL */}
      <TaglineReveal eyebrow={hp.principleEyebrow} text={hp.principleQuote} />

      {/* 3. SPATIAL 3D OPERATIONS DIORAMA + SSR REGIONAL CARDS */}
      <section className="py-20 sm:py-24 px-6">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                {ms.spatialTopology}
              </span>
              <h2 className="heading-2 text-[var(--ink-primary)]">{hp.dioramaTitle}</h2>
              <p className="body-3 text-[var(--ink-secondary)]">{hp.dioramaSubtitle}</p>
            </div>
            <Link
              href={localizeHref("/atlas", locale)}
              className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-2 self-start"
            >
              <Compass className="h-4 w-4 text-[var(--accent-emerald)]" />
              <span>{dict.ui.nav.atlas}</span>
            </Link>
          </div>

          <BangladeshImpactDiorama3D
            locale={locale}
            projects={projects.map((p) => ({
              id: p.id,
              project_number: p.project_number,
              name: p.name,
              geography: p.geography,
              raised_bdt: Number(p.raised_bdt) || 0,
              spent_bdt: Number(p.spent_bdt) || 0,
              status: p.status,
              date_range: p.date_range,
            }))}
          />
        </div>
      </section>

      {/* 4. SIX IMPACT FOCUS AREAS */}
      <section className="py-20 sm:py-24 px-6 bg-[var(--surface-card)] border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                01 - 06 • {dict.ui.nav.impact}
              </span>
              <h2 className="heading-2 text-[var(--ink-primary)]">{hp.pillarsTitle}</h2>
              <p className="body-3 text-[var(--ink-secondary)]">{hp.pillarsSubtitle}</p>
            </div>
            <Link
              href={localizeHref("/impact", locale)}
              className="button-sm text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
            >
              <span>{dict.pages.impactHub.h1}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <SpatialTiltCard key={pillar.slug} className="h-full">
                <Link
                  href={localizeHref(`/impact/${pillar.slug}`, locale)}
                  className="group block h-full rounded-3xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-2 hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                    <Image
                      src={pillar.heroImage}
                      alt={pillar.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <span className="caption-4 text-[var(--ink-tertiary)] block">
                      {pillar.eyebrow}
                    </span>
                    <h3 className="title-1 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] transition-colors">
                      {pillar.shortTitle}
                    </h3>
                    <p className="body-6 text-[var(--ink-secondary)] line-clamp-3">
                      {pillar.tagline}
                    </p>
                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between caption-3 text-[var(--ink-primary)]">
                      <span>
                        {pillar.projectIds.length} {common.campaigns}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent-emerald)]" />
                    </div>
                  </div>
                </Link>
              </SpatialTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE PORTFOLIO BREAKDOWN & 100% CALCULATOR + GAMIFIED STEWARDSHIP CHALLENGE */}
      <section className="py-20 sm:py-24 px-6">
        <div className="mx-auto max-w-6xl space-y-20">
          <InteractiveStats locale={locale} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <TransparencyCalculator locale={locale} />
            </div>
            <div className="lg:col-span-6">
              <HumanitarianAuditChallenge locale={locale} title={hp.challengeTitle} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. RECENT VERIFIED CAMPAIGNS + ENTITY MEDIA HUB */}
      <section className="py-20 sm:py-24 px-6 bg-[var(--surface-card)] border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                01 - 19 • {dict.ui.nav.projects}
              </span>
              <h2 className="heading-2 text-[var(--ink-primary)]">{hp.featuredCampaignsTitle}</h2>
            </div>
            <Link
              href={localizeHref("/projects", locale)}
              className="button-sm px-4 py-2.5 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-primary)] inline-flex items-center gap-1.5 self-start"
            >
              <span>{dict.pages.projectsHub.h1}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 6).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                locale={locale}
                spentLabel={common.spent}
                auditLabel={common.inspectAudit}
              />
            ))}
          </div>

          <FieldWitnessVoices locale={locale} heading={hp.voicesTitle} />

          <EntityMediaProofHub
            videos={OFFICIAL_YOUTUBE_VIDEOS.slice(0, 4)}
            locale={locale}
            heading={ms.officialMediaHeading}
            contextLabel={ms.connectedEntityNetwork}
          />
        </div>
      </section>

      {/* 7. RESEARCH KNOWLEDGE HUB & NEWSROOM PREVIEW */}
      {(latestBlogs.length > 0 || latestNews.length > 0) && (
        <section className="py-20 sm:py-24 px-6">
          <div className="mx-auto max-w-6xl space-y-16">
            {latestBlogs.length > 0 && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)] flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                      <span>{ms.studiesCorpus}</span>
                    </span>
                    <h2 className="heading-3 text-[var(--ink-primary)]">{hp.researchTitle}</h2>
                    {locale !== "en" && (
                      <p className="caption-2 text-[var(--ink-tertiary)]">
                        {common.englishPrimaryNote}
                      </p>
                    )}
                  </div>
                  <Link
                    href={localizeHref("/blog", locale)}
                    className="button-sm text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
                  >
                    <span>{dict.pages.blogHub.h1}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {latestBlogs.slice(0, 3).map((b) => (
                    <Link
                      key={b.slug}
                      href={`/blog/${b.slug}`}
                      className="group surface-card rounded-3xl p-2 flex flex-col hover:shadow-[var(--shadow-floating)] transition-shadow duration-500"
                    >
                      <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                        <Image
                          src={b.heroImage}
                          alt={b.heroAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-grow">
                        <span className="caption-4 text-[var(--ink-tertiary)] mb-1.5">
                          {b.clusterLabel}
                        </span>
                        <h3 className="title-2 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] transition-colors line-clamp-2 mb-2">
                          {b.title}
                        </h3>
                        <p className="body-6 text-[var(--ink-secondary)] line-clamp-3 mb-4">
                          {b.excerpt}
                        </p>
                        <div className="mt-auto pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between caption-4 text-[var(--ink-tertiary)] font-mono">
                          <span>{b.publishedAt}</span>
                          <span>{b.readingTimeMinutes} min</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {latestNews.length > 0 && (
              <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Newspaper className="h-4 w-4 text-[var(--accent-emerald)]" />
                    <h2 className="heading-6 text-[var(--ink-primary)]">{hp.newsTitle}</h2>
                  </div>
                  <Link
                    href={localizeHref("/news", locale)}
                    className="caption-3 text-[var(--accent-emerald)] hover:underline"
                  >
                    {dict.pages.newsHub.h1} →
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {latestNews.map((n) => (
                    <Link
                      key={n.slug}
                      href={`/news/${n.slug}`}
                      className="rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-4 hover:border-[var(--border-strong)] transition-colors space-y-2"
                    >
                      <div className="flex items-center justify-between caption-4 text-[var(--ink-tertiary)]">
                        <span>{n.category}</span>
                        <span className="font-mono">{n.publishedAt}</span>
                      </div>
                      <h3 className="title-3 text-[var(--ink-primary)] line-clamp-2">{n.title}</h3>
                      <p className="caption-2 text-[var(--ink-secondary)] line-clamp-2">
                        {n.excerpt}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 8. PURE SSR NATIVE <details> AEO FAQ SECTION (Works with 0 JS) */}
      <section className="py-20 sm:py-24 px-6 bg-[var(--surface-card)] border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-3xl space-y-10">
          <div className="text-center space-y-2">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              {ms.verifiedFaqEyebrow}
            </span>
            <h2 className="heading-3 text-[var(--ink-primary)]">{hp.faqTitle}</h2>
          </div>

          <div className="space-y-3">
            {hp.faqs.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] overflow-hidden"
              >
                <summary className="list-none w-full px-6 py-4 text-start flex items-center justify-between gap-4 cursor-pointer">
                  <h3 className="m-0 title-3 text-[var(--ink-primary)]">{item.q}</h3>
                  <ChevronDown className="h-4 w-4 text-[var(--ink-tertiary)] shrink-0 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-5 pt-2 border-t border-[var(--border-subtle)] body-6 text-[var(--ink-secondary)]">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CONVERSION CTA */}
      <section className="py-20 sm:py-24 px-6">
        <div className="mx-auto max-w-4xl surface-card rounded-3xl p-8 sm:p-14 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface-subtle)] caption-3 text-[var(--ink-secondary)]">
            <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
            <span>
              <bdi dir="ltr">0%</bdi> {common.overhead} • {ms.statementVerification}
            </span>
          </div>
          <h2 className="heading-2 text-[var(--ink-primary)] max-w-[620px] mx-auto">
            {dict.pages.donate.h1}
          </h2>
          <p className="body-3 text-[var(--ink-secondary)] max-w-xl mx-auto">
            {dict.pages.donate.lead}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href={localizeHref("/donate", locale)}
              className="w-full sm:w-auto button-md px-7 py-3.5 rounded-full cta-emerald transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>{common.donateNow}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={localizeHref("/apply", locale)}
              className="w-full sm:w-auto button-md px-7 py-3.5 rounded-full border border-[var(--border-strong)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors inline-flex items-center justify-center"
            >
              {dict.pages.apply.h1}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
