import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getNews, getUpdates } from "@/lib/contentParser";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import { ArrowUpRight, Newspaper } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Newsroom, Press Dispatches & Milestone Releases",
  description:
    "Official press dispatches, campaign completion notices, governance updates, and financial audit announcements from We Do Charity Foundation in Bangladesh.",
  path: "/news",
  keywords: [
    "we do charity newsroom",
    "bangladesh charity press releases",
    "humanitarian field dispatches sirajganj moulvibazar",
  ],
});

export default function NewsIndexPage() {
  const news = getNews();
  const updates = getUpdates();

  const schema = getGenericWebPageSchema({
    path: "/news",
    title: "Foundation Newsroom & Official Dispatches | We Do Charity",
    description:
      "Chronological newsroom releases, audit notices, and field dispatches from We Do Charity Foundation.",
    pageType: "CollectionPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "Newsroom", path: "/news" },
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
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-1.5">
              <Newspaper className="h-3.5 w-3.5" /> Official Announcements
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              Foundation Newsroom
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              Verified dispatches, seasonal campaign completions, governance charters, and audit releases from our operations hubs in Dhaka, Sirajganj, Moulvibazar, and Kushtia.
            </p>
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
                  <span className="absolute top-3 left-3 glass-island rounded-full px-3 py-1 caption-4 text-[var(--ink-primary)]">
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
                    <span>Read Official Dispatch</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {updates.length > 0 && (
            <section className="space-y-5 pt-6 border-t border-[var(--border-subtle)]">
              <h2 className="heading-5 text-[var(--ink-primary)]">Short Field Notes Archive</h2>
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
