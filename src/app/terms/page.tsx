import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | We Do Charity",
  description: "Terms of Service for using the We Do Charity mutual aid platform.",
};

export default function LegalPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      {/* Page Title Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase mb-4">
            Terms of Service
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
            <h2>1. Acceptance of Terms</h2>
  <p>By accessing and using the We Do Charity website, you accept and agree to be bound by the terms and provision of this agreement.</p>
  
  <h2>2. Donations</h2>
  <p>All donations made through our platform are voluntary. We operate on a strict <strong>100% donation policy</strong>, meaning zero overhead is deducted from your contribution. Funds are distributed directly to the designated beneficiaries.</p>
  
  <h2>3. User Conduct</h2>
  <p>Users must not misuse the platform by knowingly introducing viruses, trojans, or attempting unauthorized access to the PipraPay payment gateway or transparency dashboard.</p>
  
  <h2>4. Modifications</h2>
  <p>We Do Charity reserves the right to revise these terms at any time without notice. By using this website, you are agreeing to be bound by the then-current version of these Terms of Service.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
