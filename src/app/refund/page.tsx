import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return & Refund Policy | We Do Charity",
  description: "Return and Refund Policy for donations made to We Do Charity Foundation.",
};

export default function RefundPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl prose dark:prose-invert">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8">
        Return & Refund Policy
      </h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>
      
      <h2>1. Donation Refunds</h2>
      <p>Due to the nature of charitable donations and our immediate deployment of funds to beneficiaries (Zero Overhead Policy), we generally do not offer refunds once a transaction is successfully completed via bKash, Nagad, or PipraPay.</p>
      
      <h2>2. Exceptional Circumstances</h2>
      <p>Refunds may only be considered in exceptional circumstances, such as:</p>
      <ul>
        <li>A fraudulent transaction initiated without your consent.</li>
        <li>A technical error resulting in a duplicate or incorrect charge amount.</li>
      </ul>
      
      <h2>3. Requesting a Refund</h2>
      <p>If you believe you meet the criteria for a refund, please contact us within 48 hours of the transaction at +880-1726-021267 with your transaction ID and proof of payment.</p>
      <p>The final decision rests with the We Do Charity Foundation management team.</p>
    </div>
  );
}
