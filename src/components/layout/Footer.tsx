"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import WordmarkLogo from "@/components/ui/WordmarkLogo";
import { ArrowUpRight } from "lucide-react";
import {
  LOCALE_MAP,
  SUPPORTED_LOCALES,
  getLanguageSwitchTarget,
  getMarkdownSiblingPath,
  localizeHref,
  stripLocaleFromPath,
  type LocaleCode,
} from "@/lib/i18n/config";
import type { SiteDictionary } from "@/lib/i18n/dictionaries";

export default function Footer({
  config,
  locale = "en",
  ui,
}: {
  config: any;
  locale?: LocaleCode;
  ui: SiteDictionary["ui"];
}) {
  const pathname = usePathname() || "/";
  const { basePath } = stripLocaleFromPath(pathname);

  if (basePath === "/atlas") {
    return null;
  }

  const mdMirrorHref = getMarkdownSiblingPath(basePath, locale);

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--ink-primary)]">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-subtle)]">
          {/* Brand & Zero-Overhead Mandate */}
          <div className="lg:col-span-4 space-y-4">
            <Link href={localizeHref("/", locale)} className="inline-block">
              <WordmarkLogo label={ui.brandName} />
            </Link>
            <p className="body-6 text-[var(--ink-secondary)] max-w-sm">{ui.footer.summary}</p>
            <div className="space-y-1 caption-2 text-[var(--ink-secondary)]">
              <p>{ui.footer.address}</p>
              <p className="font-mono" dir="ltr">
                +880 1726-021267 • ilias@wedocharity.com
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              {config?.socials?.youtube && (
                <a
                  href={config.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                >
                  YouTube <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {config?.socials?.facebook && (
                <a
                  href={config.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                >
                  Facebook <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {config?.socials?.gbp && (
                <a
                  href={config.socials.gbp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                >
                  Google Maps HQ <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {config?.socials?.linkedin && (
                <a
                  href={config.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              <a
                href="https://github.com/IliasSami/wedocharity"
                target="_blank"
                rel="noopener noreferrer"
                className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
              >
                GitHub Ledger <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Column 1: Foundation & Governance */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              {ui.footer.colFoundation}
            </h2>
            <ul className="space-y-2.5 caption-2 text-[var(--ink-secondary)]">
              {ui.nav.aboutItems.map((it) => (
                <li key={it.href}>
                  <Link
                    href={localizeHref(it.href, locale)}
                    className="hover:text-[var(--ink-primary)]"
                  >
                    {it.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={localizeHref("/dashboard", locale)}
                  className="hover:text-[var(--ink-primary)]"
                >
                  {ui.nav.ledger}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Impact Pillars */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              {ui.footer.colPillars}
            </h2>
            <ul className="space-y-2.5 caption-2 text-[var(--ink-secondary)]">
              {ui.nav.impactItems.map((it) => (
                <li key={it.href}>
                  <Link
                    href={localizeHref(it.href, locale)}
                    className="hover:text-[var(--ink-primary)]"
                  >
                    {it.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Participate & Knowledge */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              {ui.footer.colKnowledge}
            </h2>
            <ul className="space-y-2.5 caption-2 text-[var(--ink-secondary)]">
              <li>
                <Link
                  href={localizeHref("/projects", locale)}
                  className="hover:text-[var(--ink-primary)]"
                >
                  {ui.nav.projects} (19)
                </Link>
              </li>
              {ui.nav.researchItems.map((it) => (
                <li key={it.href}>
                  <Link
                    href={localizeHref(it.href, locale)}
                    className="hover:text-[var(--ink-primary)]"
                  >
                    {it.title}
                  </Link>
                </li>
              ))}
              {ui.nav.involvedItems.map((it) => (
                <li key={it.href}>
                  <Link
                    href={localizeHref(it.href, locale)}
                    className="hover:text-[var(--ink-primary)]"
                  >
                    {it.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Crawlable International Editions Bar (Reciprocal SSR Language Links) */}
        <div className="py-5 border-b border-[var(--border-subtle)] flex flex-wrap items-center gap-x-4 gap-y-2 caption-4 text-[var(--ink-tertiary)]">
          <span className="font-semibold text-[var(--ink-secondary)]">{ui.nav.languageLabel}:</span>
          {SUPPORTED_LOCALES.map((code) => {
            const def = LOCALE_MAP[code];
            return (
              <Link
                key={code}
                href={getLanguageSwitchTarget(basePath, code)}
                hrefLang={def.hreflang}
                lang={def.htmlLang}
                className={
                  code === locale
                    ? "text-[var(--accent-emerald)] font-semibold"
                    : "hover:text-[var(--ink-primary)]"
                }
              >
                {def.nativeLabel}
              </Link>
            );
          })}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 caption-4 text-[var(--ink-tertiary)]">
          <p>
            © {new Date().getFullYear()} {ui.footer.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={localizeHref("/privacy", locale)}
              className="hover:text-[var(--ink-primary)]"
            >
              {ui.footer.privacy}
            </Link>
            <Link
              href={localizeHref("/terms", locale)}
              className="hover:text-[var(--ink-primary)]"
            >
              {ui.footer.terms}
            </Link>
            <Link
              href={localizeHref("/refund", locale)}
              className="hover:text-[var(--ink-primary)]"
            >
              {ui.footer.refund}
            </Link>
            <Link
              href={localizeHref("/sitemap.html", locale)}
              className="hover:text-[var(--ink-primary)]"
            >
              {ui.footer.htmlSitemap}
            </Link>
            <a href="/sitemap.xml" className="hover:text-[var(--ink-primary)] font-mono">
              {ui.footer.xmlSitemap}
            </a>
            <a href={mdMirrorHref} className="hover:text-[var(--ink-primary)] font-mono">
              {ui.footer.markdownMirror}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
