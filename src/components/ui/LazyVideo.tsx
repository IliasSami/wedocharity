"use client";

import { useEffect, useRef } from "react";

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

  const playPromiseRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let timeoutId: NodeJS.Timeout;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
              if (autoPlay && video) {
                const promise = video.play();
                if (promise !== undefined) {
                  playPromiseRef.current = promise;
                  promise
                    .catch((err) => {
                      if (err.name !== 'AbortError') {
                        console.warn("Autoplay prevented:", err);
                      }
                    });
                }
              }
            }, 100);
          } else {
            clearTimeout(timeoutId);
            if (video && playPromiseRef.current !== null) {
              playPromiseRef.current
                .then(() => {
                  video.pause();
                })
                .catch(() => {
                  // Ignore abort errors
                });
            } else if (video) {
              video.pause();
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    return () => {
      clearTimeout(timeoutId);
      observer.unobserve(video);
    };
  }, [src, autoPlay]);

  return (
    <video
      ref={videoRef}
      src={src}
      preload="metadata"
      loop={loop}
      muted={muted}
      playsInline={playsInline}
      controls={controls}
      poster={poster}
      className={className}
    />
  );
}
