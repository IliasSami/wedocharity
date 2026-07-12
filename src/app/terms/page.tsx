import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | We Do Charity",
  description: "Terms of Service for using the We Do Charity Foundation platform.",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl prose dark:prose-invert">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8">
        Terms of Service
      </h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>
      
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing and using the We Do Charity website, you accept and agree to be bound by the terms and provision of this agreement.</p>
      
      <h2>2. Donations</h2>
      <p>All donations made through our platform are voluntary. We operate on a 100% donation policy, meaning zero overhead is deducted from your contribution. Funds are distributed directly to the designated beneficiaries.</p>
      
      <h2>3. User Conduct</h2>
      <p>Users must not misuse the platform by knowingly introducing viruses, trojans, or attempting unauthorized access to the PipraPay payment gateway or transparency dashboard.</p>
      
      <h2>4. Modifications</h2>
      <p>We Do Charity reserves the right to revise these terms at any time without notice. By using this website, you are agreeing to be bound by the then-current version of these Terms of Service.</p>
    </div>
  );
}
