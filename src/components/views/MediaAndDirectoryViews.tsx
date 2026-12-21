import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GalleryClient from "@/app/gallery/GalleryClient";
import BlogHubClient from "@/app/blog/BlogHubClient";
import AtlasClientWrapper from "@/app/atlas/AtlasClientWrapper";
import {
  getBlogs,
  getNews,
  getPillars,
  getProjects,
  getUpdates,
} from "@/lib/contentParser";
import { buildAtlasSeeds } from "@/lib/knowledgeGraph";
import {
  getAtlasSchema,
  getGallerySchema,
  getGenericWebPageSchema,
  getPrivacySchema,
  getRefundSchema,
  getTermsSchema,
} from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import {
  LOCALE_MAP,
  SUPPORTED_LOCALES,
  localizeHref,
  type LocaleCode,
} from "@/lib/i18n/config";
import {
  getLocalizedPillar,
  getLocalizedProject,
  getSiteDictionary,
} from "@/lib/i18n/dictionaries";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Eye,
  HelpCircle,
  Lock,
  Mail,
  Newspaper,
  Search,
  Shield,
} from "lucide-react";

/* ---------------- GALLERY ---------------- */
export function getGalleryMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.gallery.metaTitle,
    description: dict.pages.gallery.lead,
    path: "/gallery",
    locale,
    ogImage: "/projects/project-16/122226802352572098.webp",
    keywords: [
      "we do charity media gallery",
      "bangladesh fieldwork photos videos",
      "dignity first charity photography",
    ],
  });
}

export function GalleryView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const projects = getProjects().map((p) => getLocalizedProject(p, locale));
  const allMedia = projects.flatMap((project) => {
    const fallbackPoster =
      (project.images || []).find((s: string) => !/\.(mp4|mov)$/i.test(s)) || "";
    return (project.images || []).map((img: string) => ({
      src: img,
      poster: /\.(mp4|mov)$/i.test(img) ? fallbackPoster : undefined,
      projectName: project.name,
      projectId: project.id,
    }));
  });
  const gallerySchema = getGallerySchema(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <GalleryClient
        allMedia={allMedia}
        locale={locale}
        h1={dict.pages.gallery.h1}
        lead={dict.pages.gallery.lead}
        auditLabel={dict.ui.common.inspectAudit}
      />
    </>
  );
}

/* ---------------- BLOG HUB ---------------- */
export function getBlogHubMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.blogHub.metaTitle,
    description: dict.pages.blogHub.lead,
    path: "/blog",
    locale,
    ogImage: "/projects/project-10/122177916374572098.webp",
    keywords: [
      "bangladesh philanthropy research blog",
      "rural wash housing zakat field studies",
      "zero overhead charity cost benchmarks",
    ],
  });
}

export function BlogHubView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const bp = dict.pages.blogHub;
  const blogs = getBlogs();
  const pillars = getPillars().map((p) => getLocalizedPillar(p, locale));

  const schema = getGenericWebPageSchema({
    path: "/blog",
    locale,
    title: `${bp.metaTitle} | We Do Charity`,
    description: bp.lead,
    pageType: "CollectionPage",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: bp.h1, path: "/blog" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              64 Empirical Field Studies • 6 Pillars
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">{bp.h1}</h1>
            <p className="body-3 text-[var(--ink-secondary)]">{bp.lead}</p>
            {locale !== "en" && (
              <p className="caption-2 text-[var(--ink-tertiary)]">
                {dict.ui.common.englishPrimaryNote}
              </p>
            )}
          </div>

          <BlogHubClient blogs={blogs} pillars={pillars} locale={locale} />
        </div>
      </div>
    </>
  );
}

/* ---------------- NEWS HUB ---------------- */
export function getNewsHubMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.newsHub.metaTitle,
    description: dict.pages.newsHub.lead,
    path: "/news",
    locale,
    ogImage: "/projects/project-18/122233984802572098.webp",
    keywords: [
      "we do charity newsroom",
      "bangladesh charity press releases",
      "humanitarian field dispatches sirajganj moulvibazar",
    ],
  });
}

export function NewsHubView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const np = dict.pages.newsHub;
  const news = getNews();
  const updates = getUpdates();

  const schema = getGenericWebPageSchema({
    path: "/news",
    locale,
    title: `${np.metaTitle} | We Do Charity`,
    description: np.lead,
    pageType: "CollectionPage",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: np.h1, path: "/news" },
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
          <div className="max-w-3xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)] flex items-center gap-1.5">
              <Newspaper className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
              <span>{dict.ui.nav.researchNews}</span>
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">{np.h1}</h1>
            <p className="body-3 text-[var(--ink-secondary)]">{np.lead}</p>
            {locale !== "en" && (
              <p className="caption-2 text-[var(--ink-tertiary)]">
                {dict.ui.common.englishPrimaryNote}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news.map((item) => (
              <article
                key={item.slug}
                className="group surface-card rounded-3xl p-2 flex flex-col hover:shadow-[var(--shadow-floating)] transition-shadow"
              >
                <Link
                  href={`/news/${item.slug}`}
                  className="relative h-56 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)] block"
                >
                  <Image
                    src={item.heroImage}
                    alt={item.heroAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 start-3 glass-island rounded-full px-3 py-1 caption-4 text-[var(--ink-primary)]">
                    {item.category}
                  </span>
                </Link>
                <div className="p-5 flex flex-col flex-grow space-y-3">
                  <div className="flex items-center justify-between caption-4 font-mono text-[var(--ink-tertiary)]">
                    <span>{item.location}</span>
                    <span>{item.publishedAt}</span>
                  </div>
                  <h2 className="heading-6 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] transition-colors">
                    <Link href={`/news/${item.slug}`}>{item.title}</Link>
                  </h2>
                  <p className="body-6 text-[var(--ink-secondary)] flex-grow">
                    {item.excerpt}
                  </p>
                  <Link
                    href={`/news/${item.slug}`}
                    className="pt-3 border-t border-[var(--border-subtle)] caption-3 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] inline-flex items-center justify-between"
                  >
                    <span>{dict.ui.common.readStudy}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {updates.length > 0 && (
            <section className="space-y-5 pt-6 border-t border-[var(--border-subtle)]">
              <h2 className="heading-5 text-[var(--ink-primary)]">Field Notes</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {updates.map((u) => (
                  <Link
                    key={u.slug}
                    href={`/updates/${u.slug}`}
                    className="surface-card rounded-2xl p-5 hover:border-[var(--border-strong)] space-y-2"
                  >
                    <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
                      {u.date} • {u.category}
                    </span>
                    <h3 className="title-3 text-[var(--ink-primary)]">{u.title}</h3>
                    <p className="caption-2 text-[var(--ink-secondary)] line-clamp-2">
                      {u.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}

/* ---------------- ATLAS (VISIBLE SSR DIRECTORY + INTERACTIVE 3D STUDIO) ---------------- */
export function getAtlasMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.atlas.metaTitle,
    description: dict.pages.atlas.lead,
    path: "/atlas",
    locale,
    ogImage: "/projects/project-16/122226802352572098.webp",
    keywords: [
      "3d charity impact map bangladesh",
      "we do charity knowledge graph",
      "interactive ngo audit ledger",
      "spatial transparency atlas",
    ],
  });
}

export function AtlasView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const seeds = buildAtlasSeeds();
  const schema = getAtlasSchema(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AtlasClientWrapper seeds={seeds} />

      {/* Visible, Crawlable Pure-SSR Knowledge Graph Entity Directory below the 3D viewport */}
      <section
        aria-label="Complete Knowledge Graph Entity Directory"
        className="px-6 py-16 bg-[var(--surface-canvas)] border-t border-[var(--border-subtle)]"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <h1 className="heading-3 text-[var(--ink-primary)]">
                {dict.pages.atlas.h1}
              </h1>
              <p className="body-6 text-[var(--ink-secondary)]">
                {dict.pages.atlas.lead} ({seeds.length} entities)
              </p>
            </div>
            <Link
              href={localizeHref("/", locale)}
              className="button-sm px-4 py-2 rounded-full surface-card text-[var(--ink-primary)] inline-flex items-center gap-1.5 self-start"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{dict.ui.brandName}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {seeds.map((node) => (
              <Link
                key={node.key}
                href={localizeHref(node.url, locale)}
                className="surface-card rounded-2xl p-3.5 hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between gap-1"
              >
                <span className="caption-5 font-mono uppercase text-[var(--accent-emerald)]">
                  {node.kind}
                </span>
                <span className="caption-1 font-medium text-[var(--ink-primary)] line-clamp-1">
                  {node.title}
                </span>
                <span className="caption-4 text-[var(--ink-secondary)] line-clamp-1">
                  {node.subtitle}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- LEGAL VIEWS (PRIVACY, TERMS, REFUND) ---------------- */
export function getLegalMetadata(
  kind: "privacy" | "terms" | "refund",
  locale: LocaleCode = "en"
): Metadata {
  const dict = getSiteDictionary(locale);
  const lp = dict.pages[kind];
  return buildPageMetadata({
    title: lp.metaTitle,
    description: lp.sections.map((s) => s.body).join(" "),
    path: `/${kind}`,
    locale,
  });
}

export function LegalView({
  kind,
  locale = "en",
}: {
  kind: "privacy" | "terms" | "refund";
  locale?: LocaleCode;
}) {
  const dict = getSiteDictionary(locale);
  const lp = dict.pages[kind];
  const schema =
    kind === "privacy"
      ? getPrivacySchema(locale)
      : kind === "terms"
        ? getTermsSchema(locale)
        : getRefundSchema(locale);
  const icons = [Eye, Shield, Lock, Mail, AlertCircle, HelpCircle];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-24 px-6">
        <div className="mx-auto max-w-3xl space-y-12">
          <div className="space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              {dict.ui.brandLegal}
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">{lp.h1}</h1>
            <p className="caption-1 text-[var(--ink-secondary)] font-mono">{lp.effective}</p>
          </div>

          <div className="space-y-6">
            {lp.sections.map((sec, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <section
                  key={sec.title}
                  className="surface-card rounded-3xl p-6 sm:p-8 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h2 className="title-2 text-[var(--ink-primary)]">{sec.title}</h2>
                  </div>
                  <p className="body-6 text-[var(--ink-secondary)]">{sec.body}</p>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- HTML SITEMAP ---------------- */
export function getHtmlSitemapMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.sitemapHtml.metaTitle,
    description: dict.pages.sitemapHtml.lead,
    path: "/sitemap.html",
    locale,
  });
}

export function HtmlSitemapView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const sp = dict.pages.sitemapHtml;
  const pillars = getPillars().map((p) => getLocalizedPillar(p, locale));
  const projects = getProjects().map((p) => getLocalizedProject(p, locale));
  const blogs = getBlogs();
  const news = getNews();
  const updates = getUpdates();

  const schema = getGenericWebPageSchema({
    path: "/sitemap.html",
    locale,
    title: `${sp.metaTitle} | We Do Charity`,
    description: sp.lead,
    pageType: "CollectionPage",
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: sp.h1, path: "/sitemap.html" },
    ],
  });

  const corePages = [
    { name: dict.pages.home.metaTitle, href: "/" },
    { name: dict.pages.about.h1, href: "/about" },
    { name: dict.pages.team.metaTitle, href: "/about/team" },
    { name: dict.pages.partnerships.h1, href: "/about/partnerships" },
    { name: dict.pages.governance.h1, href: "/about/governance" },
    { name: dict.pages.impactHub.h1, href: "/impact" },
    { name: dict.pages.annualReport.h1, href: "/annual-report" },
    { name: dict.pages.dashboard.h1, href: "/dashboard" },
    { name: dict.pages.donate.h1, href: "/donate" },
    { name: dict.pages.zakat.h1, href: "/zakat" },
    { name: dict.pages.apply.h1, href: "/apply" },
    { name: dict.pages.microGrants.h1, href: "/apply/micro-grants" },
    { name: dict.pages.volunteer.h1, href: "/volunteer" },
    { name: dict.pages.atlas.h1, href: "/atlas" },
    { name: dict.pages.gallery.h1, href: "/gallery" },
    { name: dict.pages.blogHub.h1, href: "/blog" },
    { name: dict.pages.newsHub.h1, href: "/news" },
    { name: dict.pages.faq.h1, href: "/faq" },
    { name: dict.pages.contact.h1, href: "/contact" },
    { name: dict.pages.privacy.h1, href: "/privacy" },
    { name: dict.pages.terms.h1, href: "/terms" },
    { name: dict.pages.refund.h1, href: "/refund" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-14">
          <div className="space-y-3">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              8 Languages • 480+ Canonical Routes
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">{sp.h1}</h1>
            <p className="body-3 text-[var(--ink-secondary)]">{sp.lead}</p>

            {/* International Subfolder Hubs */}
            <div className="flex flex-wrap gap-2 pt-2">
              {SUPPORTED_LOCALES.map((code) => (
                <Link
                  key={code}
                  href={localizeHref("/", code)}
                  className={`px-3 py-1.5 rounded-full caption-3 border transition-colors ${
                    code === locale
                      ? "bg-[var(--ink-primary)] text-[var(--surface-canvas)] border-[var(--ink-primary)]"
                      : "surface-card text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {LOCALE_MAP[code].nativeLabel} ({code.toUpperCase()})
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <section className="surface-card rounded-3xl p-6 space-y-4">
              <h2 className="title-2 text-[var(--ink-primary)]">
                {dict.ui.footer.colFoundation} ({corePages.length})
              </h2>
              <ul className="space-y-2 caption-1">
                {corePages.map((p) => (
                  <li key={p.href}>
                    <Link
                      href={localizeHref(p.href, locale)}
                      className="text-[var(--ink-secondary)] hover:text-[var(--accent-emerald)]"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="surface-card rounded-3xl p-6 space-y-4">
              <h2 className="title-2 text-[var(--ink-primary)]">
                {dict.ui.nav.impact} ({pillars.length})
              </h2>
              <ul className="space-y-2 caption-1">
                {pillars.map((pil) => (
                  <li key={pil.slug}>
                    <Link
                      href={localizeHref(`/impact/${pil.slug}`, locale)}
                      className="text-[var(--ink-secondary)] hover:text-[var(--accent-emerald)]"
                    >
                      {pil.title}
                    </Link>
                  </li>
                ))}
              </ul>

              <h2 className="title-2 text-[var(--ink-primary)] pt-4">
                {dict.pages.newsHub.h1} ({news.length})
              </h2>
              <ul className="space-y-2 caption-1">
                {news.map((n) => (
                  <li key={n.slug}>
                    <Link
                      href={`/news/${n.slug}`}
                      className="text-[var(--ink-secondary)] hover:text-[var(--accent-emerald)]"
                    >
                      {n.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="surface-card rounded-3xl p-6 space-y-4">
              <h2 className="title-2 text-[var(--ink-primary)]">
                {dict.ui.nav.projects} ({projects.length})
              </h2>
              <ul className="space-y-2 caption-1">
                {projects.map((pr) => (
                  <li key={pr.id}>
                    <Link
                      href={localizeHref(`/projects/${pr.id}`, locale)}
                      className="text-[var(--ink-secondary)] hover:text-[var(--accent-emerald)]"
                    >
                      #{pr.project_number} {pr.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {updates.length > 0 && (
                <>
                  <h2 className="title-2 text-[var(--ink-primary)] pt-4">
                    Field Notes ({updates.length})
                  </h2>
                  <ul className="space-y-2 caption-1">
                    {updates.map((u) => (
                      <li key={u.slug}>
                        <Link
                          href={`/updates/${u.slug}`}
                          className="text-[var(--ink-secondary)] hover:text-[var(--accent-emerald)]"
                        >
                          {u.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>
          </div>

          <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="heading-5 text-[var(--ink-primary)]">
              {dict.pages.blogHub.h1} ({blogs.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 caption-1">
              {blogs.map((b) => (
                <Link
                  key={b.slug}
                  href={`/blog/${b.slug}`}
                  className="text-[var(--ink-secondary)] hover:text-[var(--accent-emerald)] py-1 border-b border-[var(--border-subtle)]"
                >
                  {b.title}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

/* ---------------- NOT FOUND VIEW ---------------- */
export function NotFoundView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-6 pt-28 pb-16">
      <div className="max-w-lg w-full surface-card rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <span className="inline-block font-mono caption-3 px-3 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
          HTTP 404 • ROUTE NOT FOUND
        </span>
        <h1 className="heading-3 text-[var(--ink-primary)]">
          This route does not exist in our ledger
        </h1>
        <p className="body-6 text-[var(--ink-secondary)]">
          The page you requested may have moved to a canonical slug or does not exist. Explore our verified campaigns, research studies, or Spatial Atlas below.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href={localizeHref("/", locale)}
            className="w-full sm:w-auto button-sm px-5 py-3 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)] inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{dict.ui.brandName}</span>
          </Link>
          <Link
            href={localizeHref("/projects", locale)}
            className="w-full sm:w-auto button-sm px-5 py-3 rounded-full border border-[var(--border-strong)] text-[var(--ink-primary)] inline-flex items-center justify-center gap-2"
          >
            <Search className="h-4 w-4" />
            <span>{dict.ui.nav.projects}</span>
          </Link>
          <Link
            href={localizeHref("/atlas", locale)}
            className="w-full sm:w-auto button-sm px-5 py-3 rounded-full border border-[var(--border-strong)] text-[var(--accent-emerald)] inline-flex items-center justify-center gap-2"
          >
            <Compass className="h-4 w-4" />
            <span>{dict.ui.nav.atlas}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
