import { Metadata } from "next";
import { FileCheck, HeartHandshake, ShieldAlert, FileText } from "lucide-react";
import { getTermsSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Review the Terms of Service for We Do Charity Foundation, including our 100% direct donation policy, zero-overhead structure, and January 2026 non-clinical governance scope.",
  path: "/terms",
});

export default function TermsPage() {
  const termsSchema = getTermsSchema();

  const clauses = [
    {
      icon: FileCheck,
      title: "1. Platform Scope & Acceptance",
      body: "By accessing wedocharity.com, inspecting our public transparency ledgers, submitting community grant nominations, or contributing funds, you agree to these Terms of Service and applicable laws of Bangladesh.",
    },
    {
      icon: HeartHandshake,
      title: "2. 100% Direct Donation & Zero-Overhead Policy",
      body: "All public donations are voluntary charitable contributions. Zero administrative overhead is deducted from public campaign pools: co-founders personally fund web hosting, bKash/Nagad cash-out charges, and coordinator travel. Where wholesale bulk procurement yields savings, surplus balances are transparently reallocated to verified household or sanitation needs on the public ledger.",
    },
    {
      icon: ShieldAlert,
      title: "3. Acceptable Use & Security Integrity",
      body: "Submitting falsified transaction reference IDs, probing protected administrative routes (/api/admin/*), or misrepresenting affiliation with We Do Charity Foundation is strictly prohibited.",
    },
    {
      icon: FileText,
      title: "4. Non-Clinical Governance Scope",
      body: "Effective January 2026, We Do Charity allocates funds exclusively to audit-verifiable physical and educational interventions (safe rural housing, sanitary latrines, winter protection, food rations, and academic enrollment micro-grants) and does not fund acute hospital or ICU medical billing.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsSchema) }}
      />
      <div className="pt-28 sm:pt-36 pb-24 px-6">
        <div className="mx-auto max-w-3xl space-y-12">
          <div className="space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Governance Terms
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">Terms of Service</h1>
            <p className="caption-1 text-[var(--ink-secondary)] font-mono">
              Effective: March 2026 • We Do Charity Foundation
            </p>
          </div>

          <div className="space-y-6">
            {clauses.map((c) => {
              const Icon = c.icon;
              return (
                <section key={c.title} className="surface-card rounded-3xl p-6 sm:p-8 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] flex items-center justify-center">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h2 className="title-2 text-[var(--ink-primary)]">{c.title}</h2>
                  </div>
                  <p className="body-6 text-[var(--ink-secondary)]">{c.body}</p>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
