import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getGlobalStats, getPillars, getProjects } from "@/lib/contentParser";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import SpatialTiltCard from "@/components/ui/SpatialTiltCard";
import { ArrowRight, ArrowUpRight, Compass } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Impact & Six Focus Areas",
  description:
    "Explore We Do Charity Foundation's verified impact across 6 core focus areas in Bangladesh: rural madrasas, university access, climate-safe housing, WASH sanitation, widow dignity, and Zakat food security.",
  path: "/impact",
  keywords: [
    "we do charity impact pillars",
    "bangladesh grassroots development areas",
    "rural housing wash zakat education charity",
  ],
});

export default function ImpactHubPage() {
  const pillars = getPillars();
  const stats = getGlobalStats();
  const projects = getProjects();

  const schema = getGenericWebPageSchema({
    path: "/impact",
    title: "Our Impact & Focus Areas | We Do Charity",
    description:
      "Portfolio overview of 6 humanitarian and educational focus areas across Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Dhaka.",
    pageType: "CollectionPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "Our Impact", path: "/impact" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                Programmatic Architecture
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">
                Six focus areas grounded in rural reality.
              </h1>
              <p className="body-3 text-[var(--ink-secondary)]">
                Rather than scattering funds thinly, We Do Charity concentrates 100% of contributions into six interconnected pillars across riverine and tea-belt districts of Bangladesh.
              </p>
            </div>
            <Link
              href="/atlas"
              className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] inline-flex items-center gap-2 self-start"
            >
              <Compass className="h-4 w-4 text-[var(--accent-emerald)]" />
              <span>Explore in 3D Spatial Atlas</span>
            </Link>
          </div>

          {/* Aggregate Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">Completed Campaigns</span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1">
                {projects.length}
              </p>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">Total Raised</span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1">
                ৳{(stats.total_raised || 791976).toLocaleString()}
              </p>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">Direct Disbursed</span>
              <p className="heading-4 font-mono text-[var(--accent-emerald)] mt-1">
                ৳{(stats.total_spent || 704236).toLocaleString()}
              </p>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">Overhead Deducted</span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1">৳0 (0%)</p>
            </div>
          </div>

          {/* Six Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar) => (
              <SpatialTiltCard key={pillar.slug} className="h-full">
                <article className="surface-card rounded-3xl p-3 h-full flex flex-col">
                  <Link
                    href={`/impact/${pillar.slug}`}
                    className="relative h-56 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)] block"
                  >
                    <Image
                      src={pillar.heroImage}
                      alt={pillar.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </Link>
                  <div className="p-5 flex flex-col flex-grow space-y-4">
                    <div>
                      <span className="caption-4 text-[var(--accent-emerald)]">
                        {pillar.eyebrow}
                      </span>
                      <h2 className="heading-5 text-[var(--ink-primary)] mt-1">
                        <Link
                          href={`/impact/${pillar.slug}`}
                          className="hover:text-[var(--accent-emerald)]"
                        >
                          {pillar.title}
                        </Link>
                      </h2>
                    </div>
                    <p className="body-6 text-[var(--ink-secondary)] flex-grow">
                      {pillar.summary}
                    </p>
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {pillar.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl bg-[var(--surface-subtle)] p-3"
                        >
                          <span className="caption-5 text-[var(--ink-tertiary)] block truncate">
                            {m.label}
                          </span>
                          <span className="title-4 font-mono text-[var(--ink-primary)] mt-0.5 block">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                      <span className="caption-4 text-[var(--ink-tertiary)]">
                        {pillar.evidenceNote}
                      </span>
                      <Link
                        href={`/impact/${pillar.slug}`}
                        className="button-sm text-[var(--accent-emerald)] inline-flex items-center gap-1 shrink-0"
                      >
                        Explore Pillar <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </SpatialTiltCard>
            ))}
          </div>

          <div className="surface-card rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="heading-5 text-[var(--ink-primary)]">
                Inspect the complete multi-year audit table
              </h2>
              <p className="body-6 text-[var(--ink-secondary)]">
                Download and review every campaign line item in our 2024–2026 Annual Report.
              </p>
            </div>
            <Link
              href="/annual-report"
              className="button-md px-6 py-3 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)] inline-flex items-center gap-2 shrink-0"
            >
              <span>Read Annual Report</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
