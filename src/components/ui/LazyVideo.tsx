"use client";

import { useEffect, useRef, useState } from "react";

interface LazyVideoProps {
  src: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  controls?: boolean;
  poster?: string;
}

export default function LazyVideo({
  src,
  className = "",
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  controls = false,
  poster = ""
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const playPromiseRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let timeoutId: NodeJS.Timeout;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
              if (autoPlay && video && video.src) {
                const promise = video.play();
                if (promise !== undefined) {
                  playPromiseRef.current = promise;
                  promise.catch((err) => {
                    if (err.name !== 'AbortError') {
                      console.warn("Autoplay prevented:", err);
                    }
                  });
                }
              }
            }, 150);
          } else {
            clearTimeout(timeoutId);
            if (video && !video.paused) {
              if (playPromiseRef.current !== null) {
                playPromiseRef.current
                  .then(() => {
                    video.pause();
                  })
                  .catch(() => {});
              } else {
                video.pause();
              }
            }
          }
        });
      },
      { threshold: 0.05, rootMargin: "300px" } // Pre-load slightly before it enters the viewport
    );

    observer.observe(video);
    return () => {
      clearTimeout(timeoutId);
      if (video) observer.unobserve(video);
    };
  }, [src, autoPlay]);

  // When shouldLoad turns true and video element is mounted, trigger playing if autoPlay is active
  useEffect(() => {
    const video = videoRef.current;
    if (shouldLoad && video && autoPlay && video.paused) {
      const promise = video.play();
      if (promise !== undefined) {
        playPromiseRef.current = promise;
        promise.catch(() => {});
      }
    }
  }, [shouldLoad, autoPlay]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      preload={shouldLoad ? "metadata" : "none"}
      loop={loop}
      muted={muted}
      playsInline={playsInline}
      controls={controls}
      poster={poster}
      className={className}
    />
  );
}
