import { Metadata } from "next";
import Link from "next/link";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Education, Sanitation & Shelter Micro-Grants",
  description:
    "Structured community micro-grant tracks from ৳3,500 to ৳48,000 BDT for rural classrooms, university admissions, sanitary latrines, and roof reconstructions across Bangladesh.",
  path: "/apply/micro-grants",
  keywords: [
    "community micro grants bangladesh",
    "rural classroom lighting grant",
    "sanitary toilet and roof repair grant",
  ],
});

export default function MicroGrantsPage() {
  const schema = getGenericWebPageSchema({
    path: "/apply/micro-grants",
    title: "Community Micro-Grants | We Do Charity",
    description:
      "Four verifiable micro-grant tracks modeled on audited We Do Charity field interventions in Bangladesh.",
    trail: [
      { name: "Home", path: "/" },
      { name: "Apply / Nominate", path: "/apply" },
      { name: "Micro-Grants", path: "/apply/micro-grants" },
    ],
  });

  const tracks = [
    {
      code: "TRACK 01",
      title: "Classroom Lighting, Acoustics & Library Micro-Grant",
      range: "৳3,500 – ৳15,000 BDT",
      turnaround: "5–10 days",
      summary:
        "Supplies high-lumen LED fixtures, timber bookshelves, floor sleeping mats, or Hifzkhana PA loudspeakers directly to rural community study halls.",
      benchmark: "Audited Precedents: Campaign #8 (৳8,100), #14 (৳3,480), #15 (৳8,500)",
      benchmarkUrl: "/projects/madrasa-loudspeaker-for-hifz",
    },
    {
      code: "TRACK 02",
      title: "Emergency Merit Enrollment Bridge Grant",
      range: "৳8,000 – ৳18,000 BDT",
      turnaround: "48–72 hours",
      summary:
        "Covers time-critical admission, hall registration, and core textbook fees for rural first-generation students admitted to public universities or polytechnics.",
      benchmark: "Audited Precedent: Campaign #4 — Begum Rokeya University (৳11,000)",
      benchmarkUrl: "/projects/omar-faruk-university-enrollment",
    },
    {
      code: "TRACK 03",
      title: "Enclosed Sanitary Latrine & Porch Stabilization Grant",
      range: "৳20,000 – ৳30,000 BDT",
      turnaround: "7–14 days",
      summary:
        "Installs flood-safe concrete ring-slab sanitation, privacy walls, and structural porch/floor repairs for elderly widows and disabled-breadwinner families.",
      benchmark: "Audited Precedents: Campaign #5 (৳23,970) & Campaign #11 (৳27,140)",
      benchmarkUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
    },
    {
      code: "TRACK 04",
      title: "Complete Rural Shelter Reconstruction Grant",
      range: "৳35,000 – ৳48,000 BDT",
      turnaround: "10–21 days",
      summary:
        "Rebuilds collapsed rural homesteads using treated framing posts, stabilized earthen/cement plinths, and durable corrugated iron roofing.",
      benchmark: "Audited Precedent: Campaign #17 — Rahela Chachi House Construction (৳40,650)",
      benchmarkUrl: "/projects/rahela-chachi-house-construction",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Targeted Capital Deployment
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              Community Micro-Grant Tracks
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              Small, rapid, locally procured grants between ৳3,500 and ৳48,000 BDT solve permanent daily bottlenecks for rural households and study halls without bureaucratic delay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tracks.map((tr) => (
              <article key={tr.code} className="surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono caption-4 text-[var(--accent-emerald)]">{tr.code}</span>
                    <span className="font-mono caption-4 px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                      Review: {tr.turnaround}
                    </span>
                  </div>
                  <h2 className="heading-5 text-[var(--ink-primary)]">{tr.title}</h2>
                  <p className="title-2 font-mono text-[var(--accent-emerald)]">{tr.range}</p>
                  <p className="body-6 text-[var(--ink-secondary)]">{tr.summary}</p>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <span className="caption-5 text-[var(--ink-tertiary)]">{tr.benchmark}</span>
                  <Link
                    href={tr.benchmarkUrl}
                    className="caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1 shrink-0"
                  >
                    Precedent <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="surface-card rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="heading-5 text-[var(--ink-primary)]">
                Ready to submit a household or school nomination?
              </h2>
              <p className="body-6 text-[var(--ink-secondary)]">
                Referrals are free, confidential, and verified directly by district coordinators.
              </p>
            </div>
            <Link
              href="/apply"
              className="button-md px-6 py-3 rounded-full bg-[var(--accent-emerald)] text-white inline-flex items-center gap-2 shrink-0"
            >
              <span>Start Nomination</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
