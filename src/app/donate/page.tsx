"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { 
  Heart, ShieldCheck, ChevronDown, 
  Award, ArrowRight, ArrowLeft, CheckCircle2, 
  Building, Clipboard, User, Mail, Phone, Hash, RefreshCw
} from "lucide-react";
import { projects } from "@/data/siteData";
import { getDonateSchema } from "@/lib/schemaGenerator";

interface ManualDonationResult {
  id: string;
  name: string;
  email: string;
  phone: string;
  amount: number;
  projectId: string;
  projectName: string;
  paymentMethod: "bkash" | "nagad" | "upay" | "bank";
  transactionId: string;
}

function DonateFormContent() {
  const searchParams = useSearchParams();

  // Form states
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [amount, setAmount] = useState<number | "">("");
  const [projectId, setProjectId] = useState(() => searchParams.get("projectId") || "general");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"bkash" | "nagad" | "upay" | "bank">("bkash");
  const [transactionId, setTransactionId] = useState("");

  const [loading, setLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [successData, setSuccessData] = useState<ManualDonationResult | null>(null);

  const presets = [500, 1000, 5000, 10000];

  const getAmountImpact = (val: number | "") => {
    if (!val) return "Select or enter an amount to see the direct field impact.";
    if (val < 1000) {
      return `৳${val.toLocaleString()} BDT secures emergency food rations (rice, lentils, oil) for a vulnerable family for 1 week.`;
    }
    if (val < 5000) {
      return `৳${val.toLocaleString()} BDT funds winter blankets and warm jackets for multiple families or covers a year of study books.`;
    }
    if (val < 10000) {
      return `৳${val.toLocaleString()} BDT secures major structural materials (iron sheets, cement posts) to rehabilitate a broken house.`;
    }
    return `৳${val.toLocaleString()} BDT covers critical grassroots sanitization work, like building a concrete sanitary toilet unit.`;
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    alert(`${label} copied to clipboard!`);
  };

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount <= 0) {
      alert("Please select or enter a valid amount.");
      return;
    }
    setStep(2);
  };

  const handleNextStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert("Please fill out your contact details.");
      return;
    }
    if (!phone.match(/^01[3-9]\d{8}$/)) {
      alert("Please enter a valid 11-digit Bangladeshi mobile number.");
      return;
    }
    setStep(3);
  };

  const handleSubmitDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!transactionId.trim()) {
      alert("Please enter the transaction reference / ID.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/donations/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          amount,
          projectId,
          paymentMethod,
          transactionId
        }),
      });
      
      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessData(data.donation);
        setStep(4);
      } else {
        alert(data.error || "Submission failed. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Failed connecting to submission portal.");
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      q: "Why is donation verification manual?",
      a: "To ensure absolute accuracy and bypass expensive merchant integration fees, our co-founders manually match each submitted Transaction ID against our live wallet/bank statements before approving and publishing to the public ledger."
    },
    {
      q: "What is your 100% donation overhead-free policy?",
      a: "We Do Charity does not deduct server bills, bank withdrawal fees, administrative salaries, or travel costs from donations. 100% of every Taka you send goes directly to purchasing supplies and construction labor on the ground."
    },
    {
      q: "When will my contribution appear on the public ledger?",
      a: "Once you submit your transaction slip, our team verifies it within 2–12 hours. Upon approval, you will receive a Resend receipt email, and your contribution will instantly light up on our live ledger dashboard."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black font-sans">
      {/* Hero title */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-16 px-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-6xl text-center">
          <Heart className="h-14 w-14 mx-auto mb-4 text-black dark:text-white" />
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
            Support Community Impact
          </h1>
          <p className="text-md md:text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
            Choose a campaign, complete the transfer manually in your app, and enter your reference ID. Zero administrative cuts.
          </p>
        </div>
      </section>

      {/* Grid wrapper */}
      <section className="py-16 px-4 bg-white dark:bg-black">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Step Wizard Card */}
            <div className="lg:w-7/12 w-full">
              <div className="bg-gray-50 dark:bg-zinc-900/40 border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 md:p-10 shadow-sm relative">
                
                {/* Step indicator header */}
                {step < 4 && (
                  <div className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-zinc-800 pb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Step {step} of 3</span>
                    <div className="flex space-x-1">
                      {[1, 2, 3].map((s) => (
                        <span 
                          key={s} 
                          className={`h-1.5 w-6 rounded-full transition-colors ${
                            s <= step ? "bg-black dark:bg-white" : "bg-gray-200 dark:bg-zinc-800"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 1: AMOUNT & CAMPAIGN */}
                {step === 1 && (
                  <form onSubmit={handleNextStep1} className="space-y-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                        Select Campaign Target
                      </label>
                      <select
                        value={projectId}
                        onChange={(e) => setProjectId(e.target.value)}
                        className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all text-sm font-semibold"
                      >
                        <option value="general">General Support Fund (Distributed by Need)</option>
                        {projects.map((p) => (
                          <option key={p.id} value={p.id}>
                            P{p.project_number}: {p.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
                        Select Amount (BDT)
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                        {presets.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setAmount(preset)}
                            className={`py-3.5 rounded-2xl border font-mono font-bold text-sm transition-all ${
                              amount === preset
                                ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white shadow-md scale-[1.02]"
                                : "border-gray-200 dark:border-zinc-800 hover:border-black dark:hover:border-white bg-white dark:bg-black"
                            }`}
                          >
                            ৳{preset.toLocaleString()}
                          </button>
                        ))}
                      </div>

                      <div className="relative">
                        <span className="absolute left-4 top-3.5 text-gray-400 font-bold text-lg">৳</span>
                        <input
                          type="number"
                          min="10"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))}
                          placeholder="Or enter custom amount in BDT"
                          className="w-full pl-8 pr-4 py-3.5 text-base rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all font-mono"
                          required
                        />
                      </div>
                    </div>

                    <div className="p-6 bg-white dark:bg-black border border-gray-200 dark:border-zinc-800 rounded-2xl flex gap-4 items-start">
                      <Award className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="font-bold text-sm mb-1">Direct Field Impact</h5>
                        <p className="text-xs text-gray-500 leading-relaxed">
                          {getAmountImpact(amount)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-2xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    >
                      Next: Contact details <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}

                {/* STEP 2: CONTACT DETAILS */}
                {step === 2 && (
                  <form onSubmit={handleNextStep2} className="space-y-6">
                    <h3 className="text-lg font-bold">Billing & Contact Information</h3>
                    <p className="text-xs text-gray-400">Please provide your details so we can send your verified email receipt.</p>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Donor Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Anisur Rahman"
                            className="w-full pl-12 pr-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="anis@example.com"
                            className="w-full pl-12 pr-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Mobile Number (For verification)</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="e.g. 01726021267"
                            maxLength={11}
                            className="w-full pl-12 pr-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-gray-200 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:bg-gray-100 dark:hover:bg-zinc-850 transition-colors flex items-center justify-center gap-2"
                      >
                        <ArrowLeft className="h-4 w-4" /> Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-black text-white dark:bg-white dark:text-black py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                      >
                        Next: Payment <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 3: TRANSACTION INSTRUCTIONS & SUBMIT */}
                {step === 3 && (
                  <form onSubmit={handleSubmitDonation} className="space-y-6">
                    <h3 className="text-lg font-bold">Transfer & Transaction Submission</h3>
                    <p className="text-xs text-gray-400">Choose your payment channel, complete the manual transfer, and enter your reference transaction ID below.</p>

                    <div className="grid grid-cols-4 gap-2 mb-4">
                      {(["bkash", "nagad", "upay", "bank"] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`py-2 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all ${
                            paymentMethod === method
                              ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                              : "border-gray-200 dark:border-zinc-800 bg-white dark:bg-black hover:border-black dark:hover:border-white"
                          }`}
                        >
                          {method === "bank" ? "Bank Transfer" : method}
                        </button>
                      ))}
                    </div>

                    {/* bKash/Nagad/Upay Details */}
                    {paymentMethod !== "bank" && (
                      <div className="p-6 bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Mobile Wallet (Personal)</span>
                            <p className="text-lg font-mono font-black tracking-widest text-gray-800 dark:text-gray-100">01726021267</p>
                          </div>
                          <button 
                            type="button"
                            onClick={() => copyToClipboard("01726021267", "Wallet Number")}
                            className="bg-black/10 dark:bg-white/10 p-2 rounded-lg hover:bg-black/20 dark:hover:bg-white/20"
                          >
                            <Clipboard className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-[10px] text-gray-500 leading-relaxed">
                          Please complete a <strong>Send Money</strong> or <strong>Cash In</strong> of <strong>৳{Number(amount).toLocaleString()} BDT</strong> to the wallet number above using your bKash, Nagad, or Upay app.
                        </p>
                      </div>
                    )}

                    {/* Bank Details */}
                    {paymentMethod === "bank" && (
                      <div className="p-6 bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-4">
                        <div className="flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-zinc-800">
                          <Building className="h-4 w-4 text-gray-400" />
                          <span className="text-xs font-bold uppercase tracking-wider text-gray-400">City Bank Account Details</span>
                        </div>
                        <div className="space-y-2 text-xs font-mono">
                          <div className="flex justify-between"><span className="text-gray-400">Account Name:</span><span className="font-bold">Ilias Ahmed</span></div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400">Account Number:</span>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold">2304640992001</span>
                              <button type="button" onClick={() => copyToClipboard("2304640992001", "Account Number")} className="text-gray-400"><Clipboard className="h-3 w-3" /></button>
                            </div>
                          </div>
                          <div className="flex justify-between"><span className="text-gray-400">Branch Name:</span><span className="font-bold text-right">Rokeya Sarani Branch</span></div>
                          <div className="flex justify-between"><span className="text-gray-400">Routing Code:</span><span className="font-bold">225260991</span></div>
                          <div className="flex justify-between"><span className="text-gray-400">Swift Code:</span><span className="font-bold">CIBLBDDH</span></div>
                        </div>
                      </div>
                    )}

                    {/* Transaction ID input */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                        {paymentMethod === "bank" ? "Bank Reference / Receipt Number" : "Mobile Transaction ID (TrxID)"}
                      </label>
                      <div className="relative">
                        <Hash className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
                        <input
                          type="text"
                          required
                          value={transactionId}
                          onChange={(e) => setTransactionId(e.target.value)}
                          placeholder={paymentMethod === "bank" ? "e.g. REF-893271" : "e.g. BLK98231AA"}
                          className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white font-mono text-sm uppercase tracking-wider"
                        />
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="flex-1 border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-gray-200 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:bg-gray-100 dark:hover:bg-zinc-850 transition-colors flex items-center justify-center gap-2"
                      >
                        <ArrowLeft className="h-4 w-4" /> Back
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-black text-white dark:bg-white dark:text-black py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-md"
                      >
                        {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Confirm Donation"}
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 4: SUBMISSION SUCCESS / PENDING BLOCK */}
                {step === 4 && successData && (
                  <div className="text-center space-y-6 py-6 animate-fade-in">
                    <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto animate-bounce" />
                    
                    <div className="space-y-2">
                      <h3 className="font-extrabold text-2xl">Donation Registered</h3>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-50 text-yellow-700 dark:bg-yellow-950/20 dark:text-yellow-400 text-[10px] font-bold uppercase tracking-wider">
                        Pending Manual Audit
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm mx-auto">
                      Thank you! Your transaction reference has been logged. Our co-founders will match this ID against our live statements. You will receive a verified receipt over email once approved.
                    </p>

                    <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-6 rounded-2xl space-y-2 text-left text-xs border border-gray-200 dark:border-zinc-800 font-mono max-w-md mx-auto">
                      <div className="flex justify-between"><span className="text-gray-400">Receipt ID:</span><span className="font-bold">{successData.id}</span></div>
                      <div className="flex justify-between"><span className="text-gray-400">TrxID/Ref:</span><span className="font-bold uppercase">{successData.transactionId}</span></div>
                      <div className="flex justify-between"><span className="text-gray-400">Method:</span><span className="font-bold uppercase">{successData.paymentMethod}</span></div>
                      <div className="flex justify-between"><span className="text-gray-400">Target allocation:</span><span className="font-bold text-right">{successData.projectName}</span></div>
                      <div className="flex justify-between"><span className="text-gray-400">BDT Amount:</span><span className="font-bold text-green-600 dark:text-green-400">৳{successData.amount.toLocaleString()}</span></div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 max-w-md mx-auto">
                      <Link 
                        href="/dashboard"
                        className="flex-1 bg-black text-white dark:bg-white dark:text-black py-3 rounded-xl font-bold text-[10px] uppercase tracking-wider text-center"
                      >
                        Transparency dashboard
                      </Link>
                      <button 
                        onClick={() => {
                          setStep(1);
                          setAmount("");
                          setTransactionId("");
                          setSuccessData(null);
                        }}
                        className="flex-1 border border-gray-200 dark:border-zinc-800 py-3 rounded-xl font-bold text-[10px] uppercase tracking-wider text-center text-gray-700 dark:text-gray-300"
                      >
                        Donate Again
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Right Side: Trust & FAQs */}
            <div className="lg:w-5/12 w-full space-y-8">
              
              {/* Trust badge card */}
              <div className="bg-gray-50 dark:bg-zinc-900/40 border border-gray-200 dark:border-zinc-800 p-8 rounded-3xl space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b pb-3 border-gray-200 dark:border-zinc-800">
                  Trust checkpoints
                </h4>
                
                <div className="flex gap-4">
                  <ShieldCheck className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs mb-1">Co-founder Audit</h5>
                    <p className="text-[11px] text-gray-500 leading-relaxed">
                      Your donation is matched directly in our accounts before being approved.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Heart className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs mb-1">0% Administration Cuts</h5>
                    <p className="text-[11px] text-gray-500 leading-relaxed">
                      Operating fees are fully covered by the founders. Every Taka reaches the field.
                    </p>
                  </div>
                </div>
              </div>

              {/* FAQs Accordion */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Manual Verification FAQs
                </h4>
                
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border border-gray-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                      className="w-full p-4 flex justify-between items-center text-left bg-gray-50 dark:bg-zinc-900/40 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                      <span className="font-bold text-xs text-gray-800 dark:text-zinc-200">{faq.q}</span>
                      <ChevronDown className={`h-3 w-3 text-gray-400 transition-transform ${activeFaq === idx ? "rotate-180" : ""}`} />
                    </button>
                    {activeFaq === idx && (
                      <div className="p-4 bg-white dark:bg-black border-t border-gray-200 dark:border-zinc-800 text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default function DonatePage() {
  const donateSchema = getDonateSchema();
  
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(donateSchema) }}
      />
      <Suspense fallback={
        <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
          <RefreshCw className="h-8 w-8 animate-spin text-gray-500" />
        </div>
      }>
        <DonateFormContent />
      </Suspense>
    </>
  );
}
