"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Globe } from "lucide-react";
import {
  LOCALE_MAP,
  SUPPORTED_LOCALES,
  isFullyLocalizedBasePath,
  localizeHref,
  stripLocaleFromPath,
  type LocaleCode,
} from "@/lib/i18n/config";

/**
 * 100% SSR-compatible 8-language subfolder switcher using native <details> disclosure
 * and real <Link hrefLang="..."> anchor links so crawlers and JS-disabled browsers
 * can navigate between / (EN), /bn, /ar, /es, /fr, /zh, /hi, and /pt seamlessly.
 */
export default function LanguageSwitcher({
  locale = "en",
  label = "Language",
}: {
  locale?: LocaleCode;
  label?: string;
}) {
  const pathname = usePathname() || "/";
  const detailsRef = useRef<HTMLDetailsElement | null>(null);
  const { basePath } = stripLocaleFromPath(pathname);
  const targetBase = isFullyLocalizedBasePath(basePath) ? basePath : "/";
  const activeDef = LOCALE_MAP[locale] || LOCALE_MAP.en;

  return (
    <details ref={detailsRef} className="relative group">
      <summary
        aria-label={`${label}: ${activeDef.nativeLabel}`}
        className="px-2.5 py-1.5 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] caption-3 text-[var(--ink-primary)] inline-flex items-center gap-1.5 cursor-pointer select-none transition-colors"
      >
        <Globe className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
        <span>{activeDef.code === "bn" ? "বাংলা" : activeDef.code.toUpperCase()}</span>
      </summary>

      <div
        role="menu"
        aria-label={label}
        className="absolute end-0 top-full mt-2 w-52 surface-card rounded-2xl p-1.5 shadow-2xl z-50 space-y-0.5"
      >
        {SUPPORTED_LOCALES.map((code) => {
          const def = LOCALE_MAP[code];
          const href = localizeHref(targetBase, code);
          const isCurrent = code === locale;

          return (
            <Link
              key={code}
              href={href}
              hrefLang={def.hreflang}
              lang={def.htmlLang}
              role="menuitem"
              onClick={() => {
                if (detailsRef.current) detailsRef.current.open = false;
              }}
              className={`px-3 py-2 rounded-xl caption-2 flex items-center justify-between transition-colors ${
                isCurrent
                  ? "bg-[var(--accent-emerald-soft)] text-[var(--ink-primary)] font-semibold"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <span>{def.nativeLabel}</span>
              <span className="inline-flex items-center gap-1.5 caption-5 font-mono text-[var(--ink-tertiary)]">
                {code.toUpperCase()}
                {isCurrent && <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />}
              </span>
            </Link>
          );
        })}
      </div>
    </details>
  );
}
