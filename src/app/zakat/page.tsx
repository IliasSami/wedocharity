import { Metadata } from "next";
import Link from "next/link";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import { getVideosForPillar } from "@/lib/entityNetwork";
import TransparencyCalculator from "@/components/ui/TransparencyCalculator";
import ImpactAllocationSimulator from "@/components/interactive/ImpactAllocationSimulator";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Zakat Distribution Policy & 2.5% Direct Calculator",
  description:
    "How We Do Charity Foundation segregates, verifies, and distributes 100% of Zakat funds directly to eligible impoverished households in Bangladesh with zero administrative cut.",
  path: "/zakat",
  keywords: [
    "100 percent zakat policy bangladesh",
    "zero overhead zakat calculator",
    "direct tamlik zakat sirajganj",
    "ramadan zakat ration breakdown",
  ],
});

export default function ZakatPolicyPage() {
  const schema = getGenericWebPageSchema({
    path: "/zakat",
    title: "Zakat Distribution Policy & Calculator | We Do Charity",
    description:
      "100% direct Zakat governance, recipient eligibility checks, and calculator for Bangladeshi donors.",
    trail: [
      { name: "Home", path: "/" },
      { name: "Zakat Policy", path: "/zakat" },
    ],
  });

  const zakatVideos = getVideosForPillar("economic-empowerment-mutual-aid");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
                100% Tamlik &amp; Direct Disbursement
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">
                Zero-overhead Zakat stewardship.
              </h1>
              <p className="body-3 text-[var(--ink-secondary)]">
                Many large NGOs deduct up to one-eighth (12.5%) of Zakat under administrative collector allowances. At We Do Charity, co-founders waive all collector fees and fund every operational Taka personally so 100% of your Zakat reaches eligible impoverished households.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "Dedicated Zakat tracking across Ramadan 2025 (৳204,509) and Ramadan 2026 (৳85,800).",
                  "Direct ownership transfer (Tamlik) of staple food rations, clothing, shelter materials, or household stipends to verified Fuqara and Masakin recipients.",
                  "Wholesale procurement surpluses remain strictly inside Zakat-eligible household reserves.",
                ].map((pt) => (
                  <div
                    key={pt}
                    className="flex items-start gap-2.5 body-6 text-[var(--ink-secondary)]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  href="/projects/project-ramadan-2026"
                  className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] inline-flex items-center gap-1.5"
                >
                  <ShieldCheck className="h-4 w-4 text-[var(--accent-emerald)]" />
                  <span>Inspect Ramadan 2026 Zakat Audit</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <TransparencyCalculator />
            </div>
          </div>

          <ImpactAllocationSimulator pillarSlug="economic-empowerment-mutual-aid" />

          <EntityMediaProofHub
            videos={zakatVideos}
            heading="Official Ramadan Zakat Package Inspections & Video Proof"
            contextLabel="YouTube • Facebook • GBP Verification"
          />
        </div>
      </div>
    </>
  );
}
