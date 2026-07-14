import { Metadata } from "next";
import { AlertCircle, HelpCircle, RefreshCw, Mail } from "lucide-react";
import { getRefundSchema } from "@/lib/schemaGenerator";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description: "Read We Do Charity's Return and Refund Policy. Learn about our donation non-refundability due to immediate field deployment and how to claim verified exceptions.",
  alternates: {
    canonical: "https://wedocharity.com/refund"
  },
  openGraph: {
    title: "Return & Refund Policy",
    description: "Read We Do Charity's Return and Refund Policy. Learn about our donation non-refundability due to immediate field deployment and how to claim verified exceptions.",
    url: "https://wedocharity.com/refund",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Return & Refund Policy",
    description: "Read We Do Charity's Return and Refund Policy. Learn about our donation non-refundability due to immediate field deployment and how to claim verified exceptions.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

export default function RefundPage() {
  const refundSchema = getRefundSchema();
  const formattedDate = "July 2026";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(refundSchema) }}
      />
      <div className="flex flex-col min-h-screen bg-white dark:bg-black font-sans">
        {/* Page Title Hero */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-semibold uppercase tracking-wider mb-6">
              <RefreshCw className="h-3 w-3 text-black dark:text-white" /> Financial Integrity
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
              Refund Policy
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
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">1. Donation Non-Refundability</h2>
                </div>
                <p className="text-sm">
                  We Do Charity operates as a zero-overhead mutual aid network. Due to the immediate deployment of contributions to active field campaigns in Bangladesh (including buying food supplies, tin sheets, and blankets), completed donations are generally **non-refundable**.
                </p>
              </div>

              <div className="p-8 bg-gray-50/50 dark:bg-gray-900/10 border border-gray-200 dark:border-gray-800/40 rounded-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-black text-white dark:bg-white dark:text-black rounded-xl">
                    <HelpCircle className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">2. Exceptional Circumstances</h2>
                </div>
                <p className="text-sm">
                  We verify transaction logs on a daily basis. Refunds will only be evaluated and processed in the following exceptional situations:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li><strong>Duplicate Charges:</strong> Technical gateway anomalies resulting in multiple processing logs for a single intended donation.</li>
                  <li><strong>Verified Fraud:</strong> Compromised accounts or payment keys used without consent, subject to verification against merchant account details.</li>
                </ul>
              </div>

              <div className="p-8 bg-gray-50/50 dark:bg-gray-900/10 border border-gray-200 dark:border-gray-800/40 rounded-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-black text-white dark:bg-white dark:text-black rounded-xl">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-black dark:text-white">3. Lodging a Refund Claim</h2>
                </div>
                <p className="text-sm">
                  If your transaction qualifies as a duplicate or fraudulent charge, you must submit a claim to our operations director within **48 hours** of the transaction.
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Please email the team at <a href="mailto:ilias@wedocharity.com" className="font-bold underline text-black dark:text-white">ilias@wedocharity.com</a> or message our helpline at <strong>+880 1726-021267</strong>. Be sure to provide the transaction reference ID, proof of duplicate mobile banking charge, and date/time. The final resolution remains under the discretion of the founder board.
                </p>
              </div>

            </div>
          </div>
        </section>
      </div>
    </>
  );
}
