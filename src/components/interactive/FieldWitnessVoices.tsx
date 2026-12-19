import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageSquareQuote } from "lucide-react";
import { OFFICIAL_ENTITY_PROFILES } from "@/lib/entityNetwork";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

interface WitnessNote {
  role: string;
  context: string;
  quote: string;
  verificationTag: string;
  campaignHref: string;
  campaignLabel: string;
}

const WITNESS_NOTES: WitnessNote[] = [
  {
    role: "Unukha Pagla Pir High School SSC 2020 Classmate Circle",
    context: "Sirajganj Peer Verification • Campaigns #4 & #19",
    quote:
      "When our classmate Omar Faruk earned admission to Begum Rokeya University, the registration deadline left less than 72 hours. Pooling ৳11,000 directly with zero platform fee kept his seat secure, and every classmate could verify the university receipt immediately.",
    verificationTag: "Verified Batch Contributors",
    campaignHref: "/projects/omar-faruk-university-enrollment",
    campaignLabel: "Campaign #4 Audit",
  },
  {
    role: "Bangladesh SEO & Digital Practitioner Peer Circle",
    context: "Kushtia Community Madrasa • Campaign #6",
    quote:
      "Instead of routing funds through multi-layer intermediaries, local coordinators purchased food staples directly for Al-Madrasatul Arabiyatu in Kushtia (৳29,600) and published the line-item breakdown publicly on the Git-backed ledger.",
    verificationTag: "Verified Peer Audit",
    campaignHref: "/projects/madrasa-second-support-kushtia",
    campaignLabel: "Campaign #6 Audit",
  },
  {
    role: "Moulvibazar Shelter & Sanitation Field Inspection",
    context: "Pond-Bank Stabilization & Enclosed Latrine • Campaign #11",
    quote:
      "When local well-drilling contractors quoted beyond safe technical limits for the pond-edge plot, We Do Charity documented the deferred tube-well honestly instead of inflating the invoice, delivering cement stabilization posts, sandbag retention, and a complete sanitary toilet for ৳27,140.",
    verificationTag: "On-Site Structural Log",
    campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
    campaignLabel: "Campaign #11 Audit",
  },
  {
    role: "Sirajganj Wholesale Bazar & Day-1 Ramadan Crew",
    context: "Calibrated Zakat Rations • Campaigns #10 & #18",
    quote:
      "Buying rice, lentils, oil, dates, chickpeas, and ORS saline at wholesale rates before Ramadan price spikes allowed unpaid student volunteers to deliver complete 20-item rations on Day 1 while locking unspent Zakat surpluses into bereaved-family stipends.",
    verificationTag: "Wholesale Voucher Verified",
    campaignHref: "/projects/project-ramadan-2026",
    campaignLabel: "Campaign #18 Audit",
  },
];

/**
 * 100% Server-Rendered Field Witness & Community Consensus Module.
 * Provides authentic, verifiable community perspectives, peer-audit evidence, and external
 * third-party entity profile anchors without fabricated reviews or ratings.
 */
export default function FieldWitnessVoices({
  locale = "en",
  heading = "Field Witness Notes & Community Audit Consensus",
}: {
  locale?: LocaleCode;
  heading?: string;
}) {
  return (
    <section aria-label={heading} className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
            <MessageSquareQuote className="h-4 w-4" />
            <span>First-Hand Peer &amp; Field Verification</span>
          </div>
          <h2 className="heading-3 text-[var(--ink-primary)]">{heading}</h2>
          <p className="body-6 text-[var(--ink-secondary)]">
            Documented field observations from classmate circles, digital peer contributors, and regional coordinators, paired with our public social and open-source audit channels.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={OFFICIAL_ENTITY_PROFILES.facebookPage}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full surface-card caption-3 text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-1"
          >
            Facebook Community <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          </a>
          <a
            href={OFFICIAL_ENTITY_PROFILES.youtubeHandle}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full surface-card caption-3 text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-1"
          >
            YouTube Dispatches <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          </a>
          <a
            href={OFFICIAL_ENTITY_PROFILES.githubLedgerRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full surface-card caption-3 font-mono text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-1"
          >
            GitHub Open Ledger <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {WITNESS_NOTES.map((note) => (
          <article
            key={note.campaignHref}
            className="surface-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
                  {note.context}
                </span>
                <span className="inline-flex items-center gap-1 caption-4 text-[var(--accent-emerald)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {note.verificationTag}
                </span>
              </div>
              <p className="body-3 text-[var(--ink-primary)] leading-relaxed">
                &ldquo;{note.quote}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <span className="caption-3 text-[var(--ink-secondary)]">{note.role}</span>
              <Link
                href={localizeHref(note.campaignHref, locale)}
                className="caption-3 text-[var(--accent-emerald)] hover:underline inline-flex items-center gap-1 shrink-0"
              >
                {note.campaignLabel} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
