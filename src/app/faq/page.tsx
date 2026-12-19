import { Metadata } from "next";
import Link from "next/link";
import { getGenericWebPageSchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions (Donations, Zakat, Audit & Aid)",
  description:
    "Clear answers on We Do Charity Foundation's 100% direct donation policy, bKash/Nagad verification, Zakat eligibility, beneficiary privacy, and household referrals.",
  path: "/faq",
  keywords: [
    "we do charity faq",
    "100 percent donation policy questions",
    "zakat and bkash verification faq",
  ],
});

const FAQ_GROUPS = [
  {
    category: "Donations & 100% Policy",
    items: [
      {
        q: "Does We Do Charity deduct any percentage for administration or payment fees?",
        a: "No. Zero Taka is deducted from public donations. Server hosting, domain costs, bKash/Nagad cash-out charges, and volunteer transport are paid personally by our four co-founders.",
      },
      {
        q: "Which payment methods are supported?",
        a: "Donors can contribute via bKash, Nagad, Upay, or direct Bangladeshi bank transfer through our Donate portal, and submit the transaction reference for statement verification.",
      },
      {
        q: "How long does manual transaction verification take?",
        a: "Co-founders reconcile submitted transaction IDs against live wallet and bank statements within 2 to 12 hours and dispatch an email receipt upon approval.",
      },
    ],
  },
  {
    category: "Zakat & Financial Audit",
    items: [
      {
        q: "Are Zakat contributions segregated from general Sadaqah?",
        a: "Yes. Zakat pools are tracked explicitly and distributed 100% via direct ownership transfer (Tamlik) of food rations, clothing, shelter materials, or stipends to Zakat-eligible impoverished households.",
      },
      {
        q: "What happens if wholesale buying leaves an unspent surplus in a campaign?",
        a: "Surpluses are never absorbed into overhead. They are explicitly recorded on the campaign audit page and reallocated to ongoing household sustenance cases, as documented in Campaigns #10 and #18.",
      },
      {
        q: "Where can I inspect raw campaign numbers?",
        a: "Every campaign JSON record is public in our GitHub repository, summarized on the Live Transparency Dashboard (/dashboard), and consolidated in the Annual Audit Report (/annual-report).",
      },
    ],
  },
  {
    category: "Beneficiary Privacy & Referrals",
    items: [
      {
        q: "Why do some beneficiaries have alias names and blurred or wide-angle photos?",
        a: "Our Beneficiary Dignity Charter prohibits poverty pornography. Protecting a widowed mother or student's honor in their village comes before social media engagement.",
      },
      {
        q: "Why did We Do Charity stop funding medical and ICU cases in January 2026?",
        a: "Clinical hospital billing is difficult for a small volunteer collective to audit line by line. Focusing strictly on rural housing, sanitary latrines, winter gear, food rations, and university admissions ensures 100% inspectable physical outcomes.",
      },
      {
        q: "How can I refer a family or rural madrasa in need?",
        a: "Submit details via our Community Aid Referral Form (/apply) with the village, union, district, and estimated material cost so a regional coordinator can verify on site.",
      },
    ],
  },
];

export default function FAQPage() {
  const schema = getGenericWebPageSchema({
    path: "/faq",
    title: "Frequently Asked Questions | We Do Charity",
    description:
      "Answers covering zero-overhead donations, Zakat governance, financial verification, and community aid referrals.",
    trail: [
      { name: "Home", path: "/" },
      { name: "FAQ", path: "/faq" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-4xl space-y-16">
          <div className="space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Donor &amp; Community Help Desk
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              Frequently Asked Questions
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              Direct answers on how funds move from mobile wallets to verified households across Bangladesh.
            </p>
          </div>

          {FAQ_GROUPS.map((group) => (
            <section key={group.category} className="space-y-5">
              <h2 className="heading-4 text-[var(--ink-primary)]">{group.category}</h2>
              <div className="space-y-4">
                {group.items.map((item) => (
                  <article key={item.q} className="surface-card rounded-3xl p-6 space-y-2">
                    <h3 className="title-2 text-[var(--ink-primary)]">{item.q}</h3>
                    <p className="body-6 text-[var(--ink-secondary)]">{item.a}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <div className="surface-card rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="title-1 text-[var(--ink-primary)]">Still have a specific question?</h2>
              <p className="caption-2 text-[var(--ink-secondary)] mt-1">
                Write directly to our co-founders at ilias@wedocharity.com.
              </p>
            </div>
            <Link
              href="/contact"
              className="button-md px-6 py-3 rounded-full bg-[var(--accent-emerald)] text-white inline-flex items-center gap-2"
            >
              <span>Contact Desk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
