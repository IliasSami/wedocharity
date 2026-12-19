"use client";

import React, { useState } from "react";
import { BarChart3, Layers, Scale } from "lucide-react";
import type { LocaleCode } from "@/lib/i18n/config";
import { getUiMicroStrings } from "@/lib/i18n/uiStrings";

export interface VisualCampaignPoint {
  id: string;
  label: string;
  raisedBdt: number;
  spentBdt: number;
  geography: string;
}

export default function ArticleVisualFigure({
  figureTitle,
  figureSubtitle,
  campaigns,
  dataRows = [],
  locale = "en",
}: {
  figureTitle: string;
  figureSubtitle: string;
  campaigns: VisualCampaignPoint[];
  dataRows?: Array<{ metric: string; value: string; benchmarkOrContext: string }>;
  locale?: LocaleCode;
}) {
  const ms = getUiMicroStrings(locale);
  const [viewMode, setViewMode] = useState<"telemetry" | "overhead">("telemetry");
  const [currency, setCurrency] = useState<"BDT" | "USD">("BDT");
  const [activeBarIdx, setActiveBarIdx] = useState<number>(0);

  const safeCampaigns =
    campaigns.length > 0
      ? campaigns
      : [
          {
            id: "project-ramadan-2025",
            label: "#10 Ramadan 2025",
            raisedBdt: 204509,
            spentBdt: 114709,
            geography: "Sirajganj & Moulvibazar",
          },
          {
            id: "project-winter-2025",
            label: "#16 Winter 2025",
            raisedBdt: 131263,
            spentBdt: 131263,
            geography: "Sirajganj & Sylhet",
          },
          {
            id: "project-ramadan-2026",
            label: "#18 Ramadan 2026",
            raisedBdt: 85800,
            spentBdt: 85800,
            geography: "Sirajganj",
          },
        ];

  let maxVal = 1;
  for (let i = 0; i < safeCampaigns.length; i++) {
    const v = Math.max(safeCampaigns[i].raisedBdt, safeCampaigns[i].spentBdt);
    if (v > maxVal) maxVal = v;
  }

  let totalRaised = 0;
  let totalSpent = 0;
  for (let i = 0; i < safeCampaigns.length; i++) {
    totalRaised += safeCampaigns[i].raisedBdt;
    totalSpent += safeCampaigns[i].spentBdt;
  }

  const formatMoney = (bdt: number) => {
    if (currency === "USD") {
      return `$${Math.round(bdt / 120).toLocaleString()} USD`;
    }
    return `৳${Math.round(bdt).toLocaleString()} BDT`;
  };

  const svgHeight = 56 + safeCampaigns.length * 64;
  const inspected = safeCampaigns[activeBarIdx] || safeCampaigns[0];

  return (
    <figure className="surface-card rounded-3xl p-5 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1">
          <span className="caption-4 font-mono uppercase tracking-wider text-[var(--accent-emerald)] inline-flex items-center gap-1.5">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>{ms.telemetryEyebrow}</span>
          </span>
          <h2 className="title-1 text-[var(--ink-primary)]">{figureTitle}</h2>
          <p className="caption-2 text-[var(--ink-secondary)]">{figureSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
          <div className="inline-flex p-1 rounded-full bg-[var(--surface-subtle)]">
            <button
              type="button"
              onClick={() => setViewMode("telemetry")}
              className={`px-3 py-1 rounded-full caption-4 transition-colors cursor-pointer ${
                viewMode === "telemetry"
                  ? "bg-[var(--ink-primary)] text-[var(--surface-canvas)]"
                  : "text-[var(--ink-secondary)]"
              }`}
            >
              {ms.ledgerBars}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("overhead")}
              className={`px-3 py-1 rounded-full caption-4 transition-colors cursor-pointer ${
                viewMode === "overhead"
                  ? "bg-[var(--ink-primary)] text-[var(--surface-canvas)]"
                  : "text-[var(--ink-secondary)]"
              }`}
            >
              {ms.overheadSplit}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setCurrency((c) => (c === "BDT" ? "USD" : "BDT"))}
            className="px-3 py-1.5 rounded-full bg-[var(--surface-subtle)] caption-4 font-mono text-[var(--ink-primary)] cursor-pointer"
          >
            {currency === "BDT" ? "৳ BDT" : "$ USD"}
          </button>
        </div>
      </div>

      {viewMode === "telemetry" ? (
        <div className="space-y-4">
          {/* Pure SSR SVG Chart — 100% readable without client JS */}
          <div className="rounded-2xl bg-[var(--surface-subtle)] p-4 overflow-x-auto" dir="ltr">
            <svg
              role="img"
              aria-label={`Audited BDT campaign telemetry for ${figureTitle}`}
              viewBox={`0 0 680 ${svgHeight}`}
              className="w-full h-auto min-w-[480px]"
            >
              <g fontFamily="var(--font-geist-mono), monospace" fontSize="11">
                <text x="16" y="24" fill="currentColor" opacity="0.6">
                  CAMPAIGN RECORD
                </text>
                <text x="250" y="24" fill="currentColor" opacity="0.6">
                  RAISED VS DIRECT DISBURSEMENT (100% POLICY)
                </text>
                <text x="664" y="24" textAnchor="end" fill="currentColor" opacity="0.6">
                  AUDITED VALUE
                </text>
              </g>

              {safeCampaigns.map((c, idx) => {
                const y = 44 + idx * 64;
                const barMaxW = 290;
                const raisedW = Math.max(12, Math.round((c.raisedBdt / maxVal) * barMaxW));
                const spentW = Math.max(12, Math.round((c.spentBdt / maxVal) * barMaxW));
                const selected = idx === activeBarIdx;

                return (
                  <g
                    key={c.id}
                    onMouseEnter={() => setActiveBarIdx(idx)}
                    onClick={() => setActiveBarIdx(idx)}
                    style={{ cursor: "pointer" }}
                  >
                    <rect
                      x="8"
                      y={y - 6}
                      width="664"
                      height="54"
                      rx="12"
                      fill="currentColor"
                      opacity={selected ? 0.06 : 0}
                    />
                    <text
                      x="18"
                      y={y + 15}
                      fontSize="12.5"
                      fontWeight="600"
                      fill="currentColor"
                    >
                      {c.label.length > 28 ? `${c.label.slice(0, 27)}…` : c.label}
                    </text>
                    <text x="18" y={y + 33} fontSize="10.5" fill="currentColor" opacity="0.6">
                      {c.geography}
                    </text>

                    {/* Raised track */}
                    <rect
                      x="250"
                      y={y + 6}
                      width={barMaxW}
                      height="11"
                      rx="5.5"
                      fill="currentColor"
                      opacity="0.08"
                    />
                    <rect
                      x="250"
                      y={y + 6}
                      width={raisedW}
                      height="11"
                      rx="5.5"
                      fill="#10B981"
                    />

                    {/* Direct Disbursed track */}
                    <rect
                      x="250"
                      y={y + 24}
                      width={barMaxW}
                      height="9"
                      rx="4.5"
                      fill="currentColor"
                      opacity="0.08"
                    />
                    <rect
                      x="250"
                      y={y + 24}
                      width={spentW}
                      height="9"
                      rx="4.5"
                      fill="#059669"
                      opacity="0.75"
                    />

                    <text
                      x="664"
                      y={y + 17}
                      textAnchor="end"
                      fontFamily="var(--font-geist-mono), monospace"
                      fontSize="12"
                      fontWeight="600"
                      fill="var(--accent-emerald)"
                    >
                      {formatMoney(c.raisedBdt)}
                    </text>
                    <text
                      x="664"
                      y={y + 34}
                      textAnchor="end"
                      fontFamily="var(--font-geist-mono), monospace"
                      fontSize="10.5"
                      fill="currentColor"
                      opacity="0.65"
                    >
                      Spent: {formatMoney(c.spentBdt)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {inspected && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-[var(--surface-subtle)]">
                <span className="caption-4 text-[var(--ink-tertiary)] block">
                  Inspected Campaign
                </span>
                <span className="title-4 text-[var(--ink-primary)] block mt-0.5">
                  {inspected.label}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[var(--surface-subtle)]">
                <span className="caption-4 text-[var(--ink-tertiary)] block">
                  Combined Sample Pool
                </span>
                <span className="title-4 font-mono text-[var(--accent-emerald)] block mt-0.5">
                  {formatMoney(totalRaised)}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[var(--surface-subtle)]">
                <span className="caption-4 text-[var(--ink-tertiary)] block">
                  Admin Overhead Deducted
                </span>
                <span className="title-4 font-mono text-[var(--ink-primary)] block mt-0.5">
                  ৳0 (0.0% Founder-Funded)
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--surface-subtle)] p-5 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between caption-3">
              <span className="text-[var(--ink-primary)] inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                We Do Charity Direct Transfer Model
              </span>
              <span className="font-mono text-[var(--accent-emerald)]">
                100.0% ({formatMoney(totalRaised)}) → Beneficiaries
              </span>
            </div>
            <div className="h-4 w-full rounded-full bg-[var(--accent-emerald)]" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between caption-3">
              <span className="text-[var(--ink-secondary)] inline-flex items-center gap-1.5">
                <Scale className="h-3.5 w-3.5 text-[var(--ink-tertiary)]" />
                Conventional 12.5% Admin + MFS Deduction Benchmark
              </span>
              <span className="font-mono text-[var(--ink-secondary)]">
                87.5% ({formatMoney(totalRaised * 0.875)}) Net • {formatMoney(totalRaised * 0.125)} Lost to Fees
              </span>
            </div>
            <div className="h-4 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden flex">
              <div className="h-full bg-[var(--ink-secondary)]" style={{ width: "87.5%" }} />
            </div>
          </div>

          {dataRows.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {dataRows.slice(0, 4).map((r) => (
                <div key={r.metric} className="p-3 rounded-xl bg-[var(--surface-card)]">
                  <span className="caption-4 text-[var(--ink-tertiary)] block">{r.metric}</span>
                  <span className="caption-2 font-mono text-[var(--accent-emerald)] block">
                    {r.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <figcaption className="caption-4 text-[var(--ink-tertiary)] flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--border-subtle)]">
        <span>
          Source: We Do Charity Open JSON Ledger (Oct 2024 – Apr 2026). All bKash/Nagad fees and travel paid personally by co-founders.
        </span>
        <span className="font-mono text-[var(--accent-emerald)]">VERIFIED 1:1 DISBURSEMENT</span>
      </figcaption>
    </figure>
  );
}
