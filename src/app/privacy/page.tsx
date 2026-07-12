import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | We Do Charity",
  description: "Privacy Policy for We Do Charity platform in accordance with Bangladesh digital laws.",
};

export default function LegalPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      {/* Page Title Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase mb-4">
            Privacy Policy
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
            <h2>1. Information We Collect</h2>
  <p>We collect personal information such as your name, contact details (phone number and email address), and donation history when you interact with our platform or make a donation via bKash, Nagad, or PipraPay.</p>
  
  <h2>2. How We Use Your Information</h2>
  <p>Your information is used solely to process donations, provide updates on the projects you supported, and maintain transparency in our operations in accordance with the Digital Security Act of Bangladesh.</p>
  
  <h2>3. Data Protection</h2>
  <p>We implement robust security measures, including zero-knowledge SMS hashing through PipraPay, to ensure your payment details and personal data remain secure and confidential.</p>
  
  <h2>4. Contact Us</h2>
  <p>If you have any questions about this Privacy Policy, please contact us at +880 1726-021267 or email us at contact@wedocharity.com.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
