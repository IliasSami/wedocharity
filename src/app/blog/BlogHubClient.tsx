"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, BookOpen, ArrowUpRight } from "lucide-react";
import type { BlogArticle, ImpactPillar } from "@/types/content";
import type { LocaleCode } from "@/lib/i18n/config";
import { getUiMicroStrings } from "@/lib/i18n/uiStrings";

function PillarQuerySyncer({ onPillar }: { onPillar: (p: string) => void }) {
  const searchParams = useSearchParams();
  const pil = searchParams.get("pillar");
  useEffect(() => {
    if (pil) onPillar(pil);
  }, [pil, onPillar]);
  return null;
}

export default function BlogHubClient({
  blogs,
  pillars,
  initialPillar = "all",
  locale = "en",
}: {
  blogs: BlogArticle[];
  pillars: ImpactPillar[];
  initialPillar?: string;
  locale?: LocaleCode;
}) {
  const ms = getUiMicroStrings(locale);
  const [selectedPillar, setSelectedPillar] = useState<string>(initialPillar);
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter((b) => {
      if (selectedPillar !== "all" && b.pillarSlug !== selectedPillar) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.primaryKeyword.toLowerCase().includes(q) ||
        b.clusterLabel.toLowerCase().includes(q) ||
        b.geography.toLowerCase().includes(q)
      );
    });
  }, [blogs, query, selectedPillar]);

  return (
    <div className="space-y-10">
      <Suspense fallback={null}>
        <PillarQuerySyncer onPillar={setSelectedPillar} />
      </Suspense>
      {/* Search + Pillar Filter Controls */}
      <div className="surface-card rounded-3xl p-4 sm:p-6 space-y-4">
        <div className="relative">
          <Search className="h-4 w-4 text-[var(--ink-tertiary)] absolute start-4 top-3.5" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ms.searchBlogPlaceholder}
            aria-label={ms.searchBlogPlaceholder}
            className="w-full ps-11 pe-4 py-3 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedPillar("all")}
            className={`px-3.5 py-1.5 rounded-full caption-3 transition-all cursor-pointer ${
              selectedPillar === "all"
                ? "bg-[var(--ink-primary)] text-[var(--surface-card)]"
                : "bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            {ms.allResearch} ({blogs.length})
          </button>
          {pillars.map((p) => {
            const count = blogs.filter((b) => b.pillarSlug === p.slug).length;
            const active = selectedPillar === p.slug;
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => setSelectedPillar(p.slug)}
                className={`px-3.5 py-1.5 rounded-full caption-3 transition-all ${
                  active
                    ? "bg-[var(--ink-primary)] text-[var(--surface-card)]"
                    : "bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {p.shortTitle} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="surface-card rounded-3xl p-12 text-center space-y-2">
          <BookOpen className="h-7 w-7 text-[var(--ink-tertiary)] mx-auto" />
          <p className="title-3 text-[var(--ink-primary)]">{ms.noArticlesFound}</p>
          <p className="caption-2 text-[var(--ink-secondary)]">
            {ms.clearSearchHint}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((b) => (
            <article
              key={b.slug}
              className="group surface-card rounded-3xl p-2 flex flex-col hover:shadow-[var(--shadow-floating)] transition-shadow duration-500"
            >
              <Link
                href={`/blog/${b.slug}`}
                className="relative h-48 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)] block"
              >
                <Image
                  src={b.heroImage}
                  alt={b.heroAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 start-3 glass-island rounded-full px-2.5 py-1 caption-4 text-[var(--ink-primary)]">
                  {b.clusterLabel}
                </span>
              </Link>

              <div className="p-5 flex flex-col flex-grow">
                <div className="flex items-center justify-between caption-4 font-mono text-[var(--ink-tertiary)] mb-2">
                  <span>{b.publishedAt}</span>
                  <span>
                    {b.readingTimeMinutes} {ms.minRead}
                  </span>
                </div>

                <h2 className="title-2 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] transition-colors line-clamp-2 mb-2">
                  <Link href={`/blog/${b.slug}`}>{b.title}</Link>
                </h2>

                <p className="body-6 text-[var(--ink-secondary)] line-clamp-3 mb-5">
                  {b.excerpt}
                </p>

                <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <span className="caption-4 text-[var(--ink-tertiary)] truncate pe-2">
                    {b.geography}
                  </span>
                  <Link
                    href={`/blog/${b.slug}`}
                    className="caption-3 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] inline-flex items-center gap-1 shrink-0"
                  >
                    Read Study <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
