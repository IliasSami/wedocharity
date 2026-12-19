"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  FileSpreadsheet,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import ArticleVisualFigure from "@/components/interactive/ArticleVisualFigure";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

interface ProjectItem {
  id: string;
  project_number: number;
  name: string;
  date_range: string;
  raised_bdt: number;
  spent_bdt: number;
  status: string;
  geography: string;
}

interface ApprovedDonation {
  id?: string;
  transactionId?: string;
  amount: number;
  projectId: string;
  projectName: string;
  timestamp: string;
}

export default function DashboardClient({
  initialProjects,
  initialRaised,
  initialSpent,
  locale = "en",
  h1 = "Live Transparency Ledger",
  lead = "Every campaign budget, procurement expenditure, and earmarked Zakat reserve is reconciled publicly with zero administrative deduction.",
  syncLabel = "Verify Online Slips",
  syncedLabel = "Ledger Verified",
  raisedLabel = "Raised",
  spentLabel = "Field Disbursed",
  auditLabel = "Inspect Audit",
}: {
  initialProjects: ProjectItem[];
  initialRaised: number;
  initialSpent: number;
  locale?: LocaleCode;
  h1?: string;
  lead?: string;
  syncLabel?: string;
  syncedLabel?: string;
  raisedLabel?: string;
  spentLabel?: string;
  auditLabel?: string;
}) {
  const [projectsList, setProjectsList] = useState<ProjectItem[]>(initialProjects);
  const [totals, setTotals] = useState({ raised: initialRaised, spent: initialSpent });
  const [recentOnline, setRecentOnline] = useState<ApprovedDonation[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [syncedOnce, setSyncedOnce] = useState(false);

  const handleSyncLiveSlips = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/donations/submit");
      if (!res.ok) return;
      const data = await res.json();
      const approvedList: ApprovedDonation[] = data.donations || [];
      setRecentOnline(approvedList.slice(0, 10));
      setSyncedOnce(true);

      if (approvedList.length > 0) {
        const updatedProjects = initialProjects.map((p) => {
          const extra = approvedList
            .filter((d) => d.projectId === p.id)
            .reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
          return {
            ...p,
            raised_bdt: (Number(p.raised_bdt) || 0) + extra,
          };
        });
        setProjectsList(updatedProjects);

        const extraTotal = approvedList.reduce(
          (sum, d) => sum + (Number(d.amount) || 0),
          0
        );
        setTotals({
          raised: initialRaised + extraTotal,
          spent: initialSpent,
        });
      }
    } catch (err) {
      console.error("Failed loading live approved donations:", err);
    } finally {
      setSyncing(false);
    }
  };

  const reserveBalance = Math.max(0, totals.raised - totals.spent);

  const topCampaigns = [...projectsList]
    .sort((a, b) => b.raised_bdt - a.raised_bdt)
    .slice(0, 6)
    .map((p) => ({
      id: p.id,
      label: `#${p.project_number} ${p.name}`,
      raisedBdt: p.raised_bdt,
      spentBdt: p.spent_bdt || p.raised_bdt,
      geography: p.geography,
    }));

  return (
    <div className="pt-28 sm:pt-36 pb-20 px-6">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              Open Financial Ledger • BDT
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">{h1}</h1>
            <p className="body-3 text-[var(--ink-secondary)]">{lead}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 self-start">
            <button
              type="button"
              onClick={handleSyncLiveSlips}
              disabled={syncing}
              className="button-sm px-4 py-2.5 rounded-full surface-card text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[var(--accent-emerald)] ${syncing ? "animate-spin" : ""}`} />
              <span>{syncing ? "..." : syncedOnce ? syncedLabel : syncLabel}</span>
            </button>
            <Link
              href={localizeHref("/annual-report", locale)}
              className="button-sm px-4 py-2.5 rounded-full bg-[var(--ink-primary)] text-[var(--surface-canvas)] inline-flex items-center gap-2"
            >
              <FileSpreadsheet className="h-4 w-4 text-[var(--accent-emerald)]" />
              <span>2024-2026 Audit Report</span>
            </Link>
          </div>
        </div>

        {/* Metrics Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="surface-card rounded-3xl p-6 space-y-2">
            <div className="flex items-center justify-between text-[var(--ink-tertiary)] caption-4">
              <span>{raisedLabel}</span>
              <TrendingUp className="h-4 w-4 text-[var(--accent-emerald)]" />
            </div>
            <p className="heading-4 font-mono text-[var(--ink-primary)]">
              ৳{totals.raised.toLocaleString()}
            </p>
            <p className="caption-5 text-[var(--ink-secondary)]">
              Across {projectsList.length} audited campaigns
            </p>
          </div>

          <div className="surface-card rounded-3xl p-6 space-y-2">
            <div className="flex items-center justify-between text-[var(--ink-tertiary)] caption-4">
              <span>{spentLabel}</span>
              <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
            </div>
            <p className="heading-4 font-mono text-[var(--accent-emerald)]">
              ৳{totals.spent.toLocaleString()}
            </p>
            <p className="caption-5 text-[var(--ink-secondary)]">
              Materials, rations, shelter &amp; tuition
            </p>
          </div>

          <div className="surface-card rounded-3xl p-6 space-y-2">
            <div className="flex items-center justify-between text-[var(--ink-tertiary)] caption-4">
              <span>Committed Relief Reserve</span>
              <ShieldCheck className="h-4 w-4 text-[var(--accent-emerald)]" />
            </div>
            <p className="heading-4 font-mono text-[var(--ink-primary)]">
              ৳{reserveBalance.toLocaleString()}
            </p>
            <p className="caption-5 text-[var(--ink-secondary)]">
              Ring-fenced for ongoing family stipends
            </p>
          </div>

          <div className="surface-card rounded-3xl p-6 space-y-2">
            <div className="flex items-center justify-between text-[var(--ink-tertiary)] caption-4">
              <span>Administrative Overhead</span>
              <span className="font-mono text-[var(--accent-emerald)]">0.00%</span>
            </div>
            <p className="heading-4 font-mono text-[var(--ink-primary)]">৳0 BDT</p>
            <p className="caption-5 text-[var(--ink-secondary)]">
              Paid privately by co-founders
            </p>
          </div>
        </div>

        {/* Custom SSR SVG Visual Telemetry Figure */}
        <ArticleVisualFigure
          figureTitle="Top 6 Audited Campaigns by Capital Volume"
          figureSubtitle="Interactive visual distribution of raised funds vs direct field expenditures across largest drives."
          campaigns={topCampaigns}
        />

        {/* Campaign-by-Campaign Ledger Table */}
        <div className="surface-card rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="heading-6 text-[var(--ink-primary)]">
                Campaign-by-Campaign Audit Ledger
              </h2>
              <p className="caption-2 text-[var(--ink-secondary)] mt-0.5">
                Click any campaign row to inspect itemized receipts, beneficiary context, and field photography.
              </p>
            </div>
            <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
              Currency: BDT (৳)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] caption-3 text-[var(--ink-secondary)]">
                  <th className="p-4">ID</th>
                  <th className="p-4">Campaign</th>
                  <th className="p-4">Geography</th>
                  <th className="p-4">Timeline</th>
                  <th className="p-4 text-right">Raised (BDT)</th>
                  <th className="p-4 text-right">Disbursed (BDT)</th>
                  <th className="p-4 text-right">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] caption-1">
                {projectsList.map((p) => (
                  <tr
                    key={p.id}
                    className="hover:bg-[var(--surface-subtle)]/60 transition-colors"
                  >
                    <td className="p-4 font-mono text-[var(--ink-tertiary)]">
                      #{p.project_number}
                    </td>
                    <td className="p-4 font-semibold text-[var(--ink-primary)]">
                      <Link
                        href={localizeHref(`/projects/${p.id}`, locale)}
                        className="hover:text-[var(--accent-emerald)]"
                      >
                        {p.name}
                      </Link>
                    </td>
                    <td className="p-4 text-[var(--ink-secondary)]">{p.geography}</td>
                    <td className="p-4 font-mono caption-4 text-[var(--ink-tertiary)]">
                      {p.date_range}
                    </td>
                    <td className="p-4 text-right font-mono text-[var(--ink-primary)]">
                      ৳{(Number(p.raised_bdt) || 0).toLocaleString()}
                    </td>
                    <td className="p-4 text-right font-mono text-[var(--accent-emerald)]">
                      ৳{(Number(p.spent_bdt) || 0).toLocaleString()}
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        href={localizeHref(`/projects/${p.id}`, locale)}
                        className="inline-flex items-center gap-1 caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)]"
                      >
                        <span>{auditLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {recentOnline.length > 0 && (
          <div className="surface-card rounded-3xl p-6 space-y-4">
            <h2 className="heading-6 text-[var(--ink-primary)]">
              Recently Verified Online Slips
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recentOnline.map((d, i) => (
                <div
                  key={d.id || i}
                  className="rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-4 flex items-center justify-between"
                >
                  <div>
                    <p className="body-5 text-[var(--ink-primary)]">{d.projectName}</p>
                    <p className="caption-5 font-mono text-[var(--ink-tertiary)]">
                      Ref: {d.transactionId || "Verified"}
                    </p>
                  </div>
                  <span className="title-3 font-mono text-[var(--accent-emerald)]">
                    +৳{Number(d.amount).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
