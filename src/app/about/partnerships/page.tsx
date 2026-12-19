import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import { ArrowRight, ArrowUpRight, Handshake, Users } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Partnerships, Alumni Batches & Community Collaborations",
  description:
    "How school alumni batches, SEO & tech professional circles, and local community institutions partner with We Do Charity Foundation at 0% overhead.",
  path: "/about/partnerships",
  keywords: [
    "ssc batch charity collaboration bangladesh",
    "bangladesh seo community philanthropy",
    "co sponsor rural charity project",
  ],
});

export default function PartnershipsPage() {
  const schema = getGenericWebPageSchema({
    path: "/about/partnerships",
    title: "Partnerships & Alumni Collaborations | We Do Charity",
    description:
      "Verified batch collaborations and grassroots institutional partnerships executed by We Do Charity Foundation.",
    trail: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      { name: "Partnerships", path: "/about/partnerships" },
    ],
  });

  const collaborations = [
    {
      tag: "Campaign #4 & #19 • Sirajganj",
      title: "Unukha Pagla Pir High School — SSC 2020 Batch Circle",
      summary:
        "Classmates of co-founder Ilias Ahmed pooled rapid funds to rescue a batchmate's public university admission at Begum Rokeya University (৳11,000) and later co-sponsored an orphan Iftar and Eid gift drive (৳9,500).",
      image: "/projects/project-19/122237695898572098.webp",
      projectUrl: "/projects/orphan-iftar-eid-gifts-ssc-2020-batch-collaboration",
    },
    {
      tag: "Campaign #6 • Kushtia",
      title: "Bangladesh SEO & Digital Practitioner Peer Network",
      summary:
        "Practitioners from the Bangladeshi SEO community partnered with We Do Charity to fund food and operational support (৳29,600) for a community madrasa in Kushtia with itemized public reporting.",
      image: "/projects/project-6/122144429300572098.webp",
      projectUrl: "/projects/madrasa-second-support-kushtia",
    },
    {
      tag: "Campaigns #1, #8, #14 & #15 • Sirajganj",
      title: "Rural Family Madrasa & Hifzkhana Stewardship",
      summary:
        "Multi-cycle partnership upgrading student sleeping mats, timber bookshelves, LED study lighting, PA recitation systems, and holiday nutrition packages.",
      image: "/projects/project-8/122141791688572098.webp",
      projectUrl: "/projects/sirajganj-madrasa-bookshelf-bedding-feast",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="max-w-3xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Pillar 03 • Sharing Networks
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              Partnerships &amp; Alumni Batch Collaborations
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              In Bangladesh, school SSC/HSC batches, university departments, and remote tech teams want to fund real community projects together without losing money to opaque intermediaries. We provide the verification, local procurement, and public audit trail at zero fee.
            </p>
          </div>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {collaborations.map((c) => (
              <article key={c.title} className="surface-card rounded-3xl p-2 flex flex-col">
                <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow space-y-3">
                  <span className="caption-4 font-mono text-[var(--accent-emerald)]">{c.tag}</span>
                  <h2 className="title-2 text-[var(--ink-primary)]">{c.title}</h2>
                  <p className="body-6 text-[var(--ink-secondary)] flex-grow">{c.summary}</p>
                  <Link
                    href={c.projectUrl}
                    className="pt-3 border-t border-[var(--border-subtle)] caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center justify-between"
                  >
                    <span>Inspect Audited Campaign</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </section>

          <section className="surface-card rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
                <Handshake className="h-4 w-4" />
                <span>Co-Sponsor a Dedicated Campaign</span>
              </div>
              <h2 className="heading-4 text-[var(--ink-primary)]">
                Launch a co-branded batch or team relief drive
              </h2>
              <p className="body-6 text-[var(--ink-secondary)]">
                Pool ৳10,000 to ৳100,000+ with your alumni batch, agency team, or family circle. Our coordinators verify a specific shelter, sanitary latrine, winter drive, or classroom upgrade and publish a dedicated permanent audit URL for every contributor in your group.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/contact"
                className="button-md py-3.5 px-6 rounded-full bg-[var(--accent-emerald)] text-white text-center inline-flex items-center justify-center gap-2"
              >
                <span>Propose a Batch Drive</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/apply/micro-grants"
                className="button-sm py-3 px-6 rounded-full border border-[var(--border-strong)] text-[var(--ink-primary)] text-center inline-flex items-center justify-center gap-2"
              >
                <Users className="h-4 w-4" /> View Grant Tracks
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
