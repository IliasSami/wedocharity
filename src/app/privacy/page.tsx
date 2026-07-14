import { Metadata } from "next";
import { Shield, Eye, Lock, Mail } from "lucide-react";
import { getPrivacySchema } from "@/lib/schemaGenerator";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the Privacy Policy for We Do Charity. Learn how we securely process donations, verify transactions, and protect donor data in accordance with Bangladesh digital laws.",
  alternates: {
    canonical: "https://wedocharity.com/privacy"
  },
  openGraph: {
    title: "Privacy Policy",
    description: "Read the Privacy Policy for We Do Charity. Learn how we securely process donations, verify transactions, and protect donor data in accordance with Bangladesh digital laws.",
    url: "https://wedocharity.com/privacy",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy",
    description: "Read the Privacy Policy for We Do Charity. Learn how we securely process donations, verify transactions, and protect donor data in accordance with Bangladesh digital laws.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

export default function PrivacyPage() {
  const privacySchema = getPrivacySchema();
  const formattedDate = "July 2026";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacySchema) }}
      />
      <div className="flex flex-col min-h-screen bg-white dark:bg-black font-sans">
        {/* Page Title Hero */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-semibold uppercase tracking-wider mb-6">
              <Shield className="h-3 w-3 text-black dark:text-white" /> Legal Agreements
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm text-gray-500 font-medium">
              Last updated: {formattedDate} | We Do Charity Foundation Mutual Aid
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20 px-4 bg-white dark:bg-black">
          <div className="container mx-auto max-w-4xl">
            <div className="space-y-12 text-gray-700 dark:text-gray-300 leading-relaxed font-sans">
              
              <div className="p-8 bg-gray-50/50 dark:bg-gray-900/10 border border-gray-200 dark:border-gray-800/40 rounded-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-black text-white dark:bg-white dark:text-black rounded-xl">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">1. Information We Collect</h2>
                </div>
                <p className="text-sm">
                  We collect personal details necessary to process and verify donations transparently. This includes:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li><strong>Personal Identifiers:</strong> Your legal name, email address, and mobile phone number.</li>
                  <li><strong>Financial Data:</strong> Transaction references, transaction IDs, payment methods (bKash, Nagad, Upay, or Bank Transfer), and contribution amounts.</li>
                  <li><strong>Digital Metadata:</strong> Anonymized usage analytics, device information, and browser details to protect our payment processing routes.</li>
                </ul>
              </div>

              <div className="p-8 bg-gray-50/50 dark:bg-gray-900/10 border border-gray-200 dark:border-gray-800/40 rounded-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-black text-white dark:bg-white dark:text-black rounded-xl">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">2. How We Use Your Information</h2>
                </div>
                <p className="text-sm">
                  We operate with a commitment to absolute transparency. All collected information is utilized to:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>Generate and display our publicly verified <strong>Audit Trail Ledger</strong>.</li>
                  <li>Verify transaction slips submitted via the Admin panel against bank statements to trigger automated donor email notifications.</li>
                  <li>Process volunteer coordination structures and match campaigns in specific geographies.</li>
                  <li>Comply fully with digital security parameters and mobile payment protocols in Bangladesh.</li>
                </ul>
              </div>

              <div className="p-8 bg-gray-50/50 dark:bg-gray-900/10 border border-gray-200 dark:border-gray-800/40 rounded-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-black text-white dark:bg-white dark:text-black rounded-xl">
                    <Lock className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">3. Data Protection & Security</h2>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  To safeguard your information, we enforce strict technological boundaries:
                </p>
                <p className="text-sm">
                  We use secure, stateless token authentication (HMAC-SHA256) for administrator desks, preventing localized data breaches. All mobile banking and gateway integrations utilize secure merchant processing parameters via PipraPay, including zero-knowledge SMS hashes for mobile authorization keys.
                </p>
              </div>

              <div className="p-8 bg-gray-50/50 dark:bg-gray-900/10 border border-gray-200 dark:border-gray-800/40 rounded-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-black text-white dark:bg-white dark:text-black rounded-xl">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">4. Contact & Legal Inquiry</h2>
                </div>
                <p className="text-sm">
                  If you have queries regarding this policy, audit verification logs, or data erasure, please contact the Co-Founder desk directly at:
                </p>
                <div className="pt-2">
                  <a 
                    href="mailto:ilias@wedocharity.com" 
                    className="inline-flex items-center gap-2 text-sm font-bold text-black dark:text-white border-b-2 border-black dark:border-white hover:opacity-75 transition-opacity"
                  >
                    ilias@wedocharity.com
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
    </>
  );
}
