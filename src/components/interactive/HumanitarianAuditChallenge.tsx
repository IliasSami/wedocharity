"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, CheckCircle2, HelpCircle, RotateCcw, ArrowUpRight } from "lucide-react";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

interface AuditScenario {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  proofUrl: string;
  proofLabel: string;
}

const SCENARIOS: AuditScenario[] = [
  {
    id: "zakat-cut",
    question:
      "If a donor contributes ৳10,000 BDT in Zakat through We Do Charity via bKash, how much reaches verified impoverished households?",
    options: [
      "৳8,750 BDT (after a standard 12.5% collector deduction)",
      "৳9,815 BDT (after deducting the 1.85% mobile cash-out fee)",
      "৳10,000 BDT (100% reaches recipients; founders cover cash-out and hosting privately)",
    ],
    correctIndex: 2,
    explanation:
      "Under Charter Article I, co-founders personally absorb every bKash/Nagad cash-out charge, hosting bill, and travel expense so 100% of the ৳10,000 reaches Zakat-eligible families.",
    proofUrl: "/zakat",
    proofLabel: "Verify Zakat Policy",
  },
  {
    id: "shelter-wash",
    question:
      "What durable physical outcome did ৳27,140 BDT deliver in Campaign #11 (Tara Banu's household near Moulvibazar)?",
    options: [
      "Temporary plastic tarpaulins for one monsoon week",
      "Pond-bank erosion stabilization with cement posts, floor sealing, and an enclosed sanitary toilet",
      "Administrative feasibility study report only",
    ],
    correctIndex: 1,
    explanation:
      "Direct local hardware procurement and village carpentry stabilized Tara Banu's eroding pond-bank home and installed a private concrete ring-slab sanitary latrine.",
    proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
    proofLabel: "Inspect Campaign #11",
  },
  {
    id: "surplus-governance",
    question:
      "When wholesale bazar sourcing in Ramadan 2026 saved funds below retail estimates, where did the unspent ৳27,840 BDT go?",
    options: [
      "Reallocated into multi-month sustenance stipends for a bereaved driver's widow and an injured van-puller's family",
      "Used for paid social media advertisements",
      "Retained as executive bonuses",
    ],
    correctIndex: 0,
    explanation:
      "Wholesale surpluses never enter overhead; Campaign #18 publicly logged and redirected the savings into recurring stipends for verified vulnerable households.",
    proofUrl: "/projects/project-ramadan-2026",
    proofLabel: "Inspect Campaign #18",
  },
  {
    id: "dignity-charter",
    question:
      "Why does We Do Charity avoid close-up photographs of grieving widows or children holding food sacks?",
    options: [
      "Lack of smartphones in field districts",
      "Our Beneficiary Dignity Charter prohibits exploitative imagery and relies on invoices and structural proof instead",
      "No field visits were conducted",
    ],
    correctIndex: 1,
    explanation:
      "Protecting a rural family's honor in their village is non-negotiable. Impact is proven via itemized shop vouchers, wide-angle structural frames, and dual-founder reconciliation.",
    proofUrl: "/about/governance",
    proofLabel: "Read Dignity Charter",
  },
];

/**
 * Interactive Gamified Humanitarian Audit & Zakat Literacy Challenge.
 * Pre-renders all questions and verified explanations in SSR HTML (accessible even without JS)
 * and provides instant interactive scoring and personalized campaign links on the client.
 */
export default function HumanitarianAuditChallenge({
  locale = "en",
  title = "Interactive Transparency & Zakat Stewardship Check",
}: {
  locale?: LocaleCode;
  title?: string;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const score = SCENARIOS.reduce((acc, sc) => {
    return acc + (answers[sc.id] === sc.correctIndex ? 1 : 0);
  }, 0);

  const handleSelect = (id: string, idx: number) => {
    setAnswers((prev) => ({ ...prev, [id]: idx }));
  };

  return (
    <section
      aria-label={title}
      className="surface-card rounded-3xl p-6 sm:p-10 space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
            <Award className="h-4 w-4" />
            <span>Interactive Field Audit Literacy • 4 Real Scenarios</span>
          </div>
          <h2 className="heading-4 text-[var(--ink-primary)]">{title}</h2>
          <p className="caption-1 text-[var(--ink-secondary)]">
            Test how zero-overhead grassroots mutual aid works in practice using real verified figures from our Bangladesh ledger.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start">
          <div className="px-4 py-2 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] font-mono caption-3 text-[var(--ink-primary)]">
            Score: {score}/{SCENARIOS.length}
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="p-2.5 rounded-xl bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              aria-label="Reset audit challenge"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {SCENARIOS.map((sc, qIdx) => {
          const picked = answers[sc.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === sc.correctIndex;

          return (
            <div
              key={sc.id}
              className="rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-5 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="font-mono caption-4 text-[var(--ink-tertiary)]">
                  SCENARIO 0{qIdx + 1}
                </span>
                <h3 className="title-3 text-[var(--ink-primary)]">{sc.question}</h3>

                <div className="space-y-2 pt-1">
                  {sc.options.map((opt, optIdx) => {
                    const selected = picked === optIdx;
                    const showRight = isAnswered && optIdx === sc.correctIndex;
                    const showWrong = selected && !isCorrect;

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelect(sc.id, optIdx)}
                        className={`w-full text-start px-3.5 py-2.5 rounded-xl caption-2 border transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                          showRight
                            ? "border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)] text-[var(--ink-primary)] font-medium"
                            : showWrong
                            ? "border-red-500/50 bg-red-500/10 text-[var(--ink-primary)]"
                            : "border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)]"
                        }`}
                      >
                        <span>{opt}</span>
                        {showRight && (
                          <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Native <details> ensures SSR crawlers and JS-disabled users can always inspect the verified ledger answer */}
              <details open={isAnswered} className="pt-3 border-t border-[var(--border-subtle)]">
                <summary className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer inline-flex items-center gap-1.5">
                  <HelpCircle className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                  <span>
                    {isAnswered
                      ? isCorrect
                        ? "Verified Correct — Audit Evidence"
                        : "Review Verified Ledger Answer"
                      : "Reveal Verified Ledger Answer"}
                  </span>
                </summary>
                <div className="mt-2.5 space-y-2 caption-2 text-[var(--ink-secondary)]">
                  <p>{sc.explanation}</p>
                  <Link
                    href={localizeHref(sc.proofUrl, locale)}
                    className="caption-3 text-[var(--accent-emerald)] hover:underline inline-flex items-center gap-1"
                  >
                    {sc.proofLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </details>
            </div>
          );
        })}
      </div>
    </section>
  );
}
