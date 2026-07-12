"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { 
  Heart, ShieldCheck, RefreshCw, HelpCircle, 
  ChevronDown, DollarSign, Award
} from "lucide-react";
import { projects } from "@/data/siteData";

function DonateFormContent() {
  const searchParams = useSearchParams();
  const initialProjectId = searchParams.get("projectId") || "general";

  const [amount, setAmount] = useState<number | "">("");
  const [projectId, setProjectId] = useState(initialProjectId);
  const [loading, setLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    if (initialProjectId) {
      setProjectId(initialProjectId);
    }
  }, [initialProjectId]);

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

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount <= 0) return;

    setLoading(true);
    try {
      const res = await fetch("/api/piprapay/create-charge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, projectId }),
      });
      const data = await res.json();
      
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
      } else {
        alert("Failed to initiate payment. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred starting transaction.");
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      q: "What is your 100% donation overhead-free policy?",
      a: "Unlike traditional NGOs, We Do Charity does not deduct server bills, bank withdrawal fees, administrative salaries, or travel costs from donations. 100% of every Taka you send goes directly to purchasing supplies and construction labor on the ground. Co-founders fund all operating costs personally."
    },
    {
      q: "What payment channels are supported?",
      a: "We support secure, instant donations via bKash and Nagad. Transactions are encrypted and verified through the PipraPay portal."
    },
    {
      q: "Can I choose which campaign my donation goes to?",
      a: "Yes! You can select which specific dynamic campaign you want to support using the dropdown selector, or make a general donation here which our co-founders allocate to the project with the most urgent material need."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black font-sans">
      {/* Page Title Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-6xl text-center">
          <Heart className="h-16 w-16 mx-auto mb-6 text-black dark:text-white animate-pulse" />
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
            Support Community Impact
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Zero overhead. 100% transparency. Every single Taka is spent directly on verified grassroots relief across Bangladesh.
          </p>
        </div>
      </section>

      {/* Main Donation Layout */}
      <section className="py-24 px-4 bg-white dark:bg-black">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Left Column: Form */}
            <div className="lg:w-7/12">
              <div className="bg-gray-50 dark:bg-zinc-900/40 border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 md:p-12 shadow-xl">
                <form onSubmit={handleDonate} className="space-y-8">
                  {/* Project Selector */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                      Select Campaign to Support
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

                  {/* Preset Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
                      Select Donation Amount (BDT)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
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

                  {/* Impact feedback box */}
                  <div className="p-6 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-2xl flex gap-4 items-start">
                    <Award className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-sm mb-1">Direct Field Impact</h5>
                      <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                        {getAmountImpact(amount)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !amount}
                    className="w-full bg-black text-white dark:bg-white dark:text-black py-4.5 rounded-2xl font-bold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg"
                  >
                    {loading ? "Initializing Secure Gateway..." : <><DollarSign className="h-5 w-5" /> Proceed to Pay</>}
                  </button>
                </form>

                <p className="text-center text-[10px] text-gray-500 mt-6 uppercase tracking-wider font-semibold">
                  Secure processing powered by PipraPay.
                </p>
              </div>
            </div>

            {/* Right Column: Dynamic Info Cards & FAQs */}
            <div className="lg:w-5/12 space-y-8">
              
              {/* Trust Indicators */}
              <div className="bg-gray-50 dark:bg-zinc-900/40 border border-gray-200 dark:border-zinc-800 p-8 rounded-3xl space-y-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 border-b pb-3 border-gray-200 dark:border-zinc-800">
                  Transparency Checkpoints
                </h4>
                
                <div className="flex gap-4">
                  <ShieldCheck className="h-6 w-6 text-green-500 shrink-0" />
                  <div>
                    <h5 className="font-bold text-sm mb-1">100% Audit Trails</h5>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Every project detail page includes itemized Ledgers and dynamic cashflow calculations.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <RefreshCw className="h-6 w-6 text-blue-500 shrink-0" />
                  <div>
                    <h5 className="font-bold text-sm mb-1">Ongoing Project Mapping</h5>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Monthly food aid variables are updated programmatically at build time to reflect live commitments.
                    </p>
                  </div>
                </div>
              </div>

              {/* FAQs Accordion */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400">
                  Frequently Asked Questions
                </h4>
                
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border border-gray-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                      className="w-full p-5 flex justify-between items-center text-left bg-gray-50 dark:bg-zinc-900/40 hover:bg-zinc-800 dark:hover:bg-zinc-800 transition-colors"
                    >
                      <span className="font-bold text-sm text-gray-800 dark:text-zinc-200">{faq.q}</span>
                      <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${activeFaq === idx ? "rotate-180" : ""}`} />
                    </button>
                    {activeFaq === idx && (
                      <div className="p-5 bg-white dark:bg-black border-t border-gray-200 dark:border-zinc-800 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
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
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <RefreshCw className="h-8 w-8 animate-spin text-gray-500" />
      </div>
    }>
      <DonateFormContent />
    </Suspense>
  );
}
