import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HomeClient from "@/app/HomeClient";
import DashboardClient from "@/components/dashboard/DashboardClient";
import LazyVideo from "@/components/ui/LazyVideo";
import ArticleVisualFigure from "@/components/interactive/ArticleVisualFigure";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import FieldWitnessVoices from "@/components/interactive/FieldWitnessVoices";
import {
  getBlogs,
  getConfig,
  getGlobalStats,
  getNews,
  getPillars,
  getProjects,
} from "@/lib/contentParser";
import {
  getAboutSchema,
  getAnnualReportSchema,
  getDashboardSchema,
  getGenericWebPageSchema,
  getHomeSchema,
} from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import { OFFICIAL_YOUTUBE_VIDEOS } from "@/lib/entityNetwork";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { getUiMicroStrings } from "@/lib/i18n/uiStrings";
import {
  getLocalizedPillar,
  getLocalizedProject,
  getSiteDictionary,
} from "@/lib/i18n/dictionaries";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  EyeOff,
  FileCheck2,
  FileSpreadsheet,
  Handshake,
  Layers,
  MapPin,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";

/* ---------------- HOME ---------------- */
export function getHomeMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.home.metaTitle,
    absoluteTitle: true,
    description: dict.pages.home.lead,
    path: "/",
    locale,
    ogImage: "/projects/project-18/122233984802572098.webp",
    extraFacts: [dict.pages.home.proofLine],
    keywords: [
      "we do charity bangladesh",
      "100 percent direct donation charity",
      "zero overhead ngo bangladesh",
      "zakat and mutual aid sirajganj moulvibazar",
    ],
  });
}

export function HomeView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const homeSchema = getHomeSchema(locale);
  const config = getConfig();
  const stats = getGlobalStats();
  const projects = getProjects().map((p) => getLocalizedProject(p, locale));
  const pillars = getPillars().map((p) => getLocalizedPillar(p, locale));
  const latestBlogs = getBlogs().slice(0, 6);
  const latestNews = getNews().slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <HomeClient
        config={config}
        locale={locale}
        dict={dict}
        stats={stats}
        projects={projects}
        pillars={pillars}
        latestBlogs={latestBlogs}
        latestNews={latestNews}
      />
    </>
  );
}

/* ---------------- ABOUT ---------------- */
export function getAboutMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.about.metaTitle,
    description: dict.pages.about.lead,
    path: "/about",
    locale,
    ogImage: "/projects/project-10/122177916374572098.webp",
    keywords: [
      "about we do charity foundation",
      "youth led charity bangladesh",
      "100 percent donation model",
    ],
  });
}

export function AboutView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const ap = dict.pages.about;
  const siteData = getConfig();
  const founders = siteData.founders || [];
  const aboutSchema = getAboutSchema(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                {ap.eyebrow}
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">{ap.h1}</h1>
              <p className="body-3 text-[var(--ink-secondary)] max-w-2xl">{ap.lead}</p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={localizeHref("/about/team", locale)}
                  className="button-sm px-4 py-2.5 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)] inline-flex items-center gap-1.5"
                >
                  <Users className="h-4 w-4" />
                  <span>{dict.pages.team.metaTitle}</span>
                </Link>
                <Link
                  href={localizeHref("/about/governance", locale)}
                  className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] inline-flex items-center gap-1.5"
                >
                  <ShieldCheck className="h-4 w-4 text-[var(--accent-emerald)]" />
                  <span>{dict.pages.governance.h1}</span>
                </Link>
                <Link
                  href={localizeHref("/about/partnerships", locale)}
                  className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] inline-flex items-center gap-1.5"
                >
                  <Layers className="h-4 w-4" />
                  <span>{dict.pages.partnerships.h1}</span>
                </Link>
                <Link
                  href={localizeHref("/annual-report", locale)}
                  className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] inline-flex items-center gap-1.5"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>{dict.pages.annualReport.h1}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 surface-card rounded-3xl p-2">
              <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                <LazyVideo
                  src="https://pub-71a8f65ebded4b039b2330b002892a4b.r2.dev/projects/project-3/1245509093244578.mp4"
                  poster="/projects/project-10/122177916374572098.webp"
                  youtubeHdUrl="https://www.youtube.com/watch?v=0A1n644ss2Y"
                  youtubeHdLabel={dict.ui.common.watchHdYoutube}
                  controls
                  autoPlay={false}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <span className="caption-2 text-[var(--ink-secondary)]">
                  {dict.ui.common.verifiedFieldMedia}
                </span>
                <Link
                  href={localizeHref("/gallery", locale)}
                  className="caption-3 text-[var(--accent-emerald)]"
                >
                  {dict.pages.gallery.h1} →
                </Link>
              </div>
            </div>
          </div>

          {/* Three Foundational Pillars */}
          <section className="space-y-8">
            <h2 className="heading-3 text-[var(--ink-primary)]">{ap.pillarsHeading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ap.pillars.map((p) => (
                <div
                  key={p.num}
                  className="surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-3">
                    <span className="font-mono caption-3 text-[var(--ink-tertiary)]">
                      {p.num}
                    </span>
                    <h3 className="title-1 text-[var(--ink-primary)]">{p.title}</h3>
                    <p className="body-6 text-[var(--ink-secondary)]">{p.body}</p>
                  </div>
                  <Link
                    href={localizeHref(p.href, locale)}
                    className="caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
                  >
                    <span>{dict.ui.common.inspectAudit}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Co-Founders Snapshot */}
          <section className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="heading-3 text-[var(--ink-primary)]">{ap.foundersHeading}</h2>
              <Link
                href={localizeHref("/about/team", locale)}
                className="button-sm text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
              >
                <span>{dict.pages.team.metaTitle}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {founders.map((founder: any) => (
                <div key={founder.id} className="surface-card rounded-3xl p-2 flex flex-col">
                  <div className="relative h-60 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                    <Image
                      src={founder.image}
                      alt={founder.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <h3 className="title-3 text-[var(--ink-primary)]">
                      {locale === "bn" && founder.name_bn ? founder.name_bn : founder.name}
                    </h3>
                    <p className="caption-4 text-[var(--accent-emerald)]">
                      {locale === "bn" && founder.title_bn ? founder.title_bn : founder.title}
                    </p>
                    <p className="caption-2 text-[var(--ink-secondary)] line-clamp-3">
                      {locale === "bn" && founder.description_bn
                        ? founder.description_bn
                        : founder.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Tasteful Official Foundation Identity Banner */}
          <section className="surface-card rounded-3xl p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 relative h-40 sm:h-48 rounded-2xl overflow-hidden bg-zinc-950">
              <Image
                src="/brand/wedocharity-cover-dark.png"
                alt="We Do Charity Foundation official identity banner"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-2.5 px-2">
              <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
                ENTITY ID: https://wedocharity.com/#organization • GBP CID #36110182563957955
              </span>
              <h2 className="title-1 text-[var(--ink-primary)]">{dict.ui.brandLegal}</h2>
              <p className="body-6 text-[var(--ink-secondary)]">{dict.ui.footer.summary}</p>
            </div>
          </section>

          <FieldWitnessVoices locale={locale} heading={dict.pages.home.voicesTitle} />
        </div>
      </div>
    </>
  );
}

/* ---------------- TEAM ---------------- */
export function getTeamMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.team.metaTitle,
    description: dict.pages.team.lead,
    path: "/about/team",
    locale,
    ogImage: "/founders/ilias.webp",
    keywords: [
      "we do charity founders",
      "ilias sami rabbi miah mahin dipto",
      "zero salary charity leadership bangladesh",
    ],
  });
}

export function TeamView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const tp = dict.pages.team;
  const config = getConfig();
  const founders = config.founders || [];

  const schema = getGenericWebPageSchema({
    path: "/about/team",
    locale,
    title: `${tp.metaTitle} | We Do Charity`,
    description: tp.lead,
    pageType: "AboutPage",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.ui.nav.about, path: "/about" },
      { name: tp.metaTitle, path: "/about/team" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                Co-Founding Board &amp; District Hubs
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">{tp.h1}</h1>
              <p className="body-3 text-[var(--ink-secondary)]">{tp.lead}</p>
            </div>
            <div className="lg:col-span-5 surface-card rounded-3xl p-2">
              <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                <Image
                  src="/projects/project-7/122125305662572098.webp"
                  alt="We Do Charity regional field distribution crew in northern Bangladesh"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {founders.map((founder: any) => (
              <article
                key={founder.id}
                className="surface-card rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row gap-6 items-start"
              >
                <div className="relative h-36 w-36 rounded-2xl overflow-hidden bg-[var(--surface-subtle)] shrink-0">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-3">
                  <div>
                    <h2 className="title-1 text-[var(--ink-primary)]">
                      {locale === "bn" && founder.name_bn ? founder.name_bn : founder.name}
                    </h2>
                    <p className="caption-3 text-[var(--accent-emerald)] mt-0.5">
                      {locale === "bn" && founder.title_bn ? founder.title_bn : founder.title}
                    </p>
                  </div>
                  <p className="body-6 text-[var(--ink-secondary)]">
                    {locale === "bn" && founder.description_bn
                      ? founder.description_bn
                      : founder.description}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    {founder.id === "ilias-ahmed" && (
                      <a
                        href="https://iliassami.com/about"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-0.5"
                      >
                        iliassami.com <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {founder.socials?.linkedin && (
                      <a
                        href={founder.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                      >
                        LinkedIn <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {founder.socials?.facebook && (
                      <a
                        href={founder.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                      >
                        Facebook <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section className="space-y-8">
            <h2 className="heading-3 text-[var(--ink-primary)]">{tp.hubsHeading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {tp.hubs.map((hub) => (
                <div key={hub.district} className="surface-card rounded-3xl p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-[var(--accent-emerald)] caption-3">
                    <MapPin className="h-4 w-4" />
                    <span>{hub.district}</span>
                  </div>
                  <h3 className="title-2 text-[var(--ink-primary)]">{hub.lead}</h3>
                  <p className="body-6 text-[var(--ink-secondary)]">{hub.scope}</p>
                </div>
              ))}
            </div>
          </section>

          <EntityMediaProofHub
            videos={OFFICIAL_YOUTUBE_VIDEOS.slice(0, 3)}
            locale={locale}
            heading={dict.ui.common.verifiedFieldMedia}
            contextLabel="Google Business Profile • YouTube • Facebook"
            showGbpMapDefault={true}
          />
        </div>
      </div>
    </>
  );
}

/* ---------------- PARTNERSHIPS ---------------- */
export function getPartnershipsMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.partnerships.metaTitle,
    description: dict.pages.partnerships.lead,
    path: "/about/partnerships",
    locale,
    ogImage: "/projects/project-19/122237695898572098.webp",
    keywords: [
      "ssc batch charity collaboration bangladesh",
      "bangladesh seo community philanthropy",
      "co sponsor rural charity project",
    ],
  });
}

export function PartnershipsView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const pp = dict.pages.partnerships;
  const projects = getProjects().map((p) => getLocalizedProject(p, locale));
  const findProj = (id: string) => projects.find((p) => p.id === id);

  const schema = getGenericWebPageSchema({
    path: "/about/partnerships",
    locale,
    title: `${pp.metaTitle} | We Do Charity`,
    description: pp.lead,
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.ui.nav.about, path: "/about" },
      { name: pp.h1, path: "/about/partnerships" },
    ],
  });

  const cards = [
    {
      proj: findProj("orphan-iftar-eid-gifts-ssc-2020-batch-collaboration"),
      image: "/projects/project-19/122237695898572098.webp",
      tag: "#04 & #19 • Sirajganj • SSC 2020 Batch",
    },
    {
      proj: findProj("madrasa-second-support-kushtia"),
      image: "/projects/project-6/122144429300572098.webp",
      tag: "#06 • Kushtia • SEO Practitioner Circle",
    },
    {
      proj: findProj("sirajganj-madrasa-bookshelf-bedding-feast"),
      image: "/projects/project-8/122141791688572098.webp",
      tag: "#01, #08, #14 & #15 • Sirajganj Madrasa",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="max-w-3xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              Pillar 03 • Peer &amp; Alumni Mobilization
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">{pp.h1}</h1>
            <p className="body-3 text-[var(--ink-secondary)]">{pp.lead}</p>
          </div>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {cards.map((c) => (
              <article key={c.tag} className="surface-card rounded-3xl p-2 flex flex-col">
                <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                  <Image
                    src={c.image}
                    alt={c.proj?.name || c.tag}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow space-y-3">
                  <span className="caption-4 font-mono text-[var(--ink-tertiary)]">{c.tag}</span>
                  <h2 className="title-2 text-[var(--ink-primary)]">{c.proj?.name}</h2>
                  <p className="body-6 text-[var(--ink-secondary)] flex-grow">
                    {c.proj?.outcome}
                  </p>
                  {c.proj && (
                    <Link
                      href={localizeHref(`/projects/${c.proj.id}`, locale)}
                      className="pt-3 border-t border-[var(--border-subtle)] caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center justify-between"
                    >
                      <span>{dict.ui.common.inspectAudit}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </section>

          <section className="surface-card rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
                <Handshake className="h-4 w-4" />
                <span>0% Fee Batch Sponsorship</span>
              </div>
              <h2 className="heading-4 text-[var(--ink-primary)]">{pp.ctaTitle}</h2>
              <p className="body-6 text-[var(--ink-secondary)]">{pp.ctaBody}</p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href={localizeHref("/contact", locale)}
                className="button-md py-3.5 px-6 rounded-full cta-emerald text-center inline-flex items-center justify-center gap-2"
              >
                <span>{dict.pages.contact.h1}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={localizeHref("/apply/micro-grants", locale)}
                className="button-sm py-3 px-6 rounded-full border border-[var(--border-strong)] text-[var(--ink-primary)] text-center inline-flex items-center justify-center gap-2"
              >
                <Users className="h-4 w-4" />
                <span>{dict.pages.microGrants.h1}</span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

/* ---------------- GOVERNANCE ---------------- */
export function getGovernanceMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.governance.metaTitle,
    description: dict.pages.governance.lead,
    path: "/about/governance",
    locale,
    ogImage: "/projects/project-5/122111856626572098.webp",
    keywords: [
      "beneficiary dignity charter bangladesh",
      "100 percent donation covenant",
      "ethical charity governance non clinical",
    ],
  });
}

export function GovernanceView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const gp = dict.pages.governance;
  const icons = [ShieldCheck, EyeOff, Scale, FileCheck2];

  const schema = getGenericWebPageSchema({
    path: "/about/governance",
    locale,
    title: `${gp.metaTitle} | We Do Charity`,
    description: gp.lead,
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.ui.nav.about, path: "/about" },
      { name: gp.h1, path: "/about/governance" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-5xl space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                Binding Operating Charter
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">{gp.h1}</h1>
              <p className="body-3 text-[var(--ink-secondary)]">{gp.lead}</p>
            </div>
            <div className="lg:col-span-5 surface-card rounded-3xl p-2">
              <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                <Image
                  src="/projects/project-5/122111856626572098.webp"
                  alt="Structural shelter and concrete sanitary toilet documentation without exploitative close-ups"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="p-3 caption-4 text-[var(--ink-secondary)]">
                Dignity-first structural documentation • Campaign #11 (Moulvibazar)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gp.articles.map((art, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <section key={art.code} className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono caption-4 text-[var(--ink-tertiary)]">
                      {art.code}
                    </span>
                    <Icon className="h-5 w-5 text-[var(--accent-emerald)]" />
                  </div>
                  <h2 className="heading-5 text-[var(--ink-primary)]">{art.title}</h2>
                  <ul className="space-y-3">
                    {art.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 body-6 text-[var(--ink-secondary)]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-1" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          <div className="surface-card rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="title-1 text-[var(--ink-primary)]">
                {dict.pages.annualReport.h1}
              </h2>
              <p className="caption-2 text-[var(--ink-secondary)] mt-1">
                {dict.pages.annualReport.lead}
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <Link
                href={localizeHref("/annual-report", locale)}
                className="button-sm px-5 py-2.5 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)]"
              >
                {dict.ui.nav.ledger}
              </Link>
              <Link
                href={localizeHref("/dashboard", locale)}
                className="button-sm px-5 py-2.5 rounded-full border border-[var(--border-strong)] text-[var(--ink-primary)]"
              >
                {dict.ui.common.inspectLedger}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- ANNUAL REPORT ---------------- */
export function getAnnualReportMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.annualReport.metaTitle,
    description: dict.pages.annualReport.lead,
    path: "/annual-report",
    locale,
    ogImage: "/projects/project-17/122226534944572098.webp",
    keywords: [
      "we do charity annual report 2026",
      "bangladesh charity financial audit",
      "791976 bdt mutual aid ledger",
      "zero overhead ngo report",
    ],
  });
}

export function AnnualReportView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const ms = getUiMicroStrings(locale);
  const arp = dict.pages.annualReport;
  const stats = getGlobalStats();
  const projects = [...getProjects()]
    .sort((a, b) => a.project_number - b.project_number)
    .map((p) => getLocalizedProject(p, locale));
  const schema = getAnnualReportSchema(locale);

  const totalRaised = projects.reduce((s, p) => s + (Number(p.raised_bdt) || 0), 0);
  const totalSpent = projects.reduce((s, p) => s + (Number(p.spent_bdt) || 0), 0);
  const netReserve = Math.max(0, totalRaised - totalSpent);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                Consolidated Multi-Year Ledger • Oct 2024 - Dec 2026
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">{arp.h1}</h1>
              <p className="body-3 text-[var(--ink-secondary)]">{arp.lead}</p>
            </div>
            <div className="lg:col-span-5 surface-card rounded-3xl p-2">
              <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                <Image
                  src="/projects/project-17/122226534944572098.webp"
                  alt="Audited rural house reconstruction in Sirajganj (Campaign #17)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="p-3 caption-4 text-[var(--ink-secondary)]">
                Campaign #17 • Rahela Chachi Complete Shelter Reconstruction (৳40,650 BDT)
              </p>
            </div>
          </div>

          {/* Executive Summary Figures */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">{arp.grossLabel}</span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1" dir="ltr">
                ৳{totalRaised.toLocaleString()}
              </p>
              <span className="caption-5 text-[var(--ink-secondary)]">
                {projects.length} {dict.ui.common.campaigns}
              </span>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">{arp.spentLabel}</span>
              <p className="heading-4 font-mono text-[var(--accent-emerald)] mt-1" dir="ltr">
                ৳{totalSpent.toLocaleString()}
              </p>
              <span className="caption-5 text-[var(--ink-secondary)]">100% Direct</span>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">{arp.reserveLabel}</span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1" dir="ltr">
                ৳{netReserve.toLocaleString()}
              </p>
              <span className="caption-5 text-[var(--ink-secondary)]">
                {netReserve === 0 ? ms.reserveNote : "Zakat Tamlik Pool"}
              </span>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">{arp.overheadLabel}</span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1" dir="ltr">
                100% (৳0 Cut)
              </p>
              <span className="caption-5 text-[var(--ink-secondary)]">0.00% Fee</span>
            </div>
          </div>

          <ArticleVisualFigure
            figureTitle={arp.scheduleHeading}
            figureSubtitle={arp.lead}
            locale={locale}
            campaigns={[...projects]
              .sort((a, b) => (Number(b.raised_bdt) || 0) - (Number(a.raised_bdt) || 0))
              .slice(0, 8)
              .map((p) => ({
                id: p.id,
                label: `#${p.project_number} ${p.name}`,
                raisedBdt: Number(p.raised_bdt) || 0,
                spentBdt: Number(p.spent_bdt) || Number(p.raised_bdt) || 0,
                geography: p.geography,
              }))}
          />

          <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="heading-5 text-[var(--ink-primary)]">{arp.varianceHeading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 body-6 text-[var(--ink-secondary)]">
              <div className="space-y-2">
                <h3 className="title-3 text-[var(--ink-primary)]">{arp.varianceOverrunTitle}</h3>
                <p>{arp.varianceOverrunBody}</p>
              </div>
              <div className="space-y-2">
                <h3 className="title-3 text-[var(--ink-primary)]">{arp.varianceSurplusTitle}</h3>
                <p>{arp.varianceSurplusBody}</p>
              </div>
            </div>
          </section>

          <section className="surface-card rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <h2 className="heading-6 text-[var(--ink-primary)]">{arp.scheduleHeading}</h2>
              <Link
                href="/api/knowledge-graph"
                className="caption-4 font-mono text-[var(--accent-emerald)] hover:underline shrink-0"
              >
                JSON →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] caption-3 text-[var(--ink-secondary)]">
                    <th className="p-4">#</th>
                    <th className="p-4">{dict.ui.common.campaign}</th>
                    <th className="p-4">Hub</th>
                    <th className="p-4">Period</th>
                    <th className="p-4 text-end">{dict.ui.common.raised}</th>
                    <th className="p-4 text-end">{dict.ui.common.spent}</th>
                    <th className="p-4 text-end">{dict.ui.common.inspectAudit}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] caption-1">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-[var(--surface-subtle)]/50">
                      <td className="p-4 font-mono text-[var(--ink-tertiary)]" dir="ltr">
                        P{String(p.project_number).padStart(2, "0")}
                      </td>
                      <td className="p-4 font-semibold text-[var(--ink-primary)]">{p.name}</td>
                      <td className="p-4 text-[var(--ink-secondary)]">{p.geography}</td>
                      <td className="p-4 font-mono caption-4 text-[var(--ink-tertiary)]" dir="ltr">
                        {p.date_range}
                      </td>
                      <td className="p-4 text-end font-mono" dir="ltr">
                        ৳{(Number(p.raised_bdt) || 0).toLocaleString()}
                      </td>
                      <td className="p-4 text-end font-mono text-[var(--accent-emerald)]" dir="ltr">
                        ৳{(Number(p.spent_bdt) || 0).toLocaleString()}
                      </td>
                      <td className="p-4 text-end">
                        <Link
                          href={localizeHref(`/projects/${p.id}`, locale)}
                          className="inline-flex items-center gap-1 caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)]"
                        >
                          <span>{dict.ui.common.inspectAudit}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[var(--surface-subtle)] font-semibold">
                    <td className="p-4" colSpan={4}>
                      {stats.completed_projects || projects.length} {dict.ui.common.campaigns}
                    </td>
                    <td className="p-4 text-end font-mono" dir="ltr">
                      ৳{totalRaised.toLocaleString()}
                    </td>
                    <td className="p-4 text-end font-mono text-[var(--accent-emerald)]" dir="ltr">
                      ৳{totalSpent.toLocaleString()}
                    </td>
                    <td className="p-4 text-end font-mono caption-4 text-[var(--ink-secondary)]">
                      0%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

/* ---------------- DASHBOARD ---------------- */
export function getDashboardMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.dashboard.metaTitle,
    description: dict.pages.dashboard.lead,
    path: "/dashboard",
    locale,
    ogImage: "/projects/project-16/122226802352572098.webp",
    keywords: [
      "we do charity transparency dashboard",
      "open ngo financial ledger bangladesh",
      "100 percent donation audit trail",
    ],
  });
}

export function DashboardView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const dp = dict.pages.dashboard;
  const projects = getProjects().map((p) => getLocalizedProject(p, locale));
  const globalStats = getGlobalStats();
  const schema = getDashboardSchema(locale);

  const formattedProjects = projects.map((p) => ({
    id: p.id,
    project_number: p.project_number,
    name: p.name,
    date_range: p.date_range,
    raised_bdt: Number(p.raised_bdt) || 0,
    spent_bdt: Number(p.spent_bdt) || 0,
    status: p.status,
    geography: p.geography,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <DashboardClient
        initialProjects={formattedProjects}
        initialRaised={globalStats.total_raised}
        initialSpent={globalStats.total_spent}
        locale={locale}
        h1={dp.h1}
        lead={dp.lead}
        syncLabel={dp.syncButton}
        syncedLabel={dp.syncedButton}
        raisedLabel={dict.ui.common.raised}
        spentLabel={dict.ui.common.spent}
        auditLabel={dict.ui.common.inspectAudit}
      />
    </>
  );
}
