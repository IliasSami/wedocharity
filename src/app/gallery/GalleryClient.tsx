"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Film, Image as ImageIcon } from "lucide-react";
import LazyVideo from "@/components/ui/LazyVideo";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { getUiMicroStrings } from "@/lib/i18n/uiStrings";

export default function GalleryClient({
  allMedia,
  locale = "en",
  h1 = "Verified Field Media Archive",
  lead = "Inspect 320+ real field photographs and HD video dispatches across all 19 audited campaigns in Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Dhaka.",
  auditLabel = "Inspect Audit",
}: {
  allMedia: { src: string; poster?: string; projectName: string; projectId: string }[];
  locale?: LocaleCode;
  h1?: string;
  lead?: string;
  auditLabel?: string;
}) {
  const [filter, setFilter] = useState<"all" | "photos" | "videos">("all");
  const [visibleCount, setVisibleCount] = useState(48);
  const ms = getUiMicroStrings(locale);

  const normalizedMedia = useMemo(
    () =>
      allMedia.map((m) => ({
        ...m,
        isVideo: /\.(mp4|mov)$/i.test(m.src),
        projectName: (m.projectName || "").replace(/\s*—\s*/g, ": "),
      })),
    [allMedia]
  );

  const filtered = useMemo(() => {
    if (filter === "photos") return normalizedMedia.filter((m) => !m.isVideo);
    if (filter === "videos") return normalizedMedia.filter((m) => m.isVideo);
    return normalizedMedia;
  }, [normalizedMedia, filter]);

  const displayed = filtered.slice(0, visibleCount);

  return (
    <div className="pt-28 sm:pt-36 pb-24 px-6">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              {ms.dignityVisualEvidence}
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">{h1}</h1>
            <p className="body-3 text-[var(--ink-secondary)]">{lead}</p>
          </div>

          <div className="inline-flex flex-wrap items-center p-1 rounded-full surface-card self-start">
            {(
              [
                { id: "all", label: `${ms.tabAll} (${normalizedMedia.length})` },
                {
                  id: "photos",
                  label: `${ms.tabPhotos} (${normalizedMedia.filter((m) => !m.isVideo).length})`,
                },
                {
                  id: "videos",
                  label: `${ms.tabVideos} (${normalizedMedia.filter((m) => m.isVideo).length})`,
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
                className={`px-4 py-2 rounded-full caption-3 transition-colors cursor-pointer ${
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayed.map((media, idx) => (
            <div
              key={`${media.src}-${idx}`}
              className="surface-card rounded-3xl p-2 group flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                {media.isVideo ? (
                  <LazyVideo
                    src={media.src}
                    poster={media.poster}
                    controls
                    autoPlay={false}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src={media.src}
                    alt={media.projectName}
                    fill
                    priority={idx < 6}
                    loading={idx < 6 ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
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
                  href={localizeHref(`/projects/${media.projectId}`, locale)}
                  className="caption-4 font-mono text-[var(--accent-emerald)] shrink-0 inline-flex items-center gap-0.5"
                >
                  <span>{auditLabel}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {visibleCount < filtered.length && (
          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 48)}
              className="button-md px-6 py-3 rounded-full surface-card text-[var(--ink-primary)] hover:border-[var(--border-strong)] cursor-pointer"
            >
              {ms.loadMore} ({filtered.length - visibleCount})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
