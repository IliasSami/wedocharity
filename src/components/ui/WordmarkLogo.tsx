"use client";

import React from "react";

export default function WordmarkLogo() {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <span
        aria-hidden="true"
        className="h-7 w-7 rounded-lg bg-[var(--ink-primary)] text-[var(--surface-card)] flex items-center justify-center font-mono text-xs font-semibold tracking-tight"
      >
        W
      </span>
      <span className="text-base sm:text-lg font-semibold tracking-tight text-[var(--ink-primary)]">
        We Do Charity
      </span>
    </div>
  );
}
