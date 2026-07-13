"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { 
  Heart, ShieldCheck, ChevronDown, 
  Award, ArrowRight, ArrowLeft, CheckCircle2, 
  Building, Clipboard, User, Mail, Phone, Hash, RefreshCw, Upload, Image as ImageIcon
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

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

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
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [screenshotName, setScreenshotName] = useState<string>("");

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

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        alert("File is too large. Please select an image under 5MB.");
        return;
      }
      try {
        const b64 = await fileToBase64(file);
        setScreenshot(b64);
        setScreenshotName(file.name);
      } catch (err) {
        alert("Failed to process image.");
      }
    }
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
    if (!screenshot) {
      alert("Please attach a screenshot of your transaction for verification.");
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
          transactionId,
          screenshot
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

  const variants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black font-sans">
      {/* Hero title */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-16 px-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="container mx-auto max-w-6xl text-center"
        >
          <div className="inline-flex items-center justify-center p-4 bg-red-50 dark:bg-red-950/30 rounded-full mb-6">
            <Heart className="h-10 w-10 text-red-500" fill="currentColor" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 text-gray-900 dark:text-white">
            Support Community Impact
          </h1>
          <p className="text-md md:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Choose a campaign, complete the transfer manually in your app, and enter your reference ID. Zero administrative cuts.
          </p>
        </motion.div>
      </section>

      {/* Grid wrapper */}
      <section className="py-16 px-4 bg-white dark:bg-black relative overflow-hidden">
        {/* Abstract background blur elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-500/10 dark:bg-red-900/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-green-500/10 dark:bg-green-900/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Step Wizard Card */}
            <div className="lg:w-7/12 w-full">
              <div className="bg-white/70 dark:bg-zinc-900/50 backdrop-blur-xl border border-gray-200 dark:border-zinc-800 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden">
                
                {/* Step indicator header */}
                {step < 4 && (
                  <div className="flex justify-between items-center mb-10 pb-6 border-b border-gray-100 dark:border-zinc-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Step {step} of 3</span>
                    <div className="flex space-x-2">
                      {[1, 2, 3].map((s) => (
                        <motion.span 
                          key={s}
                          initial={false}
                          animate={{ 
                            backgroundColor: s <= step ? (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "#ffffff" : "#000000") : (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "#27272a" : "#e5e7eb"),
                            width: s === step ? 32 : 16
                          }}
                          className="h-1.5 rounded-full transition-colors"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {/* STEP 1: AMOUNT & CAMPAIGN */}
                  {step === 1 && (
                    <motion.form key="step1" variants={variants} initial="hidden" animate="visible" exit="exit" onSubmit={handleNextStep1} className="space-y-8">
                      <div className="space-y-3">
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                          Select Campaign Target
                        </label>
                        <select
                          value={projectId}
                          onChange={(e) => setProjectId(e.target.value)}
                          className="w-full px-5 py-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-black focus:outline-none focus:border-black dark:focus:border-white transition-all text-sm font-semibold shadow-sm appearance-none"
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
                              className={`py-4 rounded-2xl border font-mono font-bold text-sm transition-all ${
                                amount === preset
                                  ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white shadow-lg scale-105"
                                  : "border-gray-200 dark:border-zinc-800 hover:border-black/50 dark:hover:border-white/50 bg-white dark:bg-black/50"
                              }`}
                            >
                              ৳{preset.toLocaleString()}
                            </button>
                          ))}
                        </div>

                        <div className="relative">
                          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xl">৳</span>
                          <input
                            type="number"
                            min="10"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))}
                            placeholder="Or enter custom amount in BDT"
                            className="w-full pl-10 pr-5 py-4 text-lg rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black focus:outline-none focus:border-black dark:focus:border-white transition-all font-mono shadow-inner"
                            required
                          />
                        </div>
                      </div>

                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-6 bg-green-50/50 dark:bg-green-950/20 border border-green-100 dark:border-green-900/30 rounded-2xl flex gap-5 items-start"
                      >
                        <Award className="h-8 w-8 text-green-500 shrink-0" />
                        <div>
                          <h5 className="font-bold text-sm mb-1.5 text-green-900 dark:text-green-300">Direct Field Impact</h5>
                          <p className="text-sm text-green-800/80 dark:text-green-400/80 leading-relaxed">
                            {getAmountImpact(amount)}
                          </p>
                        </div>
                      </motion.div>

                      <button
                        type="submit"
                        className="w-full bg-black text-white dark:bg-white dark:text-black py-4.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-xl"
                      >
                        Next: Contact details <ArrowRight className="h-4 w-4" />
                      </button>
                    </motion.form>
                  )}

                  {/* STEP 2: CONTACT DETAILS */}
                  {step === 2 && (
                    <motion.form key="step2" variants={variants} initial="hidden" animate="visible" exit="exit" onSubmit={handleNextStep2} className="space-y-8">
                      <div>
                        <h3 className="text-2xl font-black mb-2">Billing & Contact Information</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Please provide your details so we can send your verified email receipt.</p>
                      </div>

                      <div className="space-y-5">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Donor Name</label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Anisur Rahman"
                              className="w-full pl-12 pr-5 py-4 text-sm rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Email Address</label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="anis@example.com"
                              className="w-full pl-12 pr-5 py-4 text-sm rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Mobile Number</label>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="e.g. 01726021267"
                              maxLength={11}
                              className="w-full pl-12 pr-5 py-4 text-sm rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors font-mono"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-gray-200 py-4.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                        >
                          <ArrowLeft className="h-4 w-4" /> Back
                        </button>
                        <button
                          type="submit"
                          className="flex-[2] bg-black text-white dark:bg-white dark:text-black py-4.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-xl"
                        >
                          Next: Payment <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.form>
                  )}

                  {/* STEP 3: TRANSACTION INSTRUCTIONS & SUBMIT */}
                  {step === 3 && (
                    <motion.form key="step3" variants={variants} initial="hidden" animate="visible" exit="exit" onSubmit={handleSubmitDonation} className="space-y-8">
                      <div>
                        <h3 className="text-2xl font-black mb-2">Transfer & Submit</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Complete the transfer manually and upload the screenshot below.</p>
                      </div>

                      <div className="grid grid-cols-4 gap-2 mb-4">
                        {(["bkash", "nagad", "upay", "bank"] as const).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`py-3 rounded-xl border text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all ${
                              paymentMethod === method
                                ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black shadow-md scale-105"
                                : "border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 hover:border-black/50 dark:hover:border-white/50"
                            }`}
                          >
                            {method === "bank" ? "Bank" : method}
                          </button>
                        ))}
                      </div>

                      {/* bKash/Nagad/Upay Details */}
                      {paymentMethod !== "bank" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700/50 rounded-[2rem] space-y-4">
                          <div className="flex justify-between items-center">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Official Wallet Number</span>
                              <p className="text-2xl sm:text-3xl font-mono font-black tracking-widest text-black dark:text-white mt-1">01726021267</p>
                            </div>
                            <button 
                              type="button"
                              onClick={() => copyToClipboard("01726021267", "Wallet Number")}
                              className="bg-white dark:bg-black border border-gray-200 dark:border-zinc-700 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors shadow-sm"
                            >
                              <Clipboard className="h-5 w-5" />
                            </button>
                          </div>
                          <p className="text-xs text-gray-500 leading-relaxed border-t border-gray-200 dark:border-zinc-700 pt-4">
                            Please complete a <strong>Send Money</strong> or <strong>Cash In</strong> of <strong>৳{Number(amount).toLocaleString()} BDT</strong> to the {paymentMethod} number above.
                          </p>
                        </motion.div>
                      )}

                      {/* Bank Details */}
                      {paymentMethod === "bank" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700/50 rounded-[2rem] space-y-5">
                          <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-zinc-700">
                            <Building className="h-6 w-6 text-blue-500" />
                            <span className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100">City Bank Account Details</span>
                          </div>
                          <div className="space-y-3 text-sm font-mono text-gray-600 dark:text-gray-300">
                            <div className="flex justify-between items-center"><span className="text-gray-400">Account Name:</span><span className="font-bold text-gray-900 dark:text-white">Ilias Ahmed</span></div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-400">Account Number:</span>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-lg text-gray-900 dark:text-white">2304640992001</span>
                                <button type="button" onClick={() => copyToClipboard("2304640992001", "Account Number")} className="bg-white dark:bg-black border border-gray-200 dark:border-zinc-700 p-1.5 rounded-md hover:bg-gray-50 dark:hover:bg-zinc-800"><Clipboard className="h-3 w-3 text-gray-500" /></button>
                              </div>
                            </div>
                            <div className="flex justify-between items-center"><span className="text-gray-400">Bank:</span><span className="font-semibold">City Bank Ltd.</span></div>
                            <div className="flex justify-between items-center"><span className="text-gray-400">Branch Name:</span><span className="font-semibold">Rokeya Sarani Branch</span></div>
                            <div className="flex justify-between items-center"><span className="text-gray-400">Routing Code:</span><span className="font-semibold">225260991</span></div>
                            <div className="flex justify-between items-center"><span className="text-gray-400">Swift Code:</span><span className="font-semibold">CIBLBDDH</span></div>
                          </div>
                        </motion.div>
                      )}

                      {/* Transaction ID input */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                          {paymentMethod === "bank" ? "Bank Reference / Receipt Number" : "Mobile Transaction ID (TrxID)"}
                        </label>
                        <div className="relative">
                          <Hash className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input
                            type="text"
                            required
                            value={transactionId}
                            onChange={(e) => setTransactionId(e.target.value)}
                            placeholder={paymentMethod === "bank" ? "e.g. REF-893271" : "e.g. BLK98231AA"}
                            className="w-full pl-12 pr-5 py-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white font-mono text-base uppercase tracking-wider shadow-sm transition-colors"
                          />
                        </div>
                      </div>

                      {/* Screenshot Upload */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                          Attach Screenshot
                        </label>
                        <label className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer transition-colors ${screenshot ? 'border-green-500 bg-green-50/20 dark:bg-green-900/10' : 'border-gray-300 dark:border-zinc-700 hover:border-gray-400 dark:hover:border-zinc-500 bg-white/30 dark:bg-black/30'}`}>
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            {screenshot ? (
                              <>
                                <ImageIcon className="w-8 h-8 mb-2 text-green-500" />
                                <p className="mb-2 text-sm font-semibold text-green-600 dark:text-green-400">Image Attached</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{screenshotName}</p>
                              </>
                            ) : (
                              <>
                                <Upload className="w-8 h-8 mb-3 text-gray-400" />
                                <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-gray-400 dark:text-gray-500">PNG, JPG, JPEG (Max 5MB)</p>
                              </>
                            )}
                          </div>
                          <input id="dropzone-file" type="file" accept="image/*" onChange={handleFileChange} className="hidden" required />
                        </label>
                        <p className="text-[10px] text-gray-400 text-center">Note: Your screenshot will be automatically deleted from our servers once verified.</p>
                      </div>

                      <div className="flex gap-4 pt-6">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="flex-1 border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-gray-200 py-4.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                        >
                          <ArrowLeft className="h-4 w-4" /> Back
                        </button>
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex-[2] bg-black text-white dark:bg-white dark:text-black py-4.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-xl"
                        >
                          {loading ? <RefreshCw className="h-5 w-5 animate-spin" /> : "Confirm Donation"}
                        </button>
                      </div>
                    </motion.form>
                  )}

                  {/* STEP 4: SUBMISSION SUCCESS / PENDING BLOCK */}
                  {step === 4 && successData && (
                    <motion.div key="step4" variants={variants} initial="hidden" animate="visible" className="text-center space-y-6 py-8">
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      >
                        <CheckCircle2 className="h-20 w-20 text-green-500 mx-auto" />
                      </motion.div>
                      
                      <div className="space-y-3">
                        <h3 className="font-extrabold text-3xl">Donation Registered</h3>
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 text-[10px] font-bold uppercase tracking-wider border border-yellow-200 dark:border-yellow-900/50">
                          Pending Manual Audit
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mx-auto">
                        Thank you! Your transaction reference and screenshot have been securely logged. Our co-founders will verify this against our live statements.
                      </p>

                      <div className="bg-gray-50 dark:bg-zinc-900/50 p-6 rounded-3xl space-y-3 text-left text-sm border border-gray-100 dark:border-zinc-800/80 font-mono max-w-md mx-auto shadow-inner">
                        <div className="flex justify-between"><span className="text-gray-500">Receipt ID:</span><span className="font-bold text-gray-900 dark:text-white">{successData.id}</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">TrxID/Ref:</span><span className="font-bold uppercase text-gray-900 dark:text-white">{successData.transactionId}</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">Method:</span><span className="font-bold uppercase text-gray-900 dark:text-white">{successData.paymentMethod}</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">Target allocation:</span><span className="font-bold text-right text-gray-900 dark:text-white">{successData.projectName}</span></div>
                        <div className="flex justify-between mt-4 pt-4 border-t border-gray-200 dark:border-zinc-700"><span className="text-gray-500">BDT Amount:</span><span className="font-bold text-xl text-green-600 dark:text-green-400">৳{successData.amount.toLocaleString()}</span></div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 max-w-md mx-auto">
                        <Link 
                          href="/dashboard"
                          className="flex-[2] bg-black text-white dark:bg-white dark:text-black py-4 rounded-2xl font-bold text-xs uppercase tracking-wider text-center hover:scale-[1.02] transition-transform shadow-lg"
                        >
                          Transparency dashboard
                        </Link>
                        <button 
                          onClick={() => {
                            setStep(1);
                            setAmount("");
                            setTransactionId("");
                            setScreenshot(null);
                            setScreenshotName("");
                            setSuccessData(null);
                          }}
                          className="flex-1 border border-gray-200 dark:border-zinc-800 py-4 rounded-2xl font-bold text-xs uppercase tracking-wider text-center text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
                        >
                          Donate Again
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Side: Trust & FAQs */}
            <div className="lg:w-5/12 w-full space-y-8">
              
              {/* Trust badge card */}
              <div className="bg-white/70 dark:bg-zinc-900/50 backdrop-blur-xl border border-gray-200 dark:border-zinc-800 p-8 rounded-[2rem] space-y-6 shadow-xl">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b pb-4 border-gray-200 dark:border-zinc-800">
                  Trust checkpoints
                </h4>
                
                <div className="flex gap-5">
                  <div className="bg-green-50 dark:bg-green-950/30 p-3 rounded-2xl h-fit">
                    <ShieldCheck className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm mb-1.5 text-gray-900 dark:text-white">Co-founder Audit</h5>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      Your donation and screenshot are verified directly by our founders against bank statements before public logging.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="bg-red-50 dark:bg-red-950/30 p-3 rounded-2xl h-fit">
                    <Heart className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm mb-1.5 text-gray-900 dark:text-white">0% Administration Cuts</h5>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      Operating fees are fully covered by the founders. Every Taka reaches the field.
                    </p>
                  </div>
                </div>
              </div>

              {/* FAQs Accordion */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-6">
                  Manual Verification FAQs
                </h4>
                
                {faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md border border-gray-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm transition-all">
                    <button
                      onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                      className="w-full p-5 flex justify-between items-center text-left hover:bg-gray-50/50 dark:hover:bg-zinc-800/50 transition-colors"
                    >
                      <span className="font-bold text-sm text-gray-800 dark:text-zinc-200 pr-4">{faq.q}</span>
                      <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform shrink-0 ${activeFaq === idx ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {activeFaq === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="px-5 pb-5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed"
                        >
                          <div className="pt-2 border-t border-gray-100 dark:border-zinc-800">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
