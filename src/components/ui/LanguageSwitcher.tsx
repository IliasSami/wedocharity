"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Globe } from "lucide-react";
import {
  LOCALE_MAP,
  SUPPORTED_LOCALES,
  getLanguageSwitchTarget,
  stripLocaleFromPath,
  type LocaleCode,
} from "@/lib/i18n/config";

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
  const activeDef = LOCALE_MAP[locale] || LOCALE_MAP.en;

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (detailsRef.current?.open && !detailsRef.current.contains(e.target as Node)) {
        detailsRef.current.open = false;
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && detailsRef.current?.open) {
        detailsRef.current.open = false;
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details ref={detailsRef} className="relative group">
      <summary
        aria-label={`${label}: ${activeDef.nativeLabel}`}
        className="list-none px-2.5 py-1.5 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] caption-3 text-[var(--ink-primary)] inline-flex items-center gap-1.5 cursor-pointer select-none transition-colors"
      >
        <Globe className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
        <span>{activeDef.code === "bn" ? "বাংলা" : activeDef.code.toUpperCase()}</span>
      </summary>

      <div
        role="menu"
        aria-label={label}
        className="fixed inset-x-3 top-18 sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:mt-2 sm:w-52 surface-card rounded-2xl p-1.5 shadow-2xl z-50 space-y-0.5"
      >
        {SUPPORTED_LOCALES.map((code) => {
          const def = LOCALE_MAP[code];
          const href = getLanguageSwitchTarget(basePath, code);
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
