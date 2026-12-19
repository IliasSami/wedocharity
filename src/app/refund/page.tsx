import { Metadata } from "next";
import { AlertCircle, HelpCircle, Mail } from "lucide-react";
import { getRefundSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Return & Refund Policy",
  description:
    "Read We Do Charity's Return and Refund Policy covering immediate field deployment, duplicate payment resolution, and 48-hour claim verification.",
  path: "/refund",
});

export default function RefundPage() {
  const refundSchema = getRefundSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(refundSchema) }}
      />
      <div className="pt-28 sm:pt-36 pb-24 px-6">
        <div className="mx-auto max-w-3xl space-y-12">
          <div className="space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Financial Integrity
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">Return &amp; Refund Policy</h1>
            <p className="caption-1 text-[var(--ink-secondary)] font-mono">
              Effective: March 2026 • We Do Charity Foundation
            </p>
          </div>

          <div className="space-y-6">
            <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] flex items-center justify-center">
                  <AlertCircle className="h-4 w-4" />
                </div>
                <h2 className="title-2 text-[var(--ink-primary)]">1. Immediate Field Deployment</h2>
              </div>
              <p className="body-6 text-[var(--ink-secondary)]">
                Because We Do Charity deploys 100% of contributions directly into active procurement of food rations, corrugated roofing, concrete sanitation rings, and academic fees, completed charitable donations are <strong className="text-[var(--ink-primary)] font-medium">non-refundable</strong> once disbursed to a campaign.
              </p>
            </section>

            <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] flex items-center justify-center">
                  <HelpCircle className="h-4 w-4" />
                </div>
                <h2 className="title-2 text-[var(--ink-primary)]">2. Qualifying Exceptions</h2>
              </div>
              <p className="body-6 text-[var(--ink-secondary)]">
                Refunds are reviewed and honored in two verified scenarios:
              </p>
              <ul className="list-disc pl-5 space-y-2 body-6 text-[var(--ink-secondary)]">
                <li>
                  <strong className="text-[var(--ink-primary)] font-medium">Duplicate Transfers:</strong> Accidental double submission via mobile banking or payment gateway for a single intended contribution.
                </li>
                <li>
                  <strong className="text-[var(--ink-primary)] font-medium">Unauthorized Wallet Activity:</strong> Verified unauthorized transfer reported by the legal account holder prior to field disbursement.
                </li>
              </ul>
            </section>

            <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] flex items-center justify-center">
                  <Mail className="h-4 w-4" />
                </div>
                <h2 className="title-2 text-[var(--ink-primary)]">3. 48-Hour Claim Window</h2>
              </div>
              <p className="body-6 text-[var(--ink-secondary)]">
                Submit duplicate or erroneous transfer claims within <strong className="text-[var(--ink-primary)] font-medium">48 hours</strong> of the transaction by emailing{" "}
                <a
                  href="mailto:ilias@wedocharity.com"
                  className="text-[var(--accent-emerald)] underline underline-offset-4"
                >
                  ilias@wedocharity.com
                </a>{" "}
                or messaging <strong className="text-[var(--ink-primary)] font-mono">+880 1726-021267</strong> with your transaction reference ID, wallet digits, and timestamp.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
