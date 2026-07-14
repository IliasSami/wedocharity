import { Metadata } from "next";
import { FileText, FileCheck, DollarSign, ShieldAlert, Heart } from "lucide-react";
import { getTermsSchema } from "@/lib/schemaGenerator";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Review the Terms of Service for We Do Charity's mutual aid platform. Understand our 100% donation policy, zero-overhead structure, and platform rules.",
  alternates: {
    canonical: "https://wedocharity.com/terms"
  },
  openGraph: {
    title: "Terms of Service",
    description: "Review the Terms of Service for We Do Charity's mutual aid platform. Understand our 100% donation policy, zero-overhead structure, and platform rules.",
    url: "https://wedocharity.com/terms",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service",
    description: "Review the Terms of Service for We Do Charity's mutual aid platform. Understand our 100% donation policy, zero-overhead structure, and platform rules.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

export default function TermsPage() {
  const termsSchema = getTermsSchema();
  const formattedDate = "July 2026";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsSchema) }}
      />
      <div className="flex flex-col min-h-screen bg-white dark:bg-black font-sans">
        {/* Page Title Hero */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-semibold uppercase tracking-wider mb-6">
              <FileText className="h-3 w-3 text-black dark:text-white" /> Platform Policy
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
              Terms of Service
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
                    <FileCheck className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">1. Acceptance of Terms</h2>
                </div>
                <p className="text-sm">
                  By accessing, browsing, or utilizing the We Do Charity digital platform (including the transparency ledger dashboard, donation routes, and project content networks), you agree to comply with and be bound by these Terms of Service and all applicable digital policies in Bangladesh.
                </p>
              </div>

              <div className="p-8 bg-gray-50/50 dark:bg-gray-900/10 border border-gray-200 dark:border-gray-800/40 rounded-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-black text-white dark:bg-white dark:text-black rounded-xl">
                    <DollarSign className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">2. Voluntary Donations & 100% Policy</h2>
                </div>
                <p className="text-sm">
                  We Do Charity is a transparent mutual aid collective. All financial contributions made through our dashboard are voluntary and non-refundable. 
                </p>
                <div className="p-4 bg-green-50/50 dark:bg-green-950/10 border border-green-200 dark:border-green-800/20 rounded-2xl flex gap-3 items-start text-xs text-green-800 dark:text-green-300">
                  <Heart className="h-4 w-4 mt-0.5 shrink-0 text-green-600 dark:text-green-400" />
                  <p>
                    <strong>100% Donation Policy:</strong> Zero overhead is deducted. All campaign expenditures (including raw supplies, construction materials, winter blankets, and tuition) are direct cost transfers. Founders cover transactional charges (e.g. Bkash/Nagad cashout fees and server hosting) from their personal pockets.
                  </p>
                </div>
              </div>

              <div className="p-8 bg-gray-50/50 dark:bg-gray-900/10 border border-gray-200 dark:border-gray-800/40 rounded-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-black text-white dark:bg-white dark:text-black rounded-xl">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">3. User Conduct & Security Limits</h2>
                </div>
                <p className="text-sm">
                  Users are strictly prohibited from attempting to bypass transaction validation checks, injecting unauthorized code, or deploying scraper agents to generate fake contribution receipts. Verification structures are backed by cryptographic checks (HMAC-SHA256), and bad actors attempting to compromise the admin desks will be blocked.
                </p>
              </div>

              <div className="p-8 bg-gray-50/50 dark:bg-gray-900/10 border border-gray-200 dark:border-gray-800/40 rounded-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-black text-white dark:bg-white dark:text-black rounded-xl">
                    <FileText className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">4. Modifications to Terms</h2>
                </div>
                <p className="text-sm">
                  We Do Charity reserves the right to modify these terms, platform features, or operational focus areas (such as our January 2026 policy pivot to exclude medical fundraising cases) at any time. Continual use of the site signifies your agreement to the updated framework.
                </p>
              </div>

            </div>
          </div>
        </section>
      </div>
    </>
  );
}
