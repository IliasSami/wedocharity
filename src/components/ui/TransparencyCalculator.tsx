"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function TransparencyCalculator() {
  const [mode, setMode] = useState<"donation" | "zakat">("donation");
  const [amount, setAmount] = useState<number>(3350);
  const [zakatableAssets, setZakatableAssets] = useState<number>(200000);

  const effectiveBdt = mode === "zakat" ? Math.round(zakatableAssets * 0.025) : amount;

  const describeImpact = (val: number) => {
    if (val < 1000) {
      return "Funds a complete 7-item Ramadan Mini Food Ration (৳770 in Campaign #18) or classroom LED bulbs for rural learners.";
    }
    if (val < 3500) {
      return "Covers a 20-item Big Family Ramadan Ration with ORS saline and traditional clothing (৳3,350 in Campaign #18) or winter thermal kits.";
    }
    if (val < 12000) {
      return "Bridges an entire public university merit enrollment cliff (৳11,000 in Campaign #4) or installs a madrasa PA / bookshelf unit.";
    }
    if (val < 28000) {
      return "Funds a full year of monthly sustenance for a bereaved household (৳20,000–৳24,000) or builds an enclosed sanitary toilet plus roof repair (৳27,140 in Campaign #11).";
    }
    return "Underwrites complete rural home construction for a vulnerable widow (৳40,650 in Campaign #17) or village-wide winter blanket relief.";
  };

  return (
    <div className="surface-card rounded-3xl p-6 sm:p-8 w-full max-w-xl mx-auto">
      <div className="flex items-center justify-between gap-3 mb-6">
        <div>
          <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
            Zero Deduction Simulator
          </span>
          <h3 className="heading-6 text-[var(--ink-primary)] mt-0.5">
            100% Direct Allocation Calculator
          </h3>
        </div>

        <div
          role="group"
          aria-label="Calculator mode"
          className="inline-flex rounded-full p-1 bg-[var(--surface-subtle)] border border-[var(--border-subtle)]"
        >
          <button
            type="button"
            onClick={() => setMode("donation")}
            className={`px-3 py-1 rounded-full caption-4 transition-all ${
              mode === "donation"
                ? "bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-xs"
                : "text-[var(--ink-secondary)]"
            }`}
          >
            Direct Aid
          </button>
          <button
            type="button"
            onClick={() => setMode("zakat")}
            className={`px-3 py-1 rounded-full caption-4 transition-all ${
              mode === "zakat"
                ? "bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-xs"
                : "text-[var(--ink-secondary)]"
            }`}
          >
            Zakat 2.5%
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {mode === "donation" ? (
          <div>
            <div className="flex items-baseline justify-between mb-2">
              <label htmlFor="wdc-calc-slider" className="body-5 text-[var(--ink-secondary)]">
                Contribution Amount
              </label>
              <span className="heading-5 font-mono text-[var(--ink-primary)]">
                ৳{amount.toLocaleString()}
              </span>
            </div>
            <input
              id="wdc-calc-slider"
              type="range"
              min={500}
              max={45000}
              step={250}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-[var(--surface-subtle)] accent-[var(--accent-emerald)]"
            />
            <div className="flex justify-between caption-5 font-mono text-[var(--ink-tertiary)] mt-1.5">
              <span>৳500</span>
              <span>৳11,000</span>
              <span>৳27,140</span>
              <span>৳45,000</span>
            </div>
          </div>
        ) : (
          <div>
            <label
              htmlFor="wdc-zakat-assets"
              className="body-5 text-[var(--ink-secondary)] block mb-2"
            >
              Net Zakatable Savings &amp; Gold Value (BDT)
            </label>
            <input
              id="wdc-zakat-assets"
              type="number"
              min={0}
              step={5000}
              value={zakatableAssets}
              onChange={(e) => setZakatableAssets(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] font-mono text-base text-[var(--ink-primary)]"
            />
            <p className="caption-2 text-[var(--ink-secondary)] mt-2">
              2.5% Annual Zakat Obligation:{" "}
              <strong className="font-mono text-[var(--ink-primary)]">
                ৳{effectiveBdt.toLocaleString()} BDT
              </strong>
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[var(--surface-subtle)] p-4 border border-[var(--border-subtle)]">
            <span className="caption-4 text-[var(--ink-tertiary)] block">
              Admin, Gateway &amp; Salary Cut
            </span>
            <span className="title-1 font-mono text-[var(--ink-primary)] mt-1 block">
              ৳0 (0%)
            </span>
            <span className="caption-5 text-[var(--ink-secondary)] mt-0.5 block">
              Covered personally by founders
            </span>
          </div>

          <div className="rounded-2xl bg-[var(--accent-emerald-soft)] p-4 border border-emerald-500/20">
            <span className="caption-4 text-[var(--accent-emerald)] block">
              Reaches Beneficiaries
            </span>
            <span className="title-1 font-mono text-[var(--accent-emerald)] mt-1 block">
              ৳{effectiveBdt.toLocaleString()}
            </span>
            <span className="caption-5 text-[var(--ink-secondary)] mt-0.5 block">
              100% direct procurement
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-[var(--surface-subtle)] p-4 border border-[var(--border-subtle)] space-y-1.5">
          <div className="flex items-center gap-1.5 caption-3 text-[var(--ink-primary)]">
            <ShieldCheck className="h-4 w-4 text-[var(--accent-emerald)]" />
            <span>Audited Field Equivalent</span>
          </div>
          <p className="body-6 text-[var(--ink-secondary)]">{describeImpact(effectiveBdt)}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/donate"
            className="flex-1 button-md py-3 px-5 rounded-xl bg-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-hover)] text-white text-center transition-colors flex items-center justify-center gap-2"
          >
            Contribute ৳{effectiveBdt.toLocaleString()} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard"
            className="button-sm py-3 px-4 rounded-xl border border-[var(--border-strong)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] text-center flex items-center justify-center"
          >
            Verify Ledger
          </Link>
        </div>
      </div>
    </div>
  );
}
