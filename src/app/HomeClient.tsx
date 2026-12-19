"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileSpreadsheet,
  Newspaper,
  ShieldCheck,
} from "lucide-react";
import TransparencyCalculator from "@/components/ui/TransparencyCalculator";
import LazyVideo from "@/components/ui/LazyVideo";
import InteractiveStats from "@/components/ui/InteractiveStats";
import ProjectCard from "@/components/ui/ProjectCard";
import TaglineReveal from "@/components/ui/TaglineReveal";
import SpatialTiltCard from "@/components/ui/SpatialTiltCard";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import { OFFICIAL_YOUTUBE_VIDEOS } from "@/lib/entityNetwork";
import { useLanguage } from "@/context/LanguageContext";
import type { Project } from "@/types/project";
import type { BlogArticle, ImpactPillar, NewsItem } from "@/types/content";

const BangladeshImpactDiorama3D = dynamic(
  () => import("@/components/spatial/BangladeshImpactDiorama3D"),
  {
    loading: () => (
      <div className="surface-card rounded-3xl p-8 space-y-4">
        <p className="caption-3 text-[var(--accent-emerald)] font-mono">
          REGIONAL OPERATIONS HUBS • BANGLADESH
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 caption-2 text-[var(--ink-secondary)]">
          <span>Sirajganj (13 campaigns)</span>
          <span>Moulvibazar &amp; Sylhet (5 campaigns)</span>
          <span>Kushtia (Madrasa infrastructure)</span>
          <span>Gopalganj (Household relief)</span>
          <span>Mirpur, Dhaka (Operations HQ)</span>
        </div>
      </div>
    ),
  }
);

const HOME_FAQS = [
  {
    q: "How does We Do Charity guarantee a 100% direct donation policy?",
    a: "All server hosting, payment cash-out fees, field transport, and administrative costs are paid personally by our four co-founders. Every Taka contributed by public donors goes directly to verified beneficiary goods, construction labor, or student fees.",
  },
  {
    q: "Where in Bangladesh does We Do Charity operate?",
    a: "Our primary field hubs operate in Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Mirpur (Dhaka), led on the ground by regional co-founders and vetted local coordinators.",
  },
  {
    q: "Can I fulfill my annual Zakat obligation through We Do Charity?",
    a: "Yes. Zakat contributions are tracked in dedicated campaign pools and distributed 100% to Zakat-eligible impoverished households, such as our Ramadan 2025 and Ramadan 2026 food and clothing distributions.",
  },
  {
    q: "Why are beneficiary faces never shown in close-up photographs?",
    a: "Under our Beneficiary Dignity Charter, we use protective aliases for vulnerable widows and families and prohibit exploitative close-up photography. We verify impact through itemized invoices, wide-angle structural documentation, and multi-founder ledger audits.",
  },
  {
    q: "Does We Do Charity fund emergency hospital or ICU bills?",
    a: "Following our January 2026 governance update, We Do Charity focuses exclusively on verifiable, sustainable interventions: rural home rehabilitation, sanitary latrines, winter protection, food security, and educational enrollment grants.",
  },
  {
    q: "How quickly do manual bKash or Nagad donations appear on the public ledger?",
    a: "Submitted transaction references are cross-checked against wallet and bank statements within 2 to 12 hours. Once verified, you receive an automated email receipt and the record is published on the live ledger.",
  },
];

const revealProps = {
  initial: false as const,
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

export default function HomeClient({
  config,
  stats,
  projects,
  pillars,
  latestBlogs,
  latestNews,
}: {
  config: any;
  stats: {
    total_raised: number;
    total_spent: number;
    lives_impacted: number;
    completed_projects: number;
  };
  projects: Project[];
  pillars: ImpactPillar[];
  latestBlogs: BlogArticle[];
  latestNews: NewsItem[];
}) {
  const { t, translateObject } = useLanguage();
  const translatedProjects = translateObject(projects) as Project[];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const totalRaised =
    stats?.total_raised ||
    translatedProjects.reduce((sum, p) => sum + (Number(p.raised_bdt) || 0), 0);

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION — Clean Apple Spatial Layout (B5: max-w-[680px] copy + single primary CTA + real field media) */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-6">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="mx-auto max-w-[680px] text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-card caption-3 text-[var(--ink-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
              <span>Audited Zero-Overhead Foundation • Est. October 2024</span>
            </div>

            <h1 className="heading-1 hero-ink-gradient pb-1">
              {t("pages.home.tagline", "Radical transparency for grassroots aid in Bangladesh.")}
            </h1>

            <p className="body-3 sm:text-lg text-[var(--ink-secondary)] max-w-[620px] mx-auto">
              {t(
                "pages.home.descriptionShort",
                "100% of every contribution funds verified rural home repairs, sanitary latrines, winter warmth, Zakat rations, and student scholarships across Bangladesh. Founders cover every Taka of overhead personally."
              )}
            </p>

            {/* Single Primary CTA + Quiet Secondary Audit Link */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/donate"
                className="w-full sm:w-auto button-md px-6 py-3.5 rounded-full bg-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-hover)] text-white transition-all duration-300 active:scale-[0.98] inline-flex items-center justify-center gap-2"
              >
                <span>{t("pages.home.ctaDonate", "Contribute 100% Directly")}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/dashboard"
                className="w-full sm:w-auto button-md px-6 py-3.5 rounded-full surface-card text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors duration-300 inline-flex items-center justify-center gap-2"
              >
                <FileSpreadsheet className="h-4 w-4 text-[var(--ink-secondary)]" />
                <span>Inspect Live Ledger</span>
              </Link>
            </div>

            {/* Proof Signal Directly Below Primary Action */}
            <p className="caption-2 text-[var(--ink-tertiary)] font-mono">
              ৳{totalRaised.toLocaleString()} BDT raised • 19 completed campaigns • 0% admin deduction
            </p>
          </div>

          {/* Spatial Bento Hero Stage — Real Field Video + Real Campaign Frames (Zero AI Slop) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8 surface-card rounded-3xl p-2">
              <div className="relative h-[320px] sm:h-[420px] w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                <LazyVideo
                  src="https://pub-71a8f65ebded4b039b2330b002892a4b.r2.dev/projects/project-12/1627674621284387.mp4"
                  poster="/projects/project-16/122226802352572098.webp"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="glass-island rounded-full px-3.5 py-1.5 caption-3 text-[var(--ink-primary)]">
                    Verified Field Footage • Sirajganj &amp; Moulvibazar Operations
                  </div>
                  <Link
                    href="/gallery"
                    className="glass-island rounded-full px-3.5 py-1.5 caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
                  >
                    320+ Field Records <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="surface-card rounded-3xl p-2 flex flex-col justify-between">
                <div className="relative h-44 rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                  <Image
                    src="/projects/project-18/122233984802572098.webp"
                    alt="Ramadan 2026 Day-1 Zakat distribution in Sirajganj"
                    fill
                    priority
                    fetchPriority="high"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="caption-4 font-mono text-[var(--accent-emerald)]">
                    CAMPAIGN #18 • SIRAJGANJ
                  </span>
                  <p className="title-3 text-[var(--ink-primary)] mt-0.5">
                    Day-1 Ramadan Zakat Rations (৳85,800)
                  </p>
                </div>
              </div>

              <div className="surface-card rounded-3xl p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <ShieldCheck className="h-6 w-6 text-[var(--accent-emerald)]" />
                  <span className="caption-4 font-mono px-2.5 py-1 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]">
                    VERIFIED LEDGER
                  </span>
                </div>
                <div className="my-4">
                  <p className="heading-3 font-mono text-[var(--ink-primary)]">100%</p>
                  <p className="caption-1 text-[var(--ink-secondary)] mt-1">
                    Every Taka reaches beneficiaries. Founders absorb all gateway, travel, and web costs.
                  </p>
                </div>
                <Link
                  href="/annual-report"
                  className="caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
                >
                  Read 2024–2026 Audit Report <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MANDATORY WORD-BY-WORD TAGLINE REVEAL (ai-design-skills B11) */}
      <TaglineReveal
        eyebrow="Our Founding Principle"
        text="Charity does not decrease wealth. When every single Taka is tracked on an open ledger with zero administrative cut, grassroots mutual aid rebuilds roofs, protects dignity, and keeps rural scholars in school."
      />

      {/* 3. SPATIAL 3D OPERATIONS DIORAMA */}
      <motion.section {...revealProps} className="py-20 sm:py-24 px-6">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                3D Spatial Footprint
              </span>
              <h2 className="heading-2 text-[var(--ink-primary)]">
                Explore operations across Bangladesh in 3D
              </h2>
              <p className="body-3 text-[var(--ink-secondary)]">
                Each hexagonal island represents a verified regional hub and each orbiting crystal maps directly to one of our 19 audited field campaigns.
              </p>
            </div>
            <Link
              href="/atlas"
              className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-2 self-start"
            >
              <Compass className="h-4 w-4 text-[var(--accent-emerald)]" />
              <span>Launch Full-Viewport Atlas</span>
            </Link>
          </div>

          <BangladeshImpactDiorama3D
            projects={translatedProjects.map((p) => ({
              id: p.id,
              project_number: p.project_number,
              name: p.name,
              geography: p.geography,
              raised_bdt: Number(p.raised_bdt) || 0,
              spent_bdt: Number(p.spent_bdt) || 0,
              status: p.status,
              date_range: p.date_range,
            }))}
          />
        </div>
      </motion.section>

      {/* 4. SIX IMPACT FOCUS AREAS (Bento Grid with Real Field Photography) */}
      <motion.section
        {...revealProps}
        className="py-20 sm:py-24 px-6 bg-[var(--surface-card)] border-y border-[var(--border-subtle)]"
      >
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                Six Core Focus Areas
              </span>
              <h2 className="heading-2 text-[var(--ink-primary)]">
                Sustainable aid built around household dignity
              </h2>
              <p className="body-3 text-[var(--ink-secondary)]">
                Every campaign maps to a dedicated impact pillar backed by local procurement, itemized receipts, and long-term structural utility.
              </p>
            </div>
            <Link
              href="/impact"
              className="button-sm text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
            >
              Explore All Impact Pillars <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <SpatialTiltCard key={pillar.slug} className="h-full">
                <Link
                  href={`/impact/${pillar.slug}`}
                  className="group block h-full rounded-3xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-2 hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                    <Image
                      src={pillar.heroImage}
                      alt={pillar.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <span className="caption-4 text-[var(--accent-emerald)] block">
                      {pillar.eyebrow}
                    </span>
                    <h3 className="title-1 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] transition-colors">
                      {pillar.shortTitle}
                    </h3>
                    <p className="body-6 text-[var(--ink-secondary)] line-clamp-3">
                      {pillar.tagline}
                    </p>
                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between caption-3 text-[var(--ink-primary)]">
                      <span>{pillar.projectIds.length} Verified Campaigns</span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent-emerald)]" />
                    </div>
                  </div>
                </Link>
              </SpatialTiltCard>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5. INTERACTIVE PORTFOLIO BREAKDOWN & 100% CALCULATOR */}
      <motion.section {...revealProps} className="py-20 sm:py-24 px-6">
        <div className="mx-auto max-w-6xl space-y-20">
          <InteractiveStats />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                How Direct Mutual Aid Works
              </span>
              <h2 className="heading-2 text-[var(--ink-primary)]">
                Three steps from mobile transfer to audited delivery
              </h2>
              <p className="body-3 text-[var(--ink-secondary)]">
                Traditional charities lose 15% to 35% of donations across office rent, salaried layers, and agency fees. Our co-founders underwrite every operational cost privately.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  {
                    step: "01",
                    title: "Send via bKash, Nagad, Upay, or Bank",
                    desc: "Choose a specific campaign or Zakat pool and submit your transaction reference in 60 seconds.",
                  },
                  {
                    step: "02",
                    title: "2–12 Hour Statement Verification",
                    desc: "Co-founders verify your transfer directly against wallet and bank statements and issue an email receipt.",
                  },
                  {
                    step: "03",
                    title: "Local Procurement & Public Ledger Proof",
                    desc: "District coordinators purchase supplies locally, deliver directly, and publish itemized BDT breakdowns.",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="surface-card rounded-2xl p-4 flex items-start gap-4"
                  >
                    <span className="font-mono caption-3 px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] text-[var(--accent-emerald)] shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="title-3 text-[var(--ink-primary)]">{item.title}</h3>
                      <p className="body-6 text-[var(--ink-secondary)] mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <TransparencyCalculator />
            </div>
          </div>
        </div>
      </motion.section>

      {/* 6. RECENT VERIFIED CAMPAIGNS */}
      <motion.section
        {...revealProps}
        className="py-20 sm:py-24 px-6 bg-[var(--surface-card)] border-y border-[var(--border-subtle)]"
      >
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                Field Archive
              </span>
              <h2 className="heading-2 text-[var(--ink-primary)]">
                {t("pages.home.recentImpact", "Recent audited campaigns")}
              </h2>
            </div>
            <Link
              href="/projects"
              className="button-sm px-4 py-2.5 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-primary)] inline-flex items-center gap-1.5 self-start"
            >
              <span>View All 19 Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {translatedProjects.slice(0, 6).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <EntityMediaProofHub
            videos={OFFICIAL_YOUTUBE_VIDEOS.slice(0, 4)}
            heading="Official YouTube Dispatches, Facebook Feed & Mirpur HQ Verification"
            contextLabel="Connected Entity Network (@wedocharitywork)"
          />
        </div>
      </motion.section>

      {/* 7. RESEARCH KNOWLEDGE HUB & NEWSROOM PREVIEW */}
      {(latestBlogs.length > 0 || latestNews.length > 0) && (
        <motion.section {...revealProps} className="py-20 sm:py-24 px-6">
          <div className="mx-auto max-w-6xl space-y-16">
            {latestBlogs.length > 0 && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5" /> Field Research &amp; Evidence
                    </span>
                    <h2 className="heading-3 text-[var(--ink-primary)]">
                      Data-backed philanthropy &amp; rural development insights
                    </h2>
                  </div>
                  <Link
                    href="/blog"
                    className="button-sm text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
                  >
                    Browse All Research Articles <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {latestBlogs.slice(0, 3).map((b) => (
                    <Link
                      key={b.slug}
                      href={`/blog/${b.slug}`}
                      className="group surface-card rounded-3xl p-2 flex flex-col hover:shadow-[var(--shadow-floating)] transition-shadow duration-500"
                    >
                      <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                        <Image
                          src={b.heroImage}
                          alt={b.heroAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-grow">
                        <span className="caption-4 text-[var(--accent-emerald)] mb-1.5">
                          {b.clusterLabel}
                        </span>
                        <h3 className="title-2 text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald)] transition-colors line-clamp-2 mb-2">
                          {b.title}
                        </h3>
                        <p className="body-6 text-[var(--ink-secondary)] line-clamp-3 mb-4">
                          {b.excerpt}
                        </p>
                        <div className="mt-auto pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between caption-4 text-[var(--ink-tertiary)] font-mono">
                          <span>{b.publishedAt}</span>
                          <span>{b.readingTimeMinutes} min read</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {latestNews.length > 0 && (
              <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Newspaper className="h-4 w-4 text-[var(--accent-emerald)]" />
                    <h3 className="heading-6 text-[var(--ink-primary)]">Foundation Newsroom</h3>
                  </div>
                  <Link
                    href="/news"
                    className="caption-3 text-[var(--accent-emerald)] hover:underline"
                  >
                    All Press &amp; Dispatches →
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {latestNews.map((n) => (
                    <Link
                      key={n.slug}
                      href={`/news/${n.slug}`}
                      className="rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-4 hover:border-[var(--border-strong)] transition-colors space-y-2"
                    >
                      <div className="flex items-center justify-between caption-4 text-[var(--ink-tertiary)]">
                        <span>{n.category}</span>
                        <span className="font-mono">{n.publishedAt}</span>
                      </div>
                      <h4 className="title-3 text-[var(--ink-primary)] line-clamp-2">{n.title}</h4>
                      <p className="caption-2 text-[var(--ink-secondary)] line-clamp-2">
                        {n.excerpt}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.section>
      )}

      {/* 8. AEO FAQ SECTION (H3 semantic questions per Sami's SEO standards) */}
      <motion.section
        {...revealProps}
        className="py-20 sm:py-24 px-6 bg-[var(--surface-card)] border-t border-[var(--border-subtle)]"
      >
        <div className="mx-auto max-w-3xl space-y-10">
          <div className="text-center space-y-2">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Transparency &amp; Policy Answers
            </span>
            <h2 className="heading-3 text-[var(--ink-primary)]">Frequently asked questions</h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] overflow-hidden"
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 title-3 text-[var(--ink-primary)]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[var(--ink-tertiary)] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    className={
                      isOpen ? "px-6 pb-5 body-6 text-[var(--ink-secondary)]" : "sr-only"
                    }
                  >
                    {item.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 9. FINAL CONVERSION CTA */}
      <section className="py-20 sm:py-24 px-6">
        <div className="mx-auto max-w-4xl surface-card rounded-3xl p-8 sm:p-14 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--accent-emerald-soft)] caption-3 text-[var(--accent-emerald)]">
            <CheckCircle2 className="h-4 w-4" />
            <span>Zero Overhead • Verified Within 2–12 Hours</span>
          </div>
          <h2 className="heading-2 text-[var(--ink-primary)] max-w-[600px] mx-auto">
            Fund direct relief that reaches rural families intact.
          </h2>
          <p className="body-3 text-[var(--ink-secondary)] max-w-xl mx-auto">
            Contribute via bKash, Nagad, Upay, or bank transfer, or nominate a vulnerable household in need of safe shelter, sanitation, or enrollment aid.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/donate"
              className="w-full sm:w-auto button-md px-7 py-3.5 rounded-full bg-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-hover)] text-white transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Contribute 100% Directly</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/apply"
              className="w-full sm:w-auto button-md px-7 py-3.5 rounded-full border border-[var(--border-strong)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors inline-flex items-center justify-center"
            >
              Nominate a Household
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
