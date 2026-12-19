"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center rounded-full p-0.5 bg-[var(--surface-subtle)] border border-[var(--border-subtle)]"
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        className={`px-2.5 py-1 rounded-full caption-4 transition-all duration-300 ${
          language === "en"
            ? "bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-xs"
            : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
        }`}
        aria-pressed={language === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("bn")}
        className={`px-2.5 py-1 rounded-full caption-4 transition-all duration-300 ${
          language === "bn"
            ? "bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-xs"
            : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
        }`}
        aria-pressed={language === "bn"}
      >
        বাংলা
      </button>
    </div>
  );
}
