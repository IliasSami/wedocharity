"use client";

import React, { useEffect, useRef, useState } from "react";

interface TaglineRevealProps {
  text: string;
  eyebrow?: string;
}

export default function TaglineReveal({ text, eyebrow }: TaglineRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const words = text.split(/\s+/).filter(Boolean);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setActiveCount(words.length);
      return;
    }

    let rafId = 0;
    let isVisible = false;

    const updateProgress = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Trigger progression smoothly as section moves from 82% viewport height to 28% viewport height
      const start = vh * 0.85;
      const end = vh * 0.25;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      const nextCount = Math.round(clamped * words.length);
      setActiveCount((prev) => (nextCount > prev ? nextCount : prev));
    };

    const onScroll = () => {
      if (!isVisible || rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) {
          updateProgress();
        }
      },
      { threshold: [0, 0.15, 0.35, 0.6, 0.85, 1] }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [words.length]);

  return (
    <section
      ref={containerRef}
      aria-label="Foundation mission statement"
      className="py-20 md:py-24 px-6 border-y border-[var(--border-subtle)] bg-[var(--surface-card)]"
    >
      <div className="mx-auto max-w-[680px]">
        {eyebrow && (
          <p className="caption-3 uppercase tracking-widest text-[var(--accent-emerald)] mb-6">
            {eyebrow}
          </p>
        )}
        <p className="heading-3 leading-snug">
          {words.map((word, idx) => {
            const active = idx < activeCount;
            return (
              <span
                key={`${word}-${idx}`}
                className={`inline-block mr-[0.28em] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] text-[var(--ink-primary)] ${
                  active ? "opacity-100" : "opacity-25"
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
