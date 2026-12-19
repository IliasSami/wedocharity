import { getUpdates } from "@/lib/contentParser";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowLeft, ArrowUpRight, Tag } from "lucide-react";
import MarkdownRenderer from "@/components/ui/MarkdownRenderer";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const allUpdates = getUpdates();
  return allUpdates.map((update) => ({
    slug: update.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const update = getUpdates().find((u) => u.slug === resolvedParams.slug);

  if (!update) {
    return { title: "Update Not Found" };
  }

  return {
    title: update.title,
    description: update.excerpt,
    alternates: {
      canonical: `https://wedocharity.com/updates/${update.slug}`,
    },
    openGraph: {
      title: update.title,
      description: update.excerpt,
      url: `https://wedocharity.com/updates/${update.slug}`,
      images:
        update.images && update.images.length > 0
          ? [{ url: update.images[0] }]
          : [{ url: "/wedocharity_og_cover_branded.jpg" }],
      type: "article",
    },
  };
}

export default async function UpdatePage({ params }: Props) {
  const resolvedParams = await params;
  const update = getUpdates().find((u) => u.slug === resolvedParams.slug);

  if (!update) {
    notFound();
  }

  const schema = getGenericWebPageSchema({
    path: `/updates/${update.slug}`,
    title: `${update.title} | We Do Charity`,
    description: update.excerpt,
    trail: [
      { name: "Home", path: "/" },
      { name: "Updates", path: "/updates" },
      { name: update.title, path: `/updates/${update.slug}` },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <article className="pt-28 sm:pt-36 pb-24 px-6">
        <div className="mx-auto max-w-3xl space-y-10">
          <div className="space-y-5">
            <Link
              href="/updates"
              className="inline-flex items-center gap-2 caption-2 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Field Updates</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] caption-3">
                {update.category}
              </span>
              <span className="inline-flex items-center gap-1.5 caption-2 font-mono text-[var(--ink-tertiary)]">
                <Calendar className="h-3.5 w-3.5" />
                {update.date}
              </span>
              <span className="inline-flex items-center gap-1.5 caption-2 text-[var(--ink-secondary)]">
                <User className="h-3.5 w-3.5" />
                {update.author}
              </span>
            </div>

            <h1 className="heading-1 text-[var(--ink-primary)]">{update.title}</h1>
            <p className="body-3 text-[var(--ink-secondary)]">{update.excerpt}</p>
          </div>

          {update.images && update.images.length > 0 && (
            <div className="surface-card rounded-3xl p-2">
              <div className="relative h-64 sm:h-96 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                <Image
                  src={update.images[0]}
                  alt={update.title}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div className="surface-card rounded-3xl p-6 sm:p-10 space-y-8">
            <MarkdownRenderer content={update.content} />

            {update.projectId && (
              <div className="pt-6 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
                <span className="caption-2 text-[var(--ink-secondary)]">
                  Linked Campaign Ledger
                </span>
                <Link
                  href={`/projects/${update.projectId}`}
                  className="caption-2 text-[var(--accent-emerald)] inline-flex items-center gap-1"
                >
                  <span>Inspect Campaign Audit</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            )}

            {update.tags && update.tags.length > 0 && (
              <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
                <Tag className="h-4 w-4 text-[var(--ink-tertiary)] mr-1" />
                {update.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[var(--surface-subtle)] caption-3 text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
