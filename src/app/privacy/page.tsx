import { Metadata } from "next";
import { Shield, Eye, Lock, Mail } from "lucide-react";
import { getPrivacySchema } from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Read the Privacy Policy for We Do Charity Foundation. Learn how we process donations, verify transactions, protect beneficiary dignity, and safeguard donor data.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const privacySchema = getPrivacySchema();

  const sections = [
    {
      icon: Eye,
      title: "1. Information We Collect",
      body: "We collect only the minimum personal and transactional details required to verify donations and coordinate aid applications:",
      bullets: [
        "Donor & Applicant Contact Details: Name, email address, and phone number when voluntarily provided.",
        "Transaction Verification Records: Mobile banking or bank transfer reference IDs, payment channel (bKash, Nagad, Upay, PipraPay, or Bank Transfer), and amount in BDT.",
        "Beneficiary Dignity Protection: Vulnerable households are documented under protective aliases without publishing national ID numbers or exploitative close-up portraits.",
      ],
    },
    {
      icon: Shield,
      title: "2. How Information Is Used",
      body: "Collected records are used strictly for charitable accounting and donor verification:",
      bullets: [
        "Cross-checking submitted transaction IDs against wallet statements before publishing anonymized or donor-consented entries on our Live Transparency Ledger.",
        "Sending automated verification receipts and responding to community micro-grant nominations.",
        "Preventing duplicate transaction fraud and unauthorized administrative access.",
      ],
    },
    {
      icon: Lock,
      title: "3. Security Architecture",
      body: "Administrative routes are protected via WebAuthn Passkeys, one-time verification codes, and HttpOnly HMAC-SHA256 signed session cookies. Payment webhook callbacks enforce constant-time cryptographic signature validation.",
      bullets: [],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacySchema) }}
      />
      <div className="pt-28 sm:pt-36 pb-24 px-6">
        <div className="mx-auto max-w-3xl space-y-12">
          <div className="space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Legal &amp; Data Protection
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">Privacy Policy</h1>
            <p className="caption-1 text-[var(--ink-secondary)] font-mono">
              Effective: March 2026 • We Do Charity Foundation
            </p>
          </div>

          <div className="space-y-6">
            {sections.map((sec) => {
              const Icon = sec.icon;
              return (
                <section key={sec.title} className="surface-card rounded-3xl p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] flex items-center justify-center">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h2 className="title-2 text-[var(--ink-primary)]">{sec.title}</h2>
                  </div>
                  <p className="body-6 text-[var(--ink-secondary)]">{sec.body}</p>
                  {sec.bullets.length > 0 && (
                    <ul className="list-disc pl-5 space-y-2 body-6 text-[var(--ink-secondary)]">
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}

            <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] flex items-center justify-center">
                  <Mail className="h-4 w-4" />
                </div>
                <h2 className="title-2 text-[var(--ink-primary)]">4. Privacy &amp; Erasure Inquiries</h2>
              </div>
              <p className="body-6 text-[var(--ink-secondary)]">
                For donor anonymity updates, receipt inquiries, or data removal requests, contact the founding board directly at{" "}
                <a
                  href="mailto:ilias@wedocharity.com"
                  className="text-[var(--accent-emerald)] underline underline-offset-4"
                >
                  ilias@wedocharity.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
