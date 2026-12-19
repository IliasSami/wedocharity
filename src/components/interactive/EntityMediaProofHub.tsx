"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  MapPin,
  Play,
} from "lucide-react";

function YoutubeMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function FacebookMark({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
import {
  OFFICIAL_ENTITY_PROFILES,
  getYoutubeEmbedUrl,
  getYoutubeThumbnailUrl,
  getYoutubeWatchUrl,
  type OfficialYoutubeVideo,
} from "@/lib/entityNetwork";

export default function EntityMediaProofHub({
  videos,
  heading = "Verified Field Video & Connected Entity Proof",
  contextLabel = "Cross-Platform Verification",
  showGbpMapDefault = false,
}: {
  videos: OfficialYoutubeVideo[];
  heading?: string;
  contextLabel?: string;
  showGbpMapDefault?: boolean;
}) {
  const safeVideos = videos.length > 0 ? videos : [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMap, setShowMap] = useState(showGbpMapDefault);

  const activeVideo = safeVideos[selectedIdx] || safeVideos[0];

  return (
    <section
      aria-label={heading}
      className="surface-card rounded-3xl p-5 sm:p-7 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="caption-4 font-mono uppercase tracking-wider text-[var(--accent-emerald)]">
            {contextLabel}
          </span>
          <h2 className="title-1 text-[var(--ink-primary)]">{heading}</h2>
        </div>
        <a
          href={OFFICIAL_ENTITY_PROFILES.youtubeHandle}
          target="_blank"
          rel="noopener noreferrer"
          className="caption-3 px-3.5 py-1.5 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1.5 self-start transition-colors"
        >
          <YoutubeMark className="h-4 w-4 text-[var(--accent-emerald)]" />
          <span>@wedocharitywork</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {activeVideo && (
        <figure className="space-y-3">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#0E0E10] border border-[var(--border-subtle)]">
            {isPlaying ? (
              <iframe
                src={`${getYoutubeEmbedUrl(activeVideo.videoId)}&autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getYoutubeThumbnailUrl(activeVideo.videoId)}
                  alt={activeVideo.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label={`Play official YouTube field dispatch: ${activeVideo.title}`}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 group cursor-pointer p-4 text-center"
                >
                  <span className="h-16 w-16 rounded-full bg-[var(--accent-emerald)] text-white flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105">
                    <Play className="h-7 w-7 fill-current ml-0.5" />
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-black/70 text-white caption-3 backdrop-blur-md">
                    Watch Official Field Video ({activeVideo.geography} • {activeVideo.publishedAt})
                  </span>
                </button>
              </>
            )}
          </div>

          <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <div className="space-y-0.5">
              <p className="title-4 text-[var(--ink-primary)]">{activeVideo.title}</p>
              <p className="caption-2 text-[var(--ink-secondary)]">{activeVideo.summary}</p>
            </div>
            <a
              href={getYoutubeWatchUrl(activeVideo.videoId, activeVideo.kind)}
              target="_blank"
              rel="noopener noreferrer"
              className="caption-3 text-[var(--accent-emerald)] hover:underline shrink-0 inline-flex items-center gap-1"
            >
              <span>Open on YouTube</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </figcaption>

          {safeVideos.length > 1 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {safeVideos.slice(0, 4).map((v, idx) => (
                <button
                  key={v.videoId}
                  type="button"
                  onClick={() => {
                    setSelectedIdx(idx);
                    setIsPlaying(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl caption-4 text-left transition-colors ${
                    idx === selectedIdx
                      ? "bg-[var(--ink-primary)] text-[var(--surface-canvas)]"
                      : "bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {v.publishedAt} • {v.geography}
                </button>
              ))}
            </div>
          )}
        </figure>
      )}

      {/* Interconnected Entity Corroboration Strip (YouTube + Facebook + GBP + Open Ledger) */}
      <div className="pt-4 border-t border-[var(--border-subtle)] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <a
            href={OFFICIAL_ENTITY_PROFILES.facebookPage}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-2xl bg-[var(--surface-subtle)] hover:border-[var(--border-strong)] border border-transparent transition-colors flex items-start justify-between gap-2"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 caption-3 text-[var(--ink-primary)]">
                <FacebookMark className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                Facebook Community
              </span>
              <p className="caption-4 text-[var(--ink-secondary)]">
                Live campaign posts, receipts &amp; donor updates at /wedocharitywork
              </p>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-tertiary)] shrink-0" />
          </a>

          <a
            href={OFFICIAL_ENTITY_PROFILES.gbpCidUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-2xl bg-[var(--surface-subtle)] hover:border-[var(--border-strong)] border border-transparent transition-colors flex items-start justify-between gap-2"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 caption-3 text-[var(--ink-primary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                Google Business Profile
              </span>
              <p className="caption-4 text-[var(--ink-secondary)]">
                Verified Mirpur 1216 Dhaka HQ • CID #36110182563957955
              </p>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-tertiary)] shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => setShowMap((prev) => !prev)}
            className="p-3.5 rounded-2xl bg-[var(--surface-subtle)] hover:border-[var(--border-strong)] border border-transparent transition-colors flex items-start justify-between gap-2 text-left cursor-pointer"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 caption-3 text-[var(--ink-primary)]">
                <Globe2 className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                {showMap ? "Hide Embedded GBP Map" : "Inspect Live GBP Map"}
              </span>
              <p className="caption-4 text-[var(--ink-secondary)]">
                West Shewrapara, Mirpur 271, Dhaka 1216, BD
              </p>
            </div>
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-emerald)] shrink-0" />
          </button>
        </div>

        {showMap && (
          <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-subtle)] h-64">
            <iframe
              src={OFFICIAL_ENTITY_PROFILES.gbpEmbedUrl}
              title="We Do Charity Verified Google Business Profile Map (Mirpur, Dhaka)"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        )}
      </div>
    </section>
  );
}
