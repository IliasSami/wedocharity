import Link from "next/link";
import { Metadata } from "next";
import {
  getBlogs,
  getNews,
  getPillars,
  getProjects,
  getUpdates,
} from "@/lib/contentParser";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Complete HTML Sitemap & Entity Directory",
  description:
    "Full index of all pages, 6 impact focus areas, 19 verified campaigns, 60+ research studies, and newsroom dispatches on the We Do Charity Foundation platform.",
  path: "/sitemap.html",
});

export default function SitemapPage() {
  const pillars = getPillars();
  const projects = getProjects();
  const blogs = getBlogs();
  const news = getNews();
  const updates = getUpdates();

  const schema = getGenericWebPageSchema({
    path: "/sitemap.html",
    title: "Complete HTML Sitemap & Directory | We Do Charity",
    description:
      "Complete human and search crawler directory of all pages, pillars, campaigns, research articles, and dispatches.",
    pageType: "CollectionPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "HTML Sitemap", path: "/sitemap.html" },
    ],
  });

  const corePages = [
    { name: "Home", href: "/" },
    { name: "About We Do Charity", href: "/about" },
    { name: "Our Team & Leadership", href: "/about/team" },
    { name: "Partnerships & Alumni Batches", href: "/about/partnerships" },
    { name: "Governance & Dignity Charter", href: "/about/governance" },
    { name: "Our Impact Overview", href: "/impact" },
    { name: "Annual Audit Report (2024–2026)", href: "/annual-report" },
    { name: "Live Transparency Ledger", href: "/dashboard" },
    { name: "Donate (100% Direct)", href: "/donate" },
    { name: "Zakat Distribution Policy", href: "/zakat" },
    { name: "Apply / Nominate Household", href: "/apply" },
    { name: "Community Micro-Grants", href: "/apply/micro-grants" },
    { name: "Volunteer & Campus Network", href: "/volunteer" },
    { name: "3D Spatial Knowledge Atlas", href: "/atlas" },
    { name: "Media Gallery Archive", href: "/gallery" },
    { name: "Research Blog Index", href: "/blog" },
    { name: "Foundation Newsroom", href: "/news" },
    { name: "Field Updates Log", href: "/updates" },
    { name: "Frequently Asked Questions", href: "/faq" },
    { name: "Contact Desk", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Return & Refund Policy", href: "/refund" },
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
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Site Directory &amp; Entity Map
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">HTML Sitemap</h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              Complete human and crawler directory of every verified route across We Do Charity Foundation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <section className="surface-card rounded-3xl p-6 space-y-4">
              <h2 className="title-2 text-[var(--ink-primary)]">
                Core Foundation Pages ({corePages.length})
              </h2>
              <ul className="space-y-2 caption-1">
                {corePages.map((p) => (
                  <li key={p.href}>
                    <Link
                      href={p.href}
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
                Six Impact Pillars ({pillars.length})
              </h2>
              <ul className="space-y-2 caption-1">
                {pillars.map((pil) => (
                  <li key={pil.slug}>
                    <Link
                      href={`/impact/${pil.slug}`}
                      className="text-[var(--ink-secondary)] hover:text-[var(--accent-emerald)]"
                    >
                      {pil.title}
                    </Link>
                  </li>
                ))}
              </ul>

              <h2 className="title-2 text-[var(--ink-primary)] pt-4">
                Newsroom Dispatches ({news.length})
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
                Audited Campaigns ({projects.length})
              </h2>
              <ul className="space-y-2 caption-1">
                {projects.map((pr) => (
                  <li key={pr.id}>
                    <Link
                      href={`/projects/${pr.id}`}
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
              Research &amp; Insights Corpus ({blogs.length} Articles)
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
