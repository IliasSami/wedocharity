"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, Search, Sun, X, Box } from "lucide-react";
import WordmarkLogo from "@/components/ui/WordmarkLogo";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import SpotlightCommandModal, { SearchableEntity } from "@/components/ui/SpotlightCommandModal";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

interface NavDropdownGroup {
  label: string;
  href: string;
  items: Array<{ title: string; subtitle: string; href: string }>;
}

const NAV_GROUPS: NavDropdownGroup[] = [
  {
    label: "About",
    href: "/about",
    items: [
      { title: "About We Do Charity", subtitle: "Mission, 2024 origin, and 3 pillars", href: "/about" },
      { title: "Our Team & Leadership", subtitle: "Co-founders and regional field leads", href: "/about/team" },
      { title: "Partnerships & Batches", subtitle: "Alumni batch & institutional collaborations", href: "/about/partnerships" },
      { title: "Governance & Dignity Charter", subtitle: "100% policy and privacy standards", href: "/about/governance" },
      { title: "Annual Audit Report", subtitle: "2024–2026 financial reconciliation", href: "/annual-report" },
    ],
  },
  {
    label: "Impact",
    href: "/impact",
    items: [
      { title: "Our Impact Overview", subtitle: "6 focus areas across 5 Bangladesh hubs", href: "/impact" },
      { title: "Community & Madrasas", subtitle: "Study halls, shelves, lights & PA", href: "/impact/community-development-education" },
      { title: "Education Access", subtitle: "University enrollment & scholar grants", href: "/impact/education-access-opportunity" },
      { title: "Climate & Safe Housing", subtitle: "Tin roofs, pond-bank homes & winter aid", href: "/impact/climate-resilience-housing" },
      { title: "Sanitation & Wellbeing", subtitle: "Ring-slab latrines & preventive WASH", href: "/impact/health-sanitation-wellbeing" },
      { title: "Widows & Household Dignity", subtitle: "Privacy-first family sustenance", href: "/impact/equity-dignity-women" },
      { title: "Food Security & Zakat", subtitle: "Calibrated Ramadan rations & stipends", href: "/impact/economic-empowerment-mutual-aid" },
    ],
  },
  {
    label: "Research & News",
    href: "/blog",
    items: [
      { title: "Research & Insights Blog", subtitle: "60+ data-backed articles & field studies", href: "/blog" },
      { title: "Foundation Newsroom", subtitle: "Official dispatches, audits & milestones", href: "/news" },
      { title: "3D Spatial Knowledge Atlas", subtitle: "Interactive WebGL & graph explorer", href: "/atlas" },
      { title: "Field Media Archive", subtitle: "320+ verified campaign photos & videos", href: "/gallery" },
    ],
  },
  {
    label: "Get Involved",
    href: "/apply",
    items: [
      { title: "Apply / Nominate for Aid", subtitle: "Refer a household or community school", href: "/apply" },
      { title: "Community Micro-Grants", subtitle: "Housing, WASH & enrollment grant tracks", href: "/apply/micro-grants" },
      { title: "Zakat Policy & Calculator", subtitle: "100% direct Zakat eligibility & rules", href: "/zakat" },
      { title: "Volunteer & Batch Chapters", subtitle: "Join field verification or start a drive", href: "/volunteer" },
      { title: "FAQ & Help Desk", subtitle: "Answers for donors and communities", href: "/faq" },
    ],
  },
];

export default function Navbar({ searchIndex = [] }: { searchIndex?: SearchableEntity[] }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        if (pathname === "/atlas") return;
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Hide global chrome on full-viewport /atlas workspace
  if (pathname === "/atlas") {
    return null;
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto mx-auto max-w-6xl glass-island rounded-full px-3 sm:px-4 py-2 flex items-center justify-between gap-2"
        >
          <Link href="/" className="pl-1 shrink-0" aria-label="We Do Charity Home">
            <WordmarkLogo />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-0.5 whitespace-nowrap">
            {NAV_GROUPS.map((group) => {
              const active = isActive(group.href);
              const isOpen = openDropdown === group.label;
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={group.href}
                    className={`px-2.5 py-1.5 rounded-full title-4 whitespace-nowrap inline-flex items-center gap-1 transition-colors duration-300 ${
                      active
                        ? "bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-80 z-50">
                      <div className="surface-card rounded-2xl p-2 shadow-2xl space-y-0.5">
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`block px-3.5 py-2.5 rounded-xl transition-colors ${
                              pathname === item.href
                                ? "bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]"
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
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/projects"
              className={`px-3 py-1.5 rounded-full title-4 transition-colors duration-300 ${
                isActive("/projects")
                  ? "bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {t("nav.projects", "Projects")}
            </Link>

            <Link
              href="/dashboard"
              className={`px-3 py-1.5 rounded-full title-4 transition-colors duration-300 ${
                isActive("/dashboard")
                  ? "bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              Ledger
            </Link>

            <Link
              href="/atlas"
              className="px-2.5 py-1.5 rounded-full caption-3 text-[var(--ink-secondary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1 transition-colors"
              title="Open 3D Spatial Knowledge Atlas"
            >
              <Box className="h-3.5 w-3.5" /> Atlas
            </Link>
          </div>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSpotlightOpen(true)}
              className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] flex items-center gap-1.5 transition-colors"
              aria-label="Search site and knowledge graph (Command K)"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline caption-4 font-mono">⌘K</span>
            </button>

            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:opacity-80 transition-opacity"
              aria-label={theme === "dark" ? "Switch to Daylight Ceramic theme" : "Switch to Midnight Obsidian theme"}
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <Link
              href="/donate"
              className="button-sm whitespace-nowrap shrink-0 px-3.5 py-2 rounded-full bg-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-hover)] text-white transition-colors duration-300 active:scale-[0.98]"
            >
              {t("nav.donate", "Donate")}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Height Mobile Drawer (B7: high-opacity blurred surface + staggered link entrance) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-[var(--glass-bg-strong)] backdrop-blur-2xl pt-20 pb-10 px-6 overflow-y-auto">
          <div className="mx-auto max-w-lg space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
              <LanguageSwitcher />
              <Link
                href="/atlas"
                className="caption-3 text-[var(--accent-emerald)] flex items-center gap-1.5"
              >
                <Box className="h-4 w-4" /> Open 3D Spatial Atlas
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/projects"
                className="surface-card rounded-2xl p-3.5 title-4 text-[var(--ink-primary)]"
              >
                19 Projects
              </Link>
              <Link
                href="/dashboard"
                className="surface-card rounded-2xl p-3.5 title-4 text-[var(--ink-primary)]"
              >
                Audit Ledger
              </Link>
            </div>

            {NAV_GROUPS.map((group) => (
              <div key={group.label} className="space-y-2">
                <p className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                  {group.label}
                </p>
                <div className="surface-card rounded-2xl divide-y divide-[var(--border-subtle)] overflow-hidden">
                  {group.items.map((it) => (
                    <Link
                      key={it.href}
                      href={it.href}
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
              href="/contact"
              className="block text-center button-md py-3.5 rounded-2xl border border-[var(--border-strong)] text-[var(--ink-primary)]"
            >
              Contact Co-Founders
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
