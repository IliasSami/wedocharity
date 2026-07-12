import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return & Refund Policy | We Do Charity",
  description: "Return and Refund Policy for donations made to We Do Charity.",
};

export default function LegalPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      {/* Page Title Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase mb-4">
            Return & Refund Policy
          </h1>
          <p className="text-sm text-gray-500 font-medium">
            Last updated: ${new Date().toLocaleDateString()} | We Do Charity Legal Agreements
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 font-sans leading-relaxed prose-h2:text-2xl prose-h2:font-extrabold prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-b prose-h2:border-gray-200 dark:prose-h2:border-gray-800 prose-h2:pb-2 prose-strong:text-black dark:prose-strong:text-white">
            <h2>1. Donation Refunds</h2>
  <p>Due to the nature of charitable donations and our immediate deployment of funds to beneficiaries (Zero Overhead Policy), we generally do not offer refunds once a transaction is successfully completed via bKash, Nagad, or PipraPay.</p>
  
  <h2>2. Exceptional Circumstances</h2>
  <p>Refunds may only be considered in exceptional circumstances, such as:</p>
  <ul>
    <li>A fraudulent transaction initiated without your consent.</li>
    <li>A technical error resulting in a duplicate or incorrect charge amount.</li>
  </ul>
  
  <h2>3. Requesting a Refund</h2>
  <p>If you believe you meet the criteria for a refund, please contact us within 48 hours of the transaction at +880 1726-021267 with your transaction ID and proof of payment.</p>
  <p>The final decision rests with the We Do Charity management team.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
