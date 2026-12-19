"use client";

import React, { useEffect, useRef, useState } from "react";

interface TaglineRevealProps {
  text: string;
  eyebrow?: string;
}

/**
 * SSR-first editorial principle statement.
 * Renders at 100% full contrast in raw SSR HTML (so crawlers and JS-disabled browsers
 * never encounter dimmed/ghosted text), and progressively applies subtle scroll cadence
 * only after hydration when motion is enabled.
 */
export default function TaglineReveal({ text, eyebrow }: TaglineRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const words = text.split(/\s+/).filter(Boolean);
  const [enhancedProgress, setEnhancedProgress] = useState<number | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.dataset.reduceMotion === "true");

    if (prefersReduced) {
      setEnhancedProgress(words.length);
      return;
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top <= vh * 0.88) {
        const start = vh * 0.88;
        const end = vh * 0.3;
        const raw = (start - rect.top) / Math.max(1, start - end);
        const clamped = Math.max(0.35, Math.min(1, raw));
        setEnhancedProgress(Math.round(clamped * words.length));
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [words.length]);

  return (
    <section
      ref={containerRef}
      aria-label="Foundation mission statement"
      className="py-16 md:py-20 px-6 border-y border-[var(--border-subtle)] bg-[var(--surface-card)]"
    >
      <div className="mx-auto max-w-[720px]">
        {eyebrow && (
          <p className="caption-3 tracking-wide text-[var(--ink-tertiary)] mb-4">
            {eyebrow}
          </p>
        )}
        <blockquote className="heading-3 leading-snug text-[var(--ink-primary)]">
          {words.map((word, idx) => {
            const isHighlighted = enhancedProgress === null || idx < enhancedProgress;
            return (
              <span
                key={`${word}-${idx}`}
                className={`inline-block me-[0.28em] transition-opacity duration-300 ${
                  isHighlighted ? "opacity-100" : "opacity-55"
                }`}
              >
                {word}
              </span>
            );
          })}
        </blockquote>
      </div>
    </section>
  );
}
