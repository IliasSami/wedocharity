import { Metadata } from "next";
import Link from "next/link";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import ApplyNominationForm from "./ApplyNominationForm";
import { AlertCircle, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Apply or Nominate a Household for Community Aid",
  description:
    "Refer a vulnerable rural family, student facing an enrollment deadline, or community madrasa in Bangladesh for verified zero-overhead assistance.",
  path: "/apply",
  keywords: [
    "apply for housing wash aid bangladesh",
    "nominate poor family charity sirajganj",
    "emergency student admission grant application",
  ],
});

export default function ApplyPage() {
  const schema = getGenericWebPageSchema({
    path: "/apply",
    title: "Apply or Nominate for Community Aid | We Do Charity",
    description:
      "Community referral and micro-grant intake portal for rural shelter, sanitation, student enrollment, and seasonal relief in Bangladesh.",
    trail: [
      { name: "Home", path: "/" },
      { name: "Apply / Nominate", path: "/apply" },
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
          <div className="max-w-3xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Community Referral Intake
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              Nominate a family or school for verified aid.
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              Many elderly widows and low-income families in rural Bangladesh lack smartphones or internet access. Teachers, neighbors, classmates, and community volunteers can submit a referral below for discreet on-site verification.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-10">
              <h2 className="heading-5 text-[var(--ink-primary)] mb-6">
                Community Aid Referral Form
              </h2>
              <ApplyNominationForm />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Eligible Needs</span>
                </div>
                <ul className="space-y-3 body-6 text-[var(--ink-secondary)]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span>Corrugated tin roof repairs and pond-bank home stabilization for elderly widows or disabled breadwinners.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span>Enclosed ring-slab sanitary toilets and safe household water access.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span>Verified public university or polytechnic admission fee cliffs.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span>Rural madrasa study hall lighting, timber bookshelves, bedding, and acoustics.</span>
                  </li>
                </ul>
                <Link
                  href="/apply/micro-grants"
                  className="pt-2 caption-3 text-[var(--accent-emerald)] inline-flex items-center gap-1 hover:underline"
                >
                  Inspect Micro-Grant Budget Ranges <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-3">
                <div className="flex items-center gap-2 caption-3 text-amber-600 dark:text-amber-400">
                  <AlertCircle className="h-4 w-4" />
                  <span>Important Scope Boundary (Jan 2026 Policy)</span>
                </div>
                <p className="body-6 text-[var(--ink-secondary)]">
                  We Do Charity does not accept applications for acute hospital admissions, surgical bills, ICU care, or commercial debt repayment. Focusing strictly on verifiable shelter, sanitation, food, and academic fees protects 100% donor auditability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
