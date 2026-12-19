import { Metadata } from "next";
import Link from "next/link";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import { ArrowRight, CheckCircle2, MapPin, Users } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Volunteer & Campus Chapters Network",
  description:
    "Join We Do Charity Foundation's unpaid grassroots volunteer network across Sirajganj, Moulvibazar, Kushtia, and Dhaka for field verification and relief distribution.",
  path: "/volunteer",
  keywords: [
    "charity volunteer network bangladesh",
    "campus charity chapter sirajganj dhaka",
    "unpaid grassroots relief volunteers",
  ],
});

export default function VolunteerPage() {
  const schema = getGenericWebPageSchema({
    path: "/volunteer",
    title: "Volunteer & Campus Network | We Do Charity",
    description:
      "How students and local volunteers verify cases, pack seasonal rations, and audit grassroots distributions in Bangladesh.",
    trail: [
      { name: "Home", path: "/" },
      { name: "Volunteer Network", path: "/volunteer" },
    ],
  });

  const roles = [
    {
      title: "District Field Verifiers",
      hubs: "Sirajganj, Moulvibazar, Kushtia, Gopalganj",
      detail:
        "Conduct respectful neighbor and union-level household checks, measure roof/latrine site needs, and verify local timber or hardware vendor quotes.",
    },
    {
      title: "Seasonal Packing & Distribution Crew",
      hubs: "Ramadan & January Cold-Wave Drives",
      detail:
        "Assemble 20-item family food rations and thermal blanket bundles and deliver door-to-door to elderly and mobility-limited households.",
    },
    {
      title: "Campus & Alumni Batch Coordinators",
      hubs: "Universities, Polytechnics & High School Batches",
      detail:
        "Mobilize classmate micro-drives (৳5,000–৳50,000) to sponsor orphan feasts, study hall lights, or emergency enrollment bridges.",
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
              Unpaid Grassroots Service
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              Volunteer &amp; Campus Chapter Network
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              Every We Do Charity distribution is powered by unpaid student and community volunteers who cover their own tea and transport so donor contributions remain 100% untouched.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((r) => (
              <div key={r.title} className="surface-card rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-1.5 caption-4 text-[var(--accent-emerald)]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{r.hubs}</span>
                </div>
                <h2 className="title-1 text-[var(--ink-primary)]">{r.title}</h2>
                <p className="body-6 text-[var(--ink-secondary)]">{r.detail}</p>
              </div>
            ))}
          </div>

          <div className="surface-card rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
                <Users className="h-4 w-4" />
                <span>Volunteer Code of Conduct</span>
              </div>
              <h2 className="heading-5 text-[var(--ink-primary)]">
                Dignity first, receipts always
              </h2>
              <ul className="space-y-2 body-6 text-[var(--ink-secondary)]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0" />
                  <span>Never film distressed recipients or ask families for public praise on camera.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0" />
                  <span>Collect written shop vouchers for every staple sack, tin sheet, and cement ring.</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-4">
              <Link
                href="/contact"
                className="w-full button-md py-3.5 px-6 rounded-full bg-[var(--accent-emerald)] text-white inline-flex items-center justify-center gap-2"
              >
                <span>Register via Co-Founder Desk</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
