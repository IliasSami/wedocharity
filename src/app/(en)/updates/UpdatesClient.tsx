"use client";

import { Update } from "@/types/update";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowUpRight } from "lucide-react";

export default function UpdatesClient({ updates }: { updates: Update[] }) {
  return (
    <div className="pt-28 sm:pt-36 pb-24 px-6">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="max-w-2xl space-y-4">
          <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
            Operational Log
          </span>
          <h1 className="heading-1 text-[var(--ink-primary)]">
            Field Updates &amp; Governance Notes
          </h1>
          <p className="body-3 text-[var(--ink-secondary)]">
            Verified operational summaries, seasonal wrap-ups, and board governance notes alongside our{" "}
            <Link href="/news" className="text-[var(--accent-emerald)] underline underline-offset-4">
              Newsroom Dispatches
            </Link>{" "}
            and{" "}
            <Link href="/blog" className="text-[var(--accent-emerald)] underline underline-offset-4">
              Research Hub
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {updates.map((update) => (
            <Link
              href={`/updates/${update.slug}`}
              key={update.id}
              className="surface-card rounded-3xl p-2 flex flex-col group transition-transform duration-300 hover:-translate-y-0.5"
            >
              {update.images && update.images.length > 0 && (
                <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                  <Image
                    src={update.images[0]}
                    alt={update.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}

              <div className="p-5 flex flex-col flex-grow space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] caption-4">
                    {update.category}
                  </span>
                  <span className="inline-flex items-center gap-1 caption-4 font-mono text-[var(--ink-tertiary)]">
                    <Calendar className="h-3 w-3" />
                    {update.date}
                  </span>
                </div>

                <h2 className="title-2 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] transition-colors">
                  {update.title}
                </h2>

                <p className="body-6 text-[var(--ink-secondary)] line-clamp-3 flex-grow">
                  {update.excerpt}
                </p>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between caption-3 text-[var(--ink-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" />
                    {update.author}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)]">
                    Read <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
