"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, ShieldCheck } from "lucide-react";
import SpatialTiltCard from "@/components/ui/SpatialTiltCard";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { getUiMicroStrings } from "@/lib/i18n/uiStrings";

interface PillarUnitSpec {
  unitName: string;
  unitCostBdt: number;
  secondaryUnitName: string;
  secondaryCostBdt: number;
  benchmarkCite: string;
  presets: number[];
}

const PILLAR_SPECS: Record<string, PillarUnitSpec> = {
  "community-development-education": {
    unitName: "Rechargeable 5-Hr Backup LED Classroom Bulbs",
    unitCostBdt: 600,
    secondaryUnitName: "Tailored Madrasa Student Eid Packages",
    secondaryCostBdt: 1618,
    benchmarkCite: "Audited unit costs from Campaign #14 (৳600/bulb) & Campaign #10 (৳1,618/student).",
    presets: [2400, 8100, 16500, 46920],
  },
  "education-access-opportunity": {
    unitName: "Public University Enrollment Bridges",
    unitCostBdt: 11000,
    secondaryUnitName: "Orphan Student Iftar & Eid Gift Packs",
    secondaryCostBdt: 1583,
    benchmarkCite: "Audited unit costs from Campaign #4 (৳11,000 Begum Rokeya Univ) & Campaign #19 (৳9,500 / 6 students).",
    presets: [3200, 9500, 11000, 22000],
  },
  "climate-resilience-housing": {
    unitName: "High-GSM Winter Thermal Packages",
    unitCostBdt: 556,
    secondaryUnitName: "Porch & Tin Roof Reconstructions",
    secondaryCostBdt: 23970,
    benchmarkCite: "Audited unit costs from Campaign #16 (৳131,263 / 236 units) & Campaign #5 (৳23,970 roof build).",
    presets: [2800, 11000, 23970, 40650],
  },
  "health-sanitation-wellbeing": {
    unitName: "Concrete Ring-Slab Sanitary Latrine Builds",
    unitCostBdt: 11000,
    secondaryUnitName: "Household ORS + Soap Hygiene Bundles",
    secondaryCostBdt: 320,
    benchmarkCite: "Audited sanitation benchmarks from Campaign #10/#11 & Campaign #12 (Project Mira).",
    presets: [3200, 8000, 13544, 27140],
  },
  "equity-dignity-women": {
    unitName: "Months of Ultra-Poor Mother Sustenance",
    unitCostBdt: 2000,
    secondaryUnitName: "Full-Year Bereaved Family Support Pools",
    secondaryCostBdt: 20000,
    benchmarkCite: "Audited household benchmarks from Campaign #3 (৳24,000/12 mos) & Campaign #9 (৳20,000).",
    presets: [4000, 12000, 20000, 24000],
  },
  "economic-empowerment-mutual-aid": {
    unitName: "Wholesale Family Iftar / Mini Rations",
    unitCostBdt: 875,
    secondaryUnitName: "20-Item Multi-Generational Big Zakat Packs",
    secondaryCostBdt: 3350,
    benchmarkCite: "Audited ration tiers from Campaign #18 (৳770 Mini & ৳3,350 Big) & Campaign #10 (৳980 Iftar).",
    presets: [3350, 10050, 25000, 85800],
  },
};

export default function ImpactAllocationSimulator({
  pillarSlug,
  locale = "en",
}: {
  pillarSlug: string;
  locale?: LocaleCode;
}) {
  const ms = getUiMicroStrings(locale);
  const spec =
    PILLAR_SPECS[pillarSlug] || PILLAR_SPECS["economic-empowerment-mutual-aid"];
  const [amountBdt, setAmountBdt] = useState<number>(spec.presets[2] || 11000);

  const primaryUnits = (amountBdt / spec.unitCostBdt).toFixed(1);
  const secondaryUnits = (amountBdt / spec.secondaryCostBdt).toFixed(1);
  const savedFromOverhead = Math.round(amountBdt * 0.1435);

  return (
    <SpatialTiltCard className="surface-card rounded-3xl p-5 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="caption-4 font-mono uppercase tracking-wider text-[var(--accent-emerald)] inline-flex items-center gap-1.5">
            <Calculator className="h-3.5 w-3.5" />
            <span>{ms.simulatorEyebrow}</span>
          </span>
          <h2 className="title-1 text-[var(--ink-primary)]">
            {ms.simulatorTitle}
          </h2>
        </div>
        <span className="px-3 py-1 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] caption-4 font-mono self-start">
          {ms.zeroOverheadBadge}
        </span>
      </div>

      {/* Preset Chips + Range Scrub */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {spec.presets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAmountBdt(preset)}
              className={`px-3.5 py-1.5 rounded-full caption-3 font-mono transition-colors cursor-pointer ${
                amountBdt === preset
                  ? "cta-emerald"
                  : "bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <bdi dir="ltr">৳{preset.toLocaleString()}</bdi>
            </button>
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between caption-2">
            <label htmlFor={`sim-range-${pillarSlug}`} className="text-[var(--ink-secondary)]">
              {ms.contributionAmountBdt}
            </label>
            <span className="font-mono font-semibold text-[var(--ink-primary)]" dir="ltr">
              ৳{amountBdt.toLocaleString()} (~${Math.round(amountBdt / 120)} USD)
            </span>
          </div>
          <input
            id={`sim-range-${pillarSlug}`}
            type="range"
            min={600}
            max={100000}
            step={200}
            value={amountBdt}
            onChange={(e) => setAmountBdt(Number(e.target.value))}
            className="w-full accent-[#10B981] cursor-pointer"
          />
        </div>
      </div>

      {/* Real-Time Output Cards (SSR Pre-Populated at Default Preset) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] space-y-1">
          <span className="heading-4 font-mono text-[var(--accent-emerald)] block">
            {primaryUnits}
          </span>
          <span className="caption-2 text-[var(--ink-primary)] block font-medium">
            {spec.unitName}
          </span>
          <span className="caption-5 font-mono text-[var(--ink-tertiary)] block">
            @ ৳{spec.unitCostBdt.toLocaleString()} audited unit cost
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] space-y-1">
          <span className="heading-4 font-mono text-[var(--ink-primary)] block">
            {secondaryUnits}
          </span>
          <span className="caption-2 text-[var(--ink-primary)] block font-medium">
            {spec.secondaryUnitName}
          </span>
          <span className="caption-5 font-mono text-[var(--ink-tertiary)] block">
            @ ৳{spec.secondaryCostBdt.toLocaleString()} audited unit cost
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--accent-emerald-soft)] space-y-1">
          <span className="heading-4 font-mono text-[var(--accent-emerald)] block" dir="ltr">
            +৳{savedFromOverhead.toLocaleString()}
          </span>
          <span className="caption-2 text-[var(--ink-primary)] block font-medium">
            {ms.extraGoodsPreserved}
          </span>
          <span className="caption-5 text-[var(--ink-secondary)] block">
            {ms.foundersAbsorbNote}
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
        <p className="caption-4 text-[var(--ink-tertiary)] inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-emerald)] shrink-0" />
          <span>{spec.benchmarkCite}</span>
        </p>
        <Link
          href={localizeHref("/donate", locale)}
          className="button-sm px-4 py-2 rounded-full cta-emerald inline-flex items-center gap-1.5 self-start shrink-0"
        >
          <span>{ms.deployDirectlyBtn}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </SpatialTiltCard>
  );
}
