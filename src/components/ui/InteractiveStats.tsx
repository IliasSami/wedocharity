"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Check, HeartHandshake, Home as HomeIcon, Snowflake } from "lucide-react";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

interface CategoryData {
  id: string;
  name: string;
  pillarUrl: string;
  icon: any;
  tagline: string;
  raised: number;
  spent: number;
  stats: Array<{ label: string; value: string; description: string }>;
  achievements: string[];
  featuredProject: {
    name: string;
    slug: string;
    description: string;
  };
}

const CATEGORIES: CategoryData[] = [
  {
    id: "winter",
    name: "Winter & Climate",
    pillarUrl: "/impact/climate-resilience-housing",
    icon: Snowflake,
    tagline: "Heavy thermal blankets and winter food rations across northern cold-wave zones.",
    raised: 174463,
    spent: 175503,
    stats: [
      { label: "Warmth Packages", value: "271 Kits", description: "Sirajganj & Moulvibazar drives" },
      { label: "Heavy Blankets", value: "35+ Units", description: "Elderly widows & riverine poor" },
      { label: "Primary Hubs", value: "2 Divisions", description: "Rajshahi & Sylhet corridors" },
    ],
    achievements: [
      "Door-to-door poverty-indexed beneficiary verification ahead of January cold snaps",
      "Direct wholesale blanket procurement with zero middleman fees",
      "Transport and logistics paid personally by co-founders",
    ],
    featuredProject: {
      name: "Project Winter 2025",
      slug: "project-winter-2025",
      description: "151 winter packages + 35 blankets in Sirajganj and 50 packages in Moulvibazar.",
    },
  },
  {
    id: "education",
    name: "Education & Madrasas",
    pillarUrl: "/impact/community-development-education",
    icon: BookOpen,
    tagline: "University enrollment bridges, bookshelves, bedding, LED lighting, and PA systems.",
    raised: 117100,
    spent: 117550,
    stats: [
      { label: "Campaigns", value: "7 Completed", description: "Sirajganj & Kushtia institutions" },
      { label: "University Rescue", value: "Begum Rokeya", description: "On-time merit admission fee" },
      { label: "Upgrades", value: "LED + PA + Beds", description: "Installed directly in study halls" },
    ],
    achievements: [
      "Prevented public university admission dropout for rural merit scholar Omar Faruk",
      "Upgraded Hifzkhana acoustics, LED lighting, timber bookshelves, and student bedding",
      "Co-hosted orphan Iftar and Eid gift drive with SSC 2020 classmates",
    ],
    featuredProject: {
      name: "Omar Faruk: University Enrollment",
      slug: "omar-faruk-university-enrollment",
      description: "Emergency enrollment bridge grant securing admission at Begum Rokeya University.",
    },
  },
  {
    id: "shelter",
    name: "Shelter & WASH",
    pillarUrl: "/impact/health-sanitation-wellbeing",
    icon: HomeIcon,
    tagline: "Pond-bank house stabilization, corrugated tin roofs, and enclosed sanitary latrines.",
    raised: 91190,
    spent: 91760,
    stats: [
      { label: "Homes Rebuilt", value: "3 Households", description: "Moulvibazar & Sirajganj" },
      { label: "Sanitary Latrines", value: "Ring-Slab", description: "Flood-safe private enclosures" },
      { label: "Recipient Focus", value: "Widows & Caregivers", description: "100% privacy-protected" },
    ],
    achievements: [
      "Stabilized Tara Banu's pond-edge house and built an enclosed sanitary toilet",
      "Constructed durable corrugated-tin home for elderly widow Rahela Chachi",
      "Rebuilt collapsed backyard roof porch for Reshna Begum's household",
    ],
    featuredProject: {
      name: "Tara Banu: House Repair & Sanitary Toilet",
      slug: "tara-banu-house-repair-sanitary-toilet",
      description: "Structural floor and foundation stabilization paired with a hygienic latrine.",
    },
  },
  {
    id: "ramadan",
    name: "Ramadan & Mutual Aid",
    pillarUrl: "/impact/economic-empowerment-mutual-aid",
    icon: HeartHandshake,
    tagline: "Calibrated Zakat food rations, bereaved family stipends, and emergency solidarity.",
    raised: 382533,
    spent: 292733,
    stats: [
      { label: "Ramadan Drives", value: "2025 & 2026", description: "Day-1 fasting door-to-door delivery" },
      { label: "Ration Design", value: "Big & Mini", description: "৳3,350 multi-gen & ৳770 small family" },
      { label: "Annual Stipends", value: "12-Month Care", description: "Bereaved & disabled breadwinners" },
    ],
    achievements: [
      "Engineered 20-item Big Packages including dates, protein staples, ORS saline, and clothing",
      "Reallocated wholesale procurement savings directly into monthly bereaved-family stipends",
      "Maintained 100% Zakat segregation with public line-item accounting",
    ],
    featuredProject: {
      name: "Project Ramadan 2026",
      slug: "project-ramadan-2026",
      description: "৳85,800 Zakat food & clothing distribution on Day 1 of Ramadan in Sirajganj.",
    },
  },
];

/**
 * 100% SSR-Rendered Portfolio Tabs:
 * Renders ALL four category panels into the initial SSR HTML (using `hidden` attribute on inactive tabs)
 * so AI crawlers, Googlebot, and screen readers index every statistic and campaign link without JS execution.
 */
export default function InteractiveStats({ locale = "en" }: { locale?: LocaleCode }) {
  const [activeId, setActiveId] = useState<string>("winter");

  return (
    <div className="space-y-8">
      <div role="tablist" aria-label="Portfolio categories" className="flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const active = cat.id === activeId;
          return (
            <button
              key={cat.id}
              role="tab"
              id={`tab-${cat.id}`}
              aria-selected={active}
              aria-controls={`panel-${cat.id}`}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`px-4 py-2.5 rounded-full button-sm flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                active
                  ? "bg-[var(--ink-primary)] text-[var(--surface-card)] shadow-sm"
                  : "surface-card text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {CATEGORIES.map((cat) => {
        const isVisible = cat.id === activeId;
        return (
          <div
            key={cat.id}
            role="tabpanel"
            id={`panel-${cat.id}`}
            aria-labelledby={`tab-${cat.id}`}
            hidden={!isVisible}
            className={
              isVisible
                ? "surface-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                : "sr-only"
            }
          >
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Link
                    href={localizeHref(cat.pillarUrl, locale)}
                    className="caption-3 text-[var(--accent-emerald)] hover:underline"
                  >
                    Explore Pillar Hub →
                  </Link>
                </div>
                <h3 className="heading-4 text-[var(--ink-primary)]">{cat.name}</h3>
                <p className="body-3 text-[var(--ink-secondary)] mt-2">{cat.tagline}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {cat.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-4"
                  >
                    <span className="caption-4 text-[var(--ink-tertiary)] block">{s.label}</span>
                    <span className="title-1 font-mono text-[var(--ink-primary)] mt-1 block">
                      {s.value}
                    </span>
                    <span className="caption-5 text-[var(--ink-secondary)] mt-1 block">
                      {s.description}
                    </span>
                  </div>
                ))}
              </div>

              <ul className="space-y-2.5">
                {cat.achievements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 body-6 text-[var(--ink-secondary)]">
                    <Check className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4 pb-5 border-b border-[var(--border-subtle)]">
                <div>
                  <span className="caption-4 text-[var(--ink-tertiary)] block">Total Raised</span>
                  <span className="title-1 font-mono text-[var(--ink-primary)] mt-1 block">
                    ৳{cat.raised.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="caption-4 text-[var(--ink-tertiary)] block">Field Disbursed</span>
                  <span className="title-1 font-mono text-[var(--accent-emerald)] mt-1 block">
                    ৳{cat.spent.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="caption-4 text-[var(--ink-tertiary)]">Anchor Case Study</span>
                <h4 className="title-2 text-[var(--ink-primary)]">{cat.featuredProject.name}</h4>
                <p className="caption-2 text-[var(--ink-secondary)]">
                  {cat.featuredProject.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={localizeHref(`/projects/${cat.featuredProject.slug}`, locale)}
                  className="button-sm px-4 py-2.5 rounded-xl bg-[var(--ink-primary)] text-[var(--surface-card)] inline-flex items-center gap-1.5"
                >
                  Read Audit Report <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={localizeHref(cat.pillarUrl, locale)}
                  className="button-sm px-4 py-2.5 rounded-xl border border-[var(--border-strong)] text-[var(--ink-primary)] inline-flex items-center gap-1.5"
                >
                  Pillar Overview
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
