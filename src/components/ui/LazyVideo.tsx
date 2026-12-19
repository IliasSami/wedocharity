"use client";

import React, { useEffect, useRef, useState } from "react";

interface LazyVideoProps {
  src: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  controls?: boolean;
  poster?: string;
  youtubeHdUrl?: string;
  youtubeHdLabel?: string;
}

/**
 * DevOps-optimized & SSR-first Field Video Player:
 * 1. Streams directly from Cloudflare R2 (zero Vercel Fast Data Transfer) with preload="none"
 *    so zero video bytes download until user clicks Play or viewport auto-plays.
 * 2. Includes native <source src={src} type="video/mp4" /> in SSR HTML so playback works
 *    even when JavaScript is completely disabled.
 * 3. Detects portrait (9:16) or standard-definition field clips on metadata load and renders
 *    them crisp at native pixel density (`object-contain`) over a frosted ambient stage
 *    rather than stretching 360px portrait clips 300% wide into pixelated macroblocks.
 */
export default function LazyVideo({
  src,
  className = "",
  autoPlay = false,
  loop = true,
  muted = true,
  playsInline = true,
  controls = true,
  poster = "",
  youtubeHdUrl,
  youtubeHdLabel = "Watch 1080p HD on YouTube",
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPortraitOrSd, setIsPortraitOrSd] = useState<boolean>(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoPlay) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.dataset.reduceMotion === "true");
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else if (!video.paused) {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [autoPlay, src]);

  const handleLoadedMetadata = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.videoHeight > v.videoWidth || (v.videoWidth > 0 && v.videoWidth < 960)) {
      setIsPortraitOrSd(true);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-zinc-950 flex items-center justify-center">
      {poster && isPortraitOrSd && (
        <div
          aria-hidden="true"
          style={{ backgroundImage: `url(${poster})` }}
          className="absolute inset-0 bg-cover bg-center opacity-30 blur-xl scale-110 pointer-events-none"
        />
      )}

      <video
        ref={videoRef}
        preload="none"
        loop={loop}
        muted={muted}
        playsInline={playsInline}
        controls={controls}
        poster={poster || undefined}
        onLoadedMetadata={handleLoadedMetadata}
        className={`relative z-10 max-h-full ${
          isPortraitOrSd
            ? "w-auto h-full max-w-full object-contain shadow-2xl"
            : className || "w-full h-full object-cover"
        }`}
      >
        <source src={src} type="video/mp4" />
      </video>

      {youtubeHdUrl && (
        <a
          href={youtubeHdUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-14 end-3 z-20 px-3 py-1.5 rounded-full bg-black/80 hover:bg-black text-white caption-4 backdrop-blur-md border border-white/15 transition-colors"
        >
          {youtubeHdLabel} ↗
        </a>
      )}
    </div>
  );
}
