"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import LazyVideo from "@/components/ui/LazyVideo";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, ArrowUpRight, ShieldCheck, Users, Layers, FileSpreadsheet } from "lucide-react";

export default function AboutClient({
  totalRaised,
  totalProjects,
  siteData,
  founders,
}: {
  totalRaised: number;
  totalProjects: number;
  siteData: any;
  founders: any[];
}) {
  const { language, translateObject } = useLanguage();
  const isBn = language === "bn";
  const translatedFounders = translateObject(founders);

  return (
    <div className="pt-28 sm:pt-36 pb-20 px-6">
      <div className="mx-auto max-w-6xl space-y-20">
        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              {isBn ? "প্রতিষ্ঠিত অক্টোবর ২০২৪" : "Established October 2024 • Bangladesh"}
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              {isBn
                ? "শতভাগ স্বচ্ছতা ও মর্যাদার সাথে তৃণমূল মানবিক সহায়তা"
                : "Grassroots mutual aid built on radical auditability."}
            </h1>
            <p className="body-3 text-[var(--ink-secondary)] max-w-2xl">
              {isBn
                ? "উই ডু চ্যারিটি ফাউন্ডেশন বাংলাদেশে তরুণদের নেতৃত্বে পরিচালিত একটি অলাভজনক মানবিক উদ্যোগ। অনুদানের ১০০% অর্থ সরাসরি গৃহ পুনর্বাসন, স্বাস্থ্যসম্মত স্যানিটেশন, শীতবস্ত্র, যাকাত খাদ্য সহায়তা ও শিক্ষাবৃত্তিতে ব্যয় হয়।"
                : `We Do Charity Foundation is a youth-led non-profit collective in Bangladesh operating under a strict 100% direct donation policy. Across ${totalProjects} completed campaigns and ৳${totalRaised.toLocaleString()} BDT raised, zero administrative fees have ever been deducted from donor contributions.`}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/about/team"
                className="button-sm px-4 py-2.5 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)] inline-flex items-center gap-1.5"
              >
                <Users className="h-4 w-4" /> Meet Our Team
              </Link>
              <Link
                href="/about/governance"
                className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] inline-flex items-center gap-1.5"
              >
                <ShieldCheck className="h-4 w-4 text-[var(--accent-emerald)]" /> Governance Charter
              </Link>
              <Link
                href="/about/partnerships"
                className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] inline-flex items-center gap-1.5"
              >
                <Layers className="h-4 w-4" /> Partnerships
              </Link>
              <Link
                href="/annual-report"
                className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] inline-flex items-center gap-1.5"
              >
                <FileSpreadsheet className="h-4 w-4" /> Annual Report
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 surface-card rounded-3xl p-2">
            <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
              <LazyVideo
                src="https://pub-71a8f65ebded4b039b2330b002892a4b.r2.dev/projects/project-3/1245509093244578.mp4"
                poster="/projects/project-10/122177916374572098.webp"
                controls
                autoPlay={false}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex items-center justify-between">
              <span className="caption-2 text-[var(--ink-secondary)]">
                Field verification footage • Rural household support
              </span>
              <Link href="/gallery" className="caption-3 text-[var(--accent-emerald)]">
                Archive →
              </Link>
            </div>
          </div>
        </div>

        {/* Three Foundational Pillars */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Foundational Architecture
            </span>
            <h2 className="heading-3 text-[var(--ink-primary)]">Three core pillars of mutual aid</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Sharing Wealth (Direct Relief & Shelter)",
                body: "Seasonal winter blanket drives, Ramadan Zakat food packages, corrugated-tin house reconstructions, and enclosed sanitary latrines across Sirajganj and Moulvibazar.",
                href: "/impact/climate-resilience-housing",
              },
              {
                num: "02",
                title: "Sharing Knowledge (Education & Study Halls)",
                body: "Emergency public university enrollment bridges and rural community madrasa upgrades including timber bookshelves, bedding, LED lighting, and PA systems.",
                href: "/impact/education-access-opportunity",
              },
              {
                num: "03",
                title: "Sharing Networks (Batch & Peer Mobilization)",
                body: "Connecting school alumni batches, digital professionals, and district volunteers so hyper-local household crises are verified and funded within days.",
                href: "/about/partnerships",
              },
            ].map((p) => (
              <div key={p.num} className="surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="font-mono caption-3 text-[var(--accent-emerald)]">PILLAR {p.num}</span>
                  <h3 className="title-1 text-[var(--ink-primary)]">{p.title}</h3>
                  <p className="body-6 text-[var(--ink-secondary)]">{p.body}</p>
                </div>
                <Link
                  href={p.href}
                  className="caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
                >
                  Explore Evidence <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Co-Founders Snapshot */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                Co-Founding Board
              </span>
              <h2 className="heading-3 text-[var(--ink-primary)]">Leadership that funds its own overhead</h2>
            </div>
            <Link
              href="/about/team"
              className="button-sm text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1"
            >
              Full Leadership &amp; Regional Hubs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {translatedFounders.map((founder: any) => (
              <div key={founder.id} className="surface-card rounded-3xl p-2 flex flex-col">
                <div className="relative h-60 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <h3 className="title-3 text-[var(--ink-primary)]">{founder.name}</h3>
                  <p className="caption-4 text-[var(--accent-emerald)]">{founder.title}</p>
                  <p className="caption-2 text-[var(--ink-secondary)] line-clamp-3">
                    {founder.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
