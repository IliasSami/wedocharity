import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import SpatialTiltCard from "@/components/ui/SpatialTiltCard";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectsClient from "@/app/projects/ProjectsClient";
import ProjectDetailClient from "@/components/project/ProjectDetailClient";
import ArticleVisualFigure from "@/components/interactive/ArticleVisualFigure";
import ImpactAllocationSimulator from "@/components/interactive/ImpactAllocationSimulator";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import FieldWitnessVoices from "@/components/interactive/FieldWitnessVoices";
import MiniKnowledgeGraphFigure, {
  type ConstellationNode,
} from "@/components/interactive/MiniKnowledgeGraphFigure";
import {
  getGlobalStats,
  getPillarBySlug,
  getPillars,
  getProjects,
} from "@/lib/contentParser";
import {
  getRelatedContentForPillar,
  getRelatedContentForProject,
} from "@/lib/knowledgeGraph";
import {
  getGenericWebPageSchema,
  getPillarSchema,
  getProjectDetailSchema,
  getProjectsListSchema,
} from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import {
  OFFICIAL_ENTITY_PROFILES,
  getVideosForPillar,
  getVideosForProject,
} from "@/lib/entityNetwork";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import {
  getLocalizedPillar,
  getLocalizedProject,
  getSiteDictionary,
} from "@/lib/i18n/dictionaries";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Compass,
  Layers,
  Newspaper,
} from "lucide-react";

/* ---------------- IMPACT HUB ---------------- */
export function getImpactHubMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.impactHub.metaTitle,
    description: dict.pages.impactHub.lead,
    path: "/impact",
    locale,
    ogImage: "/projects/project-5/122111856626572098.webp",
    keywords: [
      "we do charity impact pillars",
      "bangladesh grassroots development areas",
      "rural housing wash zakat education charity",
    ],
  });
}

export function ImpactHubView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const ip = dict.pages.impactHub;
  const pillars = getPillars().map((p) => getLocalizedPillar(p, locale));
  const stats = getGlobalStats();
  const projects = getProjects();

  const schema = getGenericWebPageSchema({
    path: "/impact",
    locale,
    title: `${ip.metaTitle} | We Do Charity`,
    description: ip.lead,
    pageType: "CollectionPage",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.ui.nav.impact, path: "/impact" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                01 - 06 • {dict.ui.nav.impact}
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">{ip.h1}</h1>
              <p className="body-3 text-[var(--ink-secondary)]">{ip.lead}</p>
            </div>
            <Link
              href={localizeHref("/atlas", locale)}
              className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] inline-flex items-center gap-2 self-start"
            >
              <Compass className="h-4 w-4 text-[var(--accent-emerald)]" />
              <span>{dict.ui.nav.atlas}</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">
                {dict.ui.common.campaigns}
              </span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1" dir="ltr">
                {projects.length}
              </p>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">
                {dict.ui.common.raised}
              </span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1" dir="ltr">
                ৳{(stats.total_raised || 791976).toLocaleString()}
              </p>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">
                {dict.ui.common.spent}
              </span>
              <p className="heading-4 font-mono text-[var(--accent-emerald)] mt-1" dir="ltr">
                ৳{(stats.total_spent || 791976).toLocaleString()}
              </p>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">
                {dict.ui.common.overhead}
              </span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1" dir="ltr">
                ৳0 (0%)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar) => (
              <SpatialTiltCard key={pillar.slug} className="h-full">
                <article className="surface-card rounded-3xl p-3 h-full flex flex-col">
                  <Link
                    href={localizeHref(`/impact/${pillar.slug}`, locale)}
                    className="relative h-56 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)] block"
                  >
                    <Image
                      src={pillar.heroImage}
                      alt={pillar.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </Link>
                  <div className="p-5 flex flex-col flex-grow space-y-4">
                    <div>
                      <span className="caption-4 text-[var(--ink-tertiary)]">
                        {pillar.eyebrow}
                      </span>
                      <h2 className="heading-5 text-[var(--ink-primary)] mt-1">
                        <Link
                          href={localizeHref(`/impact/${pillar.slug}`, locale)}
                          className="hover:text-[var(--accent-emerald)]"
                        >
                          {pillar.title}
                        </Link>
                      </h2>
                    </div>
                    <p className="body-6 text-[var(--ink-secondary)] flex-grow">
                      {pillar.summary}
                    </p>
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {pillar.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl bg-[var(--surface-subtle)] p-3"
                        >
                          <span className="caption-5 text-[var(--ink-tertiary)] block truncate">
                            {m.label}
                          </span>
                          <span
                            className="title-4 font-mono text-[var(--ink-primary)] mt-0.5 block"
                            dir="ltr"
                          >
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                      <span className="caption-4 text-[var(--ink-tertiary)] truncate">
                        {pillar.evidenceNote}
                      </span>
                      <Link
                        href={localizeHref(`/impact/${pillar.slug}`, locale)}
                        className="button-sm text-[var(--accent-emerald)] inline-flex items-center gap-1 shrink-0"
                      >
                        <span>{dict.ui.common.inspectAudit}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </SpatialTiltCard>
            ))}
          </div>

          <div className="surface-card rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="heading-5 text-[var(--ink-primary)]">
                {dict.pages.annualReport.h1}
              </h2>
              <p className="body-6 text-[var(--ink-secondary)]">
                {dict.pages.annualReport.lead}
              </p>
            </div>
            <Link
              href={localizeHref("/annual-report", locale)}
              className="button-md px-6 py-3 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)] inline-flex items-center gap-2 shrink-0"
            >
              <span>{dict.ui.common.inspectLedger}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- IMPACT PILLAR DETAIL ---------------- */
export function getImpactPillarMetadata(
  slug: string,
  locale: LocaleCode = "en"
): Metadata {
  const raw = getPillarBySlug(slug);
  if (!raw) return {};
  const pillar = getLocalizedPillar(raw, locale);
  return buildPageMetadata({
    title: pillar.title,
    description: pillar.summary,
    path: `/impact/${pillar.slug}`,
    locale,
    ...(locale === "en" ? { useFileConventionOg: true } : { ogImage: pillar.heroImage }),
    ogAlt: pillar.title,
    extraFacts: pillar.metrics.map((m) => `${m.label}: ${m.value} (${m.detail})`),
    keywords: [pillar.primaryKeyword, ...pillar.secondaryKeywords],
  });
}

export function ImpactPillarView({
  slug,
  locale = "en",
}: {
  slug: string;
  locale?: LocaleCode;
}) {
  const bundle = getRelatedContentForPillar(slug);
  if (!bundle.pillar) {
    notFound();
  }

  const dict = getSiteDictionary(locale);
  const pillar = getLocalizedPillar(bundle.pillar, locale);
  const projects = bundle.projects.map((p) => getLocalizedProject(p, locale));
  const { blogs, news } = bundle;
  const schema = getPillarSchema(bundle.pillar, locale);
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
      href: localizeHref(`/projects/${p.id}`, locale),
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
              href={localizeHref("/impact", locale)}
              className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{dict.ui.nav.impact}</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)] block">
                  {pillar.eyebrow}
                </span>
                <h1 className="heading-1 text-[var(--ink-primary)]">{pillar.title}</h1>
                <p className="body-2 text-[var(--ink-primary)]">{pillar.tagline}</p>
                <p className="body-3 text-[var(--ink-secondary)]">{pillar.summary}</p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={localizeHref("/donate", locale)}
                    className="button-md px-6 py-3 rounded-full cta-emerald inline-flex items-center gap-2"
                  >
                    <span>{dict.ui.common.donateNow}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={localizeHref("/apply/micro-grants", locale)}
                    className="button-md px-6 py-3 rounded-full surface-card text-[var(--ink-primary)]"
                  >
                    {dict.pages.microGrants.h1}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pillar.metrics.map((m) => (
              <div key={m.label} className="surface-card rounded-3xl p-6 space-y-1.5">
                <span className="caption-4 text-[var(--ink-tertiary)]">{m.label}</span>
                <p className="heading-4 font-mono text-[var(--ink-primary)]" dir="ltr">
                  {m.value}
                </p>
                <p className="caption-2 text-[var(--ink-secondary)]">{m.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <section className="lg:col-span-6 surface-card rounded-3xl p-6 sm:p-8 space-y-4">
              <h2 className="heading-4 text-[var(--ink-primary)]">{pillar.challengeTitle}</h2>
              {pillar.challengeBody.map((para) => (
                <p key={para} className="body-3 text-[var(--ink-secondary)]">
                  {para}
                </p>
              ))}
            </section>

            <section className="lg:col-span-6 surface-card rounded-3xl p-6 sm:p-8 space-y-5">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              <ArticleVisualFigure
                figureTitle={`${pillar.shortTitle}: ${dict.ui.nav.ledger}`}
                figureSubtitle={pillar.evidenceNote}
                campaigns={visualCampaigns}
                locale={locale}
              />
            </div>
            <div className="lg:col-span-5">
              <ImpactAllocationSimulator pillarSlug={pillar.slug} locale={locale} />
            </div>
          </div>

          <EntityMediaProofHub
            videos={pillarVideos}
            locale={locale}
            heading={`${pillar.shortTitle} • ${dict.ui.common.verifiedFieldMedia}`}
            contextLabel="YouTube • Facebook • Google Business Profile"
          />

          {projects.length > 0 && (
            <section className="space-y-8">
              <h2 className="heading-3 text-[var(--ink-primary)]">
                {pillar.shortTitle} ({projects.length} {dict.ui.common.campaigns})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((p) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    locale={locale}
                    spentLabel={dict.ui.common.spent}
                    auditLabel={dict.ui.common.inspectAudit}
                  />
                ))}
              </div>
            </section>
          )}

          <MiniKnowledgeGraphFigure
            centerTitle={pillar.shortTitle}
            centerKind="Pillar Hub"
            nodes={graphNodes}
            locale={locale}
          />

          {blogs.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <div className="space-y-1">
                  <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)] flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                    <span>{blogs.length} Studies</span>
                  </span>
                  <h2 className="heading-4 text-[var(--ink-primary)]">
                    {dict.pages.blogHub.h1}
                  </h2>
                </div>
                <Link
                  href={`${localizeHref("/blog", locale)}?pillar=${pillar.slug}`}
                  className="caption-3 text-[var(--accent-emerald)] hover:underline"
                >
                  {dict.ui.common.readStudy} →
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
                        {b.readingTimeMinutes} min • {b.publishedAt}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {news.length > 0 && (
            <section className="space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)] flex items-center gap-1.5">
                <Newspaper className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                <span>{dict.pages.newsHub.h1}</span>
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

          {pillar.faqs.length > 0 && (
            <section className="surface-card rounded-3xl p-6 sm:p-10 space-y-6">
              <h2 className="heading-4 text-[var(--ink-primary)]">
                {dict.pages.home.faqTitle}: {pillar.shortTitle}
              </h2>
              <div className="space-y-3">
                {pillar.faqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    open={idx === 0}
                    className="group rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] overflow-hidden"
                  >
                    <summary className="list-none px-5 py-4 flex items-center justify-between gap-3 cursor-pointer">
                      <h3 className="m-0 title-3 text-[var(--ink-primary)]">{faq.question}</h3>
                      <ChevronDown className="h-4 w-4 text-[var(--ink-tertiary)] shrink-0 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="px-5 pb-4 pt-2 border-t border-[var(--border-subtle)] body-6 text-[var(--ink-secondary)]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}

/* ---------------- PROJECTS HUB ---------------- */
export function getProjectsHubMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.projectsHub.metaTitle,
    description: dict.pages.projectsHub.lead,
    path: "/projects",
    locale,
    ogImage: "/projects/project-16/122226802352572098.webp",
    keywords: [
      "we do charity completed projects",
      "audited charity campaigns bangladesh",
      "sirajganj moulvibazar mutual aid archive",
    ],
  });
}

export function ProjectsHubView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const pp = dict.pages.projectsHub;
  const projects = getProjects().map((p) => getLocalizedProject(p, locale));
  const projectsSchema = getProjectsListSchema(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
      />
      <ProjectsClient
        projects={projects}
        locale={locale}
        h1={pp.h1}
        lead={pp.lead}
        filterAllLabel={pp.filterAll}
        governanceTitle={dict.pages.governance.h1}
        spentLabel={dict.ui.common.spent}
        auditLabel={dict.ui.common.inspectAudit}
      />
    </>
  );
}

/* ---------------- PROJECT DETAIL ---------------- */
export function getProjectDetailMetadata(
  id: string,
  locale: LocaleCode = "en"
): Metadata {
  const raw = getProjects().find((p) => p.id === id);
  if (!raw) return {};
  const proj = getLocalizedProject(raw, locale);
  const firstPhoto = (raw.images || []).find((img) => !/\.(mp4|mov)$/i.test(img));
  return buildPageMetadata({
    title: `#${proj.project_number} ${proj.name}`,
    description: proj.outcome || proj.need || "Audited We Do Charity campaign in Bangladesh.",
    path: `/projects/${proj.id}`,
    locale,
    type: "article",
    ...(locale === "en" ? { useFileConventionOg: true } : { ogImage: firstPhoto }),
    ogAlt: proj.name,
    extraFacts: [
      `Campaign #${proj.project_number}`,
      `Geography: ${proj.geography}`,
      `Raised: ${Number(proj.raised_bdt || 0).toLocaleString()} BDT`,
      `Disbursed: ${Number(proj.spent_bdt || proj.raised_bdt || 0).toLocaleString()} BDT`,
      `Period: ${proj.date_range}`,
    ],
    keywords: [
      proj.name,
      proj.geography,
      String((proj as any).category || "Bangladesh direct aid"),
      "We Do Charity audited campaign",
    ],
  });
}

export function ProjectDetailView({
  id,
  locale = "en",
}: {
  id: string;
  locale?: LocaleCode;
}) {
  const rawProject = getProjects().find((p) => p.id === id);
  if (!rawProject) {
    notFound();
  }

  const dict = getSiteDictionary(locale);
  const project = getLocalizedProject(rawProject, locale);
  const projectSchema = getProjectDetailSchema(rawProject, locale);
  const related = getRelatedContentForProject(project.id);
  const localizedPillars = related.pillars.map((pil) => getLocalizedPillar(pil, locale));
  const projectVideos = getVideosForProject(project.id);

  const graphNodes: ConstellationNode[] = [
    ...localizedPillars.slice(0, 2).map((pil) => ({
      id: `pil-${pil.slug}`,
      label: pil.shortTitle,
      kind: "Pillar" as const,
      href: localizeHref(`/impact/${pil.slug}`, locale),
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
      <ProjectDetailClient
        project={project}
        locale={locale}
        donateLabel={dict.ui.common.donateNow}
      />

      <section className="py-16 px-6 border-t border-[var(--border-subtle)] bg-[var(--surface-canvas)]">
        <div className="mx-auto max-w-6xl space-y-12">
          <EntityMediaProofHub
            videos={projectVideos}
            locale={locale}
            heading={`#${project.project_number} • ${dict.ui.common.verifiedFieldMedia}`}
            contextLabel={`#${project.project_number} • ${project.geography}`}
          />

          <FieldWitnessVoices locale={locale} heading={dict.pages.home.voicesTitle} />

          <MiniKnowledgeGraphFigure
            centerTitle={`#${project.project_number} ${project.name}`}
            centerKind="Campaign"
            nodes={graphNodes}
            locale={locale}
          />

          {localizedPillars.length > 0 && (
            <div className="space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)] flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                <span>{dict.ui.nav.impact}</span>
              </span>
              <div className="flex flex-wrap gap-3">
                {localizedPillars.map((pil) => (
                  <Link
                    key={pil.slug}
                    href={localizeHref(`/impact/${pil.slug}`, locale)}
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
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)] flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                <span>
                  {dict.pages.blogHub.h1} ({related.blogs.length})
                </span>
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
                      <span className="caption-4 text-[var(--ink-tertiary)] mb-1">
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
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)] flex items-center gap-1.5">
                <Newspaper className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                <span>{dict.pages.newsHub.h1}</span>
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
