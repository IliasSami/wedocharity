"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, ChevronDown, Globe, Menu, Moon, Search, Sun, X } from "lucide-react";
import WordmarkLogo from "@/components/ui/WordmarkLogo";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import AccessibilityControls from "@/components/ui/AccessibilityControls";
import SpotlightCommandModal, { SearchableEntity } from "@/components/ui/SpotlightCommandModal";
import { useTheme } from "@/context/ThemeContext";
import {
  LOCALE_MAP,
  SUPPORTED_LOCALES,
  isFullyLocalizedBasePath,
  localizeHref,
  stripLocaleFromPath,
  type LocaleCode,
} from "@/lib/i18n/config";
import type { SiteDictionary } from "@/lib/i18n/dictionaries";

export default function Navbar({
  locale = "en",
  ui,
  searchIndex = [],
}: {
  locale?: LocaleCode;
  ui: SiteDictionary["ui"];
  searchIndex?: SearchableEntity[];
}) {
  const pathname = usePathname() || "/";
  const { basePath } = stripLocaleFromPath(pathname);
  const targetBaseForLang = isFullyLocalizedBasePath(basePath) ? basePath : "/";
  const { theme, toggleTheme } = useTheme();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        if (basePath === "/atlas") return;
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [basePath]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  if (basePath === "/atlas") {
    return null;
  }

  const navGroups = [
    { label: ui.nav.about, href: "/about", items: ui.nav.aboutItems },
    { label: ui.nav.impact, href: "/impact", items: ui.nav.impactItems },
    { label: ui.nav.researchNews, href: "/blog", items: ui.nav.researchItems },
    { label: ui.nav.getInvolved, href: "/apply", items: ui.nav.involvedItems },
  ];

  const isActive = (targetBase: string) =>
    targetBase === "/"
      ? basePath === "/"
      : basePath === targetBase || basePath.startsWith(`${targetBase}/`);

  return (
    <>
      <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto mx-auto max-w-6xl glass-island rounded-full px-3.5 sm:px-5 py-2 flex items-center justify-between gap-2"
        >
          <Link
            href={localizeHref("/", locale)}
            className="ps-1 shrink-0"
            aria-label={ui.brandLegal}
          >
            <WordmarkLogo label={ui.brandName} />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-0.5 whitespace-nowrap">
            {navGroups.map((group) => {
              const active = isActive(group.href);
              const isOpen = openDropdown === group.label;
              return (
                <div
                  key={group.href}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={localizeHref(group.href, locale)}
                    className={`px-2.5 py-1.5 rounded-full title-4 whitespace-nowrap inline-flex items-center gap-1 transition-colors duration-200 ${
                      active
                        ? "bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : "group-hover:rotate-180"
                      }`}
                    />
                  </Link>

                  <div
                    className={`absolute start-0 top-full pt-2 w-80 z-50 ${
                      isOpen ? "block" : "hidden group-hover:block group-focus-within:block"
                    }`}
                  >
                    <div className="surface-card rounded-2xl p-2 shadow-2xl space-y-0.5 whitespace-normal">
                      {group.items.map((item) => {
                        const itemHref = localizeHref(item.href, locale);
                        return (
                          <Link
                            key={item.href}
                            href={itemHref}
                            className={`block px-3.5 py-2.5 rounded-xl transition-colors ${
                              basePath === item.href
                                ? "bg-[var(--accent-emerald-soft)] text-[var(--ink-primary)]"
                                : "hover:bg-[var(--surface-subtle)]"
                            }`}
                          >
                            <span className="title-4 text-[var(--ink-primary)] block">
                              {item.title}
                            </span>
                            <span className="caption-5 text-[var(--ink-secondary)] block mt-0.5">
                              {item.subtitle}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}

            <Link
              href={localizeHref("/projects", locale)}
              className={`px-2.5 py-1.5 rounded-full title-4 transition-colors duration-200 ${
                isActive("/projects")
                  ? "bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {ui.nav.projects}
            </Link>

            <Link
              href={localizeHref("/dashboard", locale)}
              className={`px-2.5 py-1.5 rounded-full title-4 transition-colors duration-200 ${
                isActive("/dashboard")
                  ? "bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {ui.nav.ledger}
            </Link>

            <Link
              href={localizeHref("/atlas", locale)}
              className="px-2.5 py-1.5 rounded-full caption-3 text-[var(--ink-secondary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1 transition-colors"
            >
              <Box className="h-3.5 w-3.5" /> {ui.nav.atlas}
            </Link>
          </div>

          {/* Right Utility Controls — Compact on < sm (375-390px) so ZERO clipping ever happens! */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSpotlightOpen(true)}
              className="hidden sm:flex p-2 sm:px-2.5 sm:py-1.5 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] items-center gap-1.5 transition-colors cursor-pointer"
              aria-label={ui.nav.searchAria}
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline caption-4 font-mono">⌘K</span>
            </button>

            <div className="hidden sm:block">
              <LanguageSwitcher locale={locale} label={ui.nav.languageLabel} />
            </div>

            <AccessibilityControls strings={ui.a11y} />

            <button
              type="button"
              onClick={toggleTheme}
              className="hidden sm:inline-flex p-2 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:opacity-80 transition-opacity cursor-pointer"
              aria-label={theme === "dark" ? ui.nav.switchLight : ui.nav.switchDark}
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <Link
              href={localizeHref("/donate", locale)}
              className="cta-emerald button-sm whitespace-nowrap shrink-0 px-3 sm:px-3.5 py-2 rounded-full transition-colors duration-200 active:scale-[0.98]"
            >
              {ui.nav.donate}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--ink-primary)] cursor-pointer shrink-0"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? ui.nav.closeMenu : ui.nav.openMenu}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-[var(--glass-bg-strong)] backdrop-blur-2xl pt-20 pb-24 px-5 overflow-y-auto">
          <div className="mx-auto max-w-lg space-y-6">
            {/* Mobile Search + Theme Bar */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSpotlightOpen(true);
                }}
                className="flex-1 surface-card rounded-2xl px-4 py-3 flex items-center gap-2.5 caption-1 text-[var(--ink-secondary)] text-start cursor-pointer"
              >
                <Search className="h-4 w-4 text-[var(--accent-emerald)] shrink-0" />
                <span className="truncate">{ui.nav.searchAria}</span>
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? ui.nav.switchLight : ui.nav.switchDark}
                className="surface-card rounded-2xl p-3 text-[var(--ink-primary)] cursor-pointer shrink-0"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>

            {/* Mobile 8-Language Selector Grid */}
            <div className="surface-card rounded-2xl p-3 space-y-2">
              <span className="caption-4 text-[var(--ink-tertiary)] flex items-center gap-1.5 px-1">
                <Globe className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                <span>{ui.nav.languageLabel}</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SUPPORTED_LOCALES.map((code) => {
                  const def = LOCALE_MAP[code];
                  const active = code === locale;
                  return (
                    <Link
                      key={code}
                      href={localizeHref(targetBaseForLang, code)}
                      hrefLang={def.hreflang}
                      lang={def.htmlLang}
                      className={`px-3 py-1.5 rounded-xl caption-3 transition-colors ${
                        active
                          ? "bg-[var(--ink-primary)] text-[var(--surface-card)]"
                          : "bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {def.nativeLabel}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Quick Hubs */}
            <div className="grid grid-cols-3 gap-2">
              <Link
                href={localizeHref("/projects", locale)}
                className="surface-card rounded-2xl p-3 title-4 text-center text-[var(--ink-primary)]"
              >
                {ui.nav.projects}
              </Link>
              <Link
                href={localizeHref("/dashboard", locale)}
                className="surface-card rounded-2xl p-3 title-4 text-center text-[var(--ink-primary)]"
              >
                {ui.nav.ledger}
              </Link>
              <Link
                href={localizeHref("/atlas", locale)}
                className="surface-card rounded-2xl p-3 title-4 text-center text-[var(--accent-emerald)]"
              >
                {ui.nav.atlas}
              </Link>
            </div>

            {navGroups.map((group) => (
              <div key={group.href} className="space-y-2">
                <p className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                  {group.label}
                </p>
                <div className="surface-card rounded-2xl divide-y divide-[var(--border-subtle)] overflow-hidden">
                  {group.items.map((it) => (
                    <Link
                      key={it.href}
                      href={localizeHref(it.href, locale)}
                      className="block px-4 py-3 hover:bg-[var(--surface-subtle)]"
                    >
                      <span className="body-5 text-[var(--ink-primary)] block">{it.title}</span>
                      <span className="caption-5 text-[var(--ink-secondary)] block">
                        {it.subtitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <Link
              href={localizeHref("/contact", locale)}
              className="block text-center button-md py-3.5 rounded-2xl border border-[var(--border-strong)] text-[var(--ink-primary)]"
            >
              {ui.footer.colFoundation} • ilias@wedocharity.com
            </Link>
          </div>
        </div>
      )}

      <SpotlightCommandModal
        items={searchIndex}
        isOpen={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
      />
    </>
  );
}
