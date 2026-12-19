import { Metadata } from "next";
import Link from "next/link";
import { getGlobalStats, getProjects } from "@/lib/contentParser";
import { getAnnualReportSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import ArticleVisualFigure from "@/components/interactive/ArticleVisualFigure";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Annual Impact & Financial Audit Report (2024–2026)",
  description:
    "Complete multi-year financial reconciliation of We Do Charity Foundation across 19 humanitarian, shelter, sanitation, Zakat, and educational campaigns in Bangladesh.",
  path: "/annual-report",
  keywords: [
    "we do charity annual report 2026",
    "bangladesh charity financial audit",
    "791976 bdt mutual aid ledger",
    "zero overhead ngo report",
  ],
});

export default function AnnualReportPage() {
  const stats = getGlobalStats();
  const projects = [...getProjects()].sort((a, b) => a.project_number - b.project_number);
  const schema = getAnnualReportSchema();

  const totalRaised = projects.reduce((s, p) => s + (Number(p.raised_bdt) || 0), 0);
  const totalSpent = projects.reduce((s, p) => s + (Number(p.spent_bdt) || 0), 0);
  const netReserve = Math.max(0, totalRaised - totalSpent);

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
              Consolidated Multi-Year Ledger • Oct 2024 – Dec 2026
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              Annual Impact &amp; Financial Audit Report
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              We Do Charity Foundation publishes an unredacted financial accounting of every campaign conducted since our founding in October 2024. Every Taka raised from donors is reconciled against direct field disbursements and ring-fenced Zakat reserves.
            </p>
          </div>

          {/* Executive Summary Figures */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">Gross Public Donations</span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1">
                ৳{totalRaised.toLocaleString()}
              </p>
              <span className="caption-5 text-[var(--ink-secondary)]">19 verified campaigns</span>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">Direct Field Expenditure</span>
              <p className="heading-4 font-mono text-[var(--accent-emerald)] mt-1">
                ৳{totalSpent.toLocaleString()}
              </p>
              <span className="caption-5 text-[var(--ink-secondary)]">
                Materials, rations, shelter &amp; fees
              </span>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">Earmarked Relief Reserve</span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1">
                ৳{netReserve.toLocaleString()}
              </p>
              <span className="caption-5 text-[var(--ink-secondary)]">
                Committed multi-month household aid
              </span>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <span className="caption-4 text-[var(--ink-tertiary)]">Founder-Funded Overhead</span>
              <p className="heading-4 font-mono text-[var(--ink-primary)] mt-1">100%</p>
              <span className="caption-5 text-[var(--ink-secondary)]">
                ৳0 deducted from donor pools
              </span>
            </div>
          </div>

          {/* Reconciliation Note (Explicitly showing the math per Sami's research integrity standards) */}
          <ArticleVisualFigure
            figureTitle="Consolidated Multi-Year Campaign Volume (Top 8 Drives)"
            figureSubtitle="Audited BDT raised vs direct field disbursement across highest-volume seasonal and shelter campaigns."
            campaigns={[...projects]
              .sort((a, b) => (Number(b.raised_bdt) || 0) - (Number(a.raised_bdt) || 0))
              .slice(0, 8)
              .map((p) => ({
                id: p.id,
                label: `#${p.project_number} ${p.name}`,
                raisedBdt: Number(p.raised_bdt) || 0,
                spentBdt: Number(p.spent_bdt) || Number(p.raised_bdt) || 0,
                geography: p.geography,
              }))}
          />

          <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
              <ShieldCheck className="h-4 w-4" />
              <span>Reconciliation &amp; Variance Notes</span>
            </div>
            <h2 className="heading-5 text-[var(--ink-primary)]">
              How surpluses and over-runs are settled
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 body-6 text-[var(--ink-secondary)]">
              <div className="space-y-2">
                <h3 className="title-3 text-[var(--ink-primary)]">
                  1. Campaign Over-Runs Paid by Co-Founders
                </h3>
                <p>
                  In Campaigns #5 (+৳570), #7 (+৳1,040), and #8 (+৳450), final carpentry, transport, or timber costs slightly exceeded collected campaign totals. Co-founders covered the ৳2,060 difference personally rather than drawing from other campaigns.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="title-3 text-[var(--ink-primary)]">
                  2. Wholesale Savings &amp; Earmarked Reserves
                </h3>
                <p>
                  In Campaign #10 (Ramadan 2025: ৳204,509 raised, ৳114,709 initial ration spend) and Campaign #18 (Ramadan 2026: ৳85,800 raised, ৳27,840 redirected into bereaved driver family &amp; disabled van-puller stipends), unspent wholesale reserves remain strictly ring-fenced for Zakat-eligible household sustenance.
                </p>
              </div>
            </div>
          </section>

          {/* Complete Chronological Ledger (P01 -> P19) */}
          <section className="surface-card rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <h2 className="heading-6 text-[var(--ink-primary)]">
                Chronological Campaign Audit Schedule (Campaign #1 → #{projects.length})
              </h2>
              <Link
                href="/api/knowledge-graph"
                className="caption-4 font-mono text-[var(--accent-emerald)] hover:underline"
              >
                JSON Export →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] caption-3 text-[var(--ink-secondary)]">
                    <th className="p-4">#</th>
                    <th className="p-4">Campaign Name</th>
                    <th className="p-4">District / Hub</th>
                    <th className="p-4">Period</th>
                    <th className="p-4 text-right">Raised</th>
                    <th className="p-4 text-right">Spent</th>
                    <th className="p-4 text-right">Case File</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] caption-1">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-[var(--surface-subtle)]/50">
                      <td className="p-4 font-mono text-[var(--ink-tertiary)]">
                        P{String(p.project_number).padStart(2, "0")}
                      </td>
                      <td className="p-4 font-semibold text-[var(--ink-primary)]">{p.name}</td>
                      <td className="p-4 text-[var(--ink-secondary)]">{p.geography}</td>
                      <td className="p-4 font-mono caption-4 text-[var(--ink-tertiary)]">
                        {p.date_range}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ৳{(Number(p.raised_bdt) || 0).toLocaleString()}
                      </td>
                      <td className="p-4 text-right font-mono text-[var(--accent-emerald)]">
                        ৳{(Number(p.spent_bdt) || 0).toLocaleString()}
                      </td>
                      <td className="p-4 text-right">
                        <Link
                          href={`/projects/${p.id}`}
                          className="inline-flex items-center gap-1 caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)]"
                        >
                          Audit <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[var(--surface-subtle)] font-semibold">
                    <td className="p-4" colSpan={4}>
                      Consolidated Totals ({stats.completed_projects || projects.length} Campaigns)
                    </td>
                    <td className="p-4 text-right font-mono">৳{totalRaised.toLocaleString()}</td>
                    <td className="p-4 text-right font-mono text-[var(--accent-emerald)]">
                      ৳{totalSpent.toLocaleString()}
                    </td>
                    <td className="p-4 text-right font-mono caption-4 text-[var(--ink-secondary)]">
                      0% Fee
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 surface-card rounded-3xl p-6">
            <div className="flex items-center gap-2 caption-2 text-[var(--ink-secondary)]">
              <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
              <span>Prepared &amp; verified by We Do Charity Co-Founding Board (Dhaka, Bangladesh)</span>
            </div>
            <Link
              href="/donate"
              className="button-sm px-5 py-2.5 rounded-full bg-[var(--accent-emerald)] text-white"
            >
              Contribute to Next Cycle
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
