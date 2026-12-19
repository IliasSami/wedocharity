import { Metadata } from "next";
import Link from "next/link";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import { CheckCircle2, EyeOff, FileCheck2, Scale, ShieldCheck } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Governance, 100% Policy & Beneficiary Dignity Charter",
  description:
    "Read the operating charter of We Do Charity Foundation: 0% administrative deductions, strict protective aliases for widows and children, and our sustainable non-clinical mandate.",
  path: "/about/governance",
  keywords: [
    "beneficiary dignity charter bangladesh",
    "100 percent donation covenant",
    "ethical charity governance non clinical",
  ],
});

export default function GovernancePage() {
  const schema = getGenericWebPageSchema({
    path: "/about/governance",
    title: "Governance & Beneficiary Dignity Charter | We Do Charity",
    description:
      "Financial controls, zero-overhead covenant, ethical photography rules, and scope boundaries of We Do Charity Foundation.",
    trail: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      { name: "Governance Charter", path: "/about/governance" },
    ],
  });

  const articles = [
    {
      icon: ShieldCheck,
      code: "CHARTER ARTICLE I",
      title: "The 100% Direct Allocation Covenant",
      points: [
        "Zero Taka from public donations is ever used for salaries, office rent, cloud hosting, domain renewals, mobile banking cash-out fees, or volunteer transport.",
        "All operational overhead is contributed privately by the four co-founders out of personal professional income.",
        "When wholesale procurement yields a discount below budget, 100% of the unspent balance is explicitly logged and rolled into Zakat-eligible household stipends.",
      ],
    },
    {
      icon: EyeOff,
      code: "CHARTER ARTICLE II",
      title: "Beneficiary Dignity & Anti-Exploitation Standard",
      points: [
        "Close-up facial photography of widowed women, minors, or distressed recipients holding relief goods is strictly prohibited.",
        "Vulnerable households are documented using protective community aliases (for example, Dukhuni Aunty, Tara Banu, or Project Mira) unless explicit public consent applies.",
        "Public proof relies on wholesale invoices, structural before-and-after photography, and multi-coordinator verification rather than performative handout staging.",
      ],
    },
    {
      icon: Scale,
      code: "CHARTER ARTICLE III",
      title: "Sustainable Scope Mandate (Effective January 2026)",
      points: [
        "Effective January 2026, We Do Charity transitioned permanently away from acute clinical, surgical, and hospital ICU fundraising.",
        "Hospital billing in informal settings presents complex verification risks that exceed small-team volunteer capacity; historical pre-2026 surgical aid (Project #2) remains archived transparently.",
        "All capital now targets durable, 100% inspectable outcomes: corrugated-tin shelter repairs, concrete ring-slab sanitary toilets, winter thermal gear, food rations, and verified academic fees.",
      ],
    },
    {
      icon: FileCheck2,
      code: "CHARTER ARTICLE IV",
      title: "Immutable Git-Backed Public Audit Trail",
      points: [
        "Every campaign JSON file, expenditure total, and global ledger update is committed atomically to our public GitHub repository (IliasSami/wedocharity).",
        "Manual mobile-banking slips undergo statement matching before approval receipts are dispatched.",
        "Machine-readable audit endpoints (/api/knowledge-graph, /llms.txt, and /annual-report) allow independent verification at any time.",
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-5xl space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Operating Rules &amp; Ethics
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              Governance &amp; Beneficiary Dignity Charter
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              Trust in grassroots philanthropy is earned through verifiable constraints, not emotional slogans. These four binding rules govern every Taka received and disbursed by We Do Charity Foundation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((art) => {
              const Icon = art.icon;
              return (
                <section key={art.code} className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono caption-4 text-[var(--accent-emerald)]">
                      {art.code}
                    </span>
                    <Icon className="h-5 w-5 text-[var(--accent-emerald)]" />
                  </div>
                  <h2 className="heading-5 text-[var(--ink-primary)]">{art.title}</h2>
                  <ul className="space-y-3">
                    {art.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 body-6 text-[var(--ink-secondary)]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-1" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          <div className="surface-card rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="title-1 text-[var(--ink-primary)]">Verify the charter in numbers</h2>
              <p className="caption-2 text-[var(--ink-secondary)] mt-1">
                Review all 19 completed campaign budgets and Zakat reserves in the Annual Audit Report.
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/annual-report"
                className="button-sm px-5 py-2.5 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)]"
              >
                Annual Report
              </Link>
              <Link
                href="/dashboard"
                className="button-sm px-5 py-2.5 rounded-full border border-[var(--border-strong)] text-[var(--ink-primary)]"
              >
                Live Ledger
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
