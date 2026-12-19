import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getConfig, getProjects } from "@/lib/contentParser";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import { OFFICIAL_YOUTUBE_VIDEOS } from "@/lib/entityNetwork";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Team & Regional Leadership",
  description:
    "Meet the four co-founders and regional operations leads behind We Do Charity Foundation across Dhaka, Sirajganj, Moulvibazar, and Kushtia.",
  path: "/about/team",
  keywords: [
    "we do charity founders",
    "ilias sami rabbi miah mahin dipto",
    "zero salary charity leadership bangladesh",
  ],
});

export default function TeamPage() {
  const config = getConfig();
  const projects = getProjects();
  const founders = config.founders || [];

  const schema = getGenericWebPageSchema({
    path: "/about/team",
    title: "Our Team & Regional Leadership | We Do Charity",
    description:
      "Co-founding board and district verification coordinators of We Do Charity Foundation in Bangladesh.",
    pageType: "AboutPage",
    trail: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      { name: "Our Team", path: "/about/team" },
    ],
  });

  const hubs = [
    {
      district: "Mirpur, Dhaka (Central Desk)",
      lead: "Ilias Ahmed (Sami) & Imtiaz Ahmed Dipto",
      scope: "Financial reconciliation, ledger audit, technology platform, and donor verification.",
    },
    {
      district: "Sirajganj & Jamuna Corridor",
      lead: "Mutasim Billah Mahin & Ilias Ahmed",
      scope: "Madrasa infrastructure, house reconstructions, Ramadan Day-1 Zakat, and northern winter drives.",
    },
    {
      district: "Moulvibazar & Sylhet Region",
      lead: "Rabbi Miah",
      scope: "Roof rehabilitation, sanitary latrine builds, widow sustenance, and Sylhet winter distributions.",
    },
    {
      district: "Kushtia & Western Outreach",
      lead: "Verified Partner Coordinators",
      scope: "Community madrasa support and peer-referred household verification.",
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
              Co-Founding Board &amp; District Hubs
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              Operators who fund their own overhead.
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              We Do Charity has zero salaried executives. Our four co-founders work full-time in digital search, engineering, and operations while personally underwriting all administrative, web hosting, cash-out, and field travel expenses across {projects.length} audited campaigns.
            </p>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {founders.map((founder: any) => (
              <article
                key={founder.id}
                className="surface-card rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row gap-6 items-start"
              >
                <div className="relative h-36 w-36 rounded-2xl overflow-hidden bg-[var(--surface-subtle)] shrink-0">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-3">
                  <div>
                    <h2 className="title-1 text-[var(--ink-primary)]">{founder.name}</h2>
                    <p className="caption-3 text-[var(--accent-emerald)] mt-0.5">{founder.title}</p>
                  </div>
                  <p className="body-6 text-[var(--ink-secondary)]">{founder.description}</p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    {founder.id === "ilias-ahmed" && (
                      <a
                        href="https://iliassami.com/about"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-0.5"
                      >
                        Executive Profile <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {founder.socials?.linkedin && (
                      <a
                        href={founder.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                      >
                        LinkedIn <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {founder.socials?.facebook && (
                      <a
                        href={founder.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-0.5"
                      >
                        Facebook <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                Field Verification Topology
              </span>
              <h2 className="heading-3 text-[var(--ink-primary)]">
                How regional verification works on the ground
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {hubs.map((hub) => (
                <div key={hub.district} className="surface-card rounded-3xl p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-[var(--accent-emerald)] caption-3">
                    <MapPin className="h-4 w-4" />
                    <span>{hub.district}</span>
                  </div>
                  <h3 className="title-2 text-[var(--ink-primary)]">{hub.lead}</h3>
                  <p className="body-6 text-[var(--ink-secondary)]">{hub.scope}</p>
                </div>
              ))}
            </div>
          </section>

          <EntityMediaProofHub
            videos={OFFICIAL_YOUTUBE_VIDEOS.slice(0, 3)}
            heading="Mirpur Operations Headquarters & Official Channels"
            contextLabel="Google Business Profile • YouTube • Facebook"
            showGbpMapDefault={true}
          />

          <section className="surface-card rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
                <ShieldCheck className="h-4 w-4" />
                <span>Multi-Founder Dual Sign-Off</span>
              </div>
              <h2 className="heading-5 text-[var(--ink-primary)]">
                Join our district volunteer verification network
              </h2>
              <p className="body-6 text-[var(--ink-secondary)]">
                University students, teachers, and community organizers assist with seasonal packaging and local vendor price checks.
              </p>
            </div>
            <Link
              href="/volunteer"
              className="button-md px-6 py-3 rounded-full bg-[var(--accent-emerald)] text-white inline-flex items-center gap-2 shrink-0"
            >
              <span>Volunteer Network</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
