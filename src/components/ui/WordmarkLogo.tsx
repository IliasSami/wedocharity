import React from "react";

/**
 * Pure typographic We Do Charity wordmark (no separate 'W' box icon).
 * Renders cleanly in both SSR and client contexts across LTR and RTL locales.
 */
export default function WordmarkLogo({ label = "We Do Charity" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <span className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.03em] text-[var(--ink-primary)] leading-none">
        {label}
      </span>
    </span>
  );
}
