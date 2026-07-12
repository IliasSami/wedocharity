import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | We Do Charity",
  description: "Privacy Policy for We Do Charity Foundation in accordance with Bangladesh digital laws.",
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl prose dark:prose-invert">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8">
        Privacy Policy
      </h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>
      <h2>1. Information We Collect</h2>
      <p>We collect personal information such as your name, contact details (phone number/email), and donation history when you interact with our platform or make a donation via bKash, Nagad, or PipraPay.</p>
      
      <h2>2. How We Use Your Information</h2>
      <p>Your information is used solely to process donations, provide updates on the projects you supported, and maintain transparency in our operations in accordance with the Digital Security Act of Bangladesh.</p>
      
      <h2>3. Data Protection</h2>
      <p>We implement robust security measures, including zero-knowledge SMS hashing through PipraPay, to ensure your payment details and personal data remain secure and confidential.</p>
      
      <h2>4. Contact Us</h2>
      <p>If you have any questions about this Privacy Policy, please contact us at +880-1726-021267.</p>
    </div>
  );
}
