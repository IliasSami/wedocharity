"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Film, Image as ImageIcon } from "lucide-react";
import LazyVideo from "@/components/ui/LazyVideo";
import { useLanguage } from "@/context/LanguageContext";

export default function GalleryClient({
  allMedia,
}: {
  allMedia: { src: string; projectName: string; projectId: string }[];
}) {
  const { t, translateObject } = useLanguage();
  const [filter, setFilter] = useState<"all" | "photos" | "videos">("all");
  const [visibleCount, setVisibleCount] = useState(48);

  const translatedMedia = useMemo(
    () =>
      allMedia.map((m) => ({
        ...m,
        isVideo: /\.(mp4|mov)$/i.test(m.src),
        projectName: translateObject({ n: m.projectName }).n,
      })),
    [allMedia, translateObject]
  );

  const filtered = useMemo(() => {
    if (filter === "photos") return translatedMedia.filter((m) => !m.isVideo);
    if (filter === "videos") return translatedMedia.filter((m) => m.isVideo);
    return translatedMedia;
  }, [translatedMedia, filter]);

  const displayed = filtered.slice(0, visibleCount);

  return (
    <div className="pt-28 sm:pt-36 pb-24 px-6">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Dignity-First Visual Evidence
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              {t("pages.gallery.title", "Field Media Archive")}
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              {t(
                "pages.gallery.description",
                "Authentic procurement records, structural renovations, and distribution footage across 19 verified campaigns. Zero AI-generated imagery."
              )}
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-full surface-card self-start">
            {(
              [
                { id: "all", label: `All (${translatedMedia.length})` },
                {
                  id: "photos",
                  label: `Photos (${translatedMedia.filter((m) => !m.isVideo).length})`,
                },
                {
                  id: "videos",
                  label: `Videos (${translatedMedia.filter((m) => m.isVideo).length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  setVisibleCount(48);
                }}
                className={`px-4 py-2 rounded-full caption-3 transition-colors ${
                  filter === tab.id
                    ? "bg-[var(--ink-primary)] text-[var(--surface-canvas)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {displayed.map((media, idx) => (
            <div
              key={`${media.src}-${idx}`}
              className="break-inside-avoid surface-card rounded-3xl p-2 group"
            >
              <div className="relative rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                {media.isVideo ? (
                  <LazyVideo
                    src={media.src}
                    className="w-full h-auto object-cover"
                  />
                ) : (
                  <Image
                    src={media.src}
                    alt={media.projectName}
                    width={640}
                    height={480}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                )}
              </div>
              <div className="px-3 pt-3 pb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 caption-3 text-[var(--ink-secondary)] truncate">
                  {media.isVideo ? (
                    <Film className="h-3.5 w-3.5 shrink-0 text-[var(--accent-emerald)]" />
                  ) : (
                    <ImageIcon className="h-3.5 w-3.5 shrink-0 text-[var(--ink-tertiary)]" />
                  )}
                  <span className="truncate">{media.projectName}</span>
                </span>
                <Link
                  href={`/projects/${media.projectId}`}
                  className="caption-4 font-mono text-[var(--accent-emerald)] shrink-0 inline-flex items-center gap-0.5"
                >
                  Audit <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {visibleCount < filtered.length && (
          <div className="flex justify-center pt-4">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 48)}
              className="button-md px-6 py-3 rounded-full surface-card text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors"
            >
              Load More Field Records ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
