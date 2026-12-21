"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { 
  Heart, ShieldCheck, ChevronDown, 
  Award, ArrowRight, ArrowLeft, CheckCircle2, 
  Building, Clipboard, User, Mail, Phone, Hash, RefreshCw, Upload, Image as ImageIcon
} from "lucide-react";
import { Project } from "@/types/project";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { getDonateStrings } from "@/lib/i18n/donateStrings";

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
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

function ProjectQuerySyncer({ onProject }: { onProject: (pid: string) => void }) {
  const searchParams = useSearchParams();
  const p = searchParams.get("projectId");
  useEffect(() => {
    if (p) onProject(p);
  }, [p, onProject]);
  return null;
}

function DonateFormContent({
  projects,
  locale = "en",
  headingTitle,
  headingLead,
}: {
  projects: Project[];
  locale?: LocaleCode;
  headingTitle?: string;
  headingLead?: string;
}) {
  const t = getDonateStrings(locale);

  // Form states
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [amount, setAmount] = useState<number | "">("");
  const [projectId, setProjectId] = useState("general");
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
  const [inlineNotice, setInlineNotice] = useState<{ kind: "ok" | "err"; msg: string } | null>(null);

  const presets = [500, 1000, 5000, 10000];

  const getAmountImpact = (val: number | "") => {
    if (!val) return t.presetDefault;
    if (val < 1000) {
      return t.presetLow.replace("{amount}", val.toLocaleString());
    }
    if (val < 5000) {
      return t.presetMedium.replace("{amount}", val.toLocaleString());
    }
    if (val < 10000) {
      return t.presetHigh.replace("{amount}", val.toLocaleString());
    }
    return t.presetHuge.replace("{amount}", val.toLocaleString());
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setInlineNotice({ kind: "ok", msg: label === "Wallet Number" ? t.walletCopied : t.accNumCopied });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        setInlineNotice({ kind: "err", msg: t.errLargeFile });
        return;
      }
      try {
        const b64 = await fileToBase64(file);
        setScreenshot(b64);
        setScreenshotName(file.name);
        setInlineNotice(null);
      } catch {
        setInlineNotice({ kind: "err", msg: t.errProcessFile });
      }
    }
  };

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount <= 0) {
      setInlineNotice({ kind: "err", msg: t.errSelectAmount });
      return;
    }
    setInlineNotice(null);
    setStep(2);
  };

  const handleNextStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      setInlineNotice({ kind: "err", msg: t.errContactDetails });
      return;
    }
    if (!phone.match(/^01[3-9]\d{8}$/)) {
      setInlineNotice({ kind: "err", msg: t.errValidPhone });
      return;
    }
    setInlineNotice(null);
    setStep(3);
  };

  const handleSubmitDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!transactionId.trim()) {
      setInlineNotice({ kind: "err", msg: t.errTrxId });
      return;
    }
    if (!screenshot) {
      setInlineNotice({ kind: "err", msg: t.errScreenshot });
      return;
    }

    setLoading(true);
    setInlineNotice(null);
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
        setInlineNotice({ kind: "err", msg: data.error || t.errGenericSubmit });
      }
    } catch {
      setInlineNotice({ kind: "err", msg: t.errConnectPortal });
    } finally {
      setLoading(false);
    }
  };

  const faqs = t.faqs;

  const variants: Variants = {
    hidden: { opacity: 1, y: 0 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
    exit: { opacity: 0, y: -8, transition: { duration: 0.15 } }
  };

  const translatedProjects = projects;

  return (
    <div className="flex flex-col min-h-screen bg-[var(--surface-canvas)] font-sans">
      <Suspense fallback={null}>
        <ProjectQuerySyncer onProject={setProjectId} />
      </Suspense>
      {/* Hero title */}
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 px-6 border-b border-[var(--border-subtle)] bg-[var(--surface-card)]">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-card caption-3 text-[var(--ink-secondary)]">
            <Heart className="h-4 w-4 text-[var(--accent-emerald)]" />
            <span>{t.badgeTop}</span>
          </div>
          <h1 className="heading-1 text-[var(--ink-primary)]">
            {headingTitle || t.title}
          </h1>
          <p className="body-3 text-[var(--ink-secondary)] max-w-2xl mx-auto">
            {headingLead || t.description}
          </p>
        </div>
      </section>

      {/* Grid wrapper */}
      <section className="py-16 px-6 relative">
        <div className="mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Step Wizard Card */}
            <div className="lg:w-7/12 w-full">
              <div className="surface-card rounded-3xl p-8 md:p-10 relative overflow-hidden">
                {inlineNotice && (
                  <div
                    className={`mb-6 p-3.5 rounded-xl text-xs font-medium border ${
                      inlineNotice.kind === "ok"
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20"
                        : "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/20"
                    }`}
                  >
                    {inlineNotice.msg}
                  </div>
                )}
                
                {/* Step indicator header */}
                {step < 4 && (
                  <div className="flex justify-between items-center mb-10 pb-6 border-b border-[var(--border-subtle)]">
                    <span className="caption-4 font-mono uppercase tracking-wider text-[var(--ink-tertiary)]">
                      {t.step.replace("{step}", step.toString())}
                    </span>
                    <div className="flex gap-2">
                      {[1, 2, 3].map((s) => (
                        <span
                          key={s}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            s <= step
                              ? "bg-[var(--accent-emerald)]"
                              : "bg-[var(--surface-subtle)]"
                          } ${s === step ? "w-8" : "w-4"}`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {/* STEP 1: AMOUNT & CAMPAIGN */}
                  {step === 1 && (
                    <motion.form
                      key="step1"
                      toolname="prepare_direct_donation_step1"
                      tooldescription="Select target charity campaign and BDT donation amount (0% fee)."
                      variants={variants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      onSubmit={handleNextStep1}
                      className="space-y-8"
                    >
                      <div className="space-y-3">
                        <label htmlFor="donate-project" className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                          {t.campaignLabel}
                        </label>
                        <select
                          id="donate-project"
                          name="projectId"
                          toolparamdescription="Target campaign slug or 'general' for General Support Fund"
                          value={projectId}
                          onChange={(e) => setProjectId(e.target.value)}
                          className="w-full px-5 py-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-black focus:outline-none focus:border-black dark:focus:border-white transition-all text-sm font-semibold shadow-sm appearance-none"
                        >
                          <option value="general">{t.generalFund}</option>
                          {translatedProjects.map((p) => (
                            <option key={p.id} value={p.id}>
                              P{p.project_number}: {p.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="donate-amount" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
                          {t.selectAmount}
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

                        <div className="relative" dir="ltr">
                          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--ink-tertiary)] font-bold text-xl">৳</span>
                          <input
                            id="donate-amount"
                            name="amount"
                            toolparamdescription="Contribution amount in Bangladeshi Taka (BDT)"
                            type="number"
                            min="10"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))}
                            placeholder={t.customAmountPlaceholder}
                            className="w-full pl-10 pr-5 py-4 text-lg rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black focus:outline-none focus:border-black dark:focus:border-white transition-all font-mono shadow-inner"
                            required
                          />
                        </div>
                      </div>

                      <motion.div 
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-6 bg-green-50/50 dark:bg-green-950/20 border border-green-100 dark:border-green-900/30 rounded-2xl flex gap-5 items-start"
                      >
                        <Award className="h-8 w-8 text-green-500 shrink-0" />
                        <div>
                          <h3 className="font-bold text-sm mb-1.5 text-green-900 dark:text-green-300">{t.directFieldImpact}</h3>
                          <p className="text-sm text-green-800/80 dark:text-green-400/80 leading-relaxed">
                            {getAmountImpact(amount)}
                          </p>
                        </div>
                      </motion.div>

                      <button
                        type="submit"
                        className="w-full bg-black text-white dark:bg-white dark:text-black py-4.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-xl"
                      >
                        {t.btnNextContact} <ArrowRight className="h-4 w-4" />
                      </button>
                    </motion.form>
                  )}

                  {/* STEP 2: CONTACT DETAILS */}
                  {step === 2 && (
                    <motion.form key="step2" variants={variants} initial="hidden" animate="visible" exit="exit" onSubmit={handleNextStep2} className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-black mb-2">{t.billingTitle}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{t.billingDesc}</p>
                      </div>

                      <div className="space-y-5">
                        <div>
                          <label htmlFor="donate-name" className="block caption-4 font-bold uppercase tracking-wider text-[var(--ink-secondary)] mb-2">{t.donorName}</label>
                          <div className="relative">
                            <User className="absolute start-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--ink-tertiary)]" />
                            <input
                              id="donate-name"
                              name="donorName"
                              toolparamdescription="Donor full name for verification receipt"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder={t.namePlaceholder}
                              className="w-full ps-12 pe-5 py-4 text-sm rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="donate-email" className="block caption-4 font-bold uppercase tracking-wider text-[var(--ink-secondary)] mb-2">{t.emailAddr}</label>
                          <div className="relative">
                            <Mail className="absolute start-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--ink-tertiary)]" />
                            <input
                              id="donate-email"
                              name="donorEmail"
                              toolparamdescription="Donor email address for official receipt"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="anis@example.com"
                              className="w-full ps-12 pe-5 py-4 text-sm rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="donate-phone" className="block caption-4 font-bold uppercase tracking-wider text-[var(--ink-secondary)] mb-2">{t.mobileNum}</label>
                          <div className="relative">
                            <Phone className="absolute start-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--ink-tertiary)]" />
                            <input
                              id="donate-phone"
                              name="donorPhone"
                              toolparamdescription="11-digit Bangladeshi mobile phone number"
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="e.g. 01726021267"
                              maxLength={11}
                              className="w-full ps-12 pe-5 py-4 text-sm rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors font-mono"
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
                          <ArrowLeft className="h-4 w-4" /> {t.btnBack}
                        </button>
                        <button
                          type="submit"
                          className="flex-[2] bg-black text-white dark:bg-white dark:text-black py-4.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-xl"
                        >
                          {t.btnNextPayment} <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.form>
                  )}

                  {/* STEP 3: TRANSACTION INSTRUCTIONS & SUBMIT */}
                  {step === 3 && (
                    <motion.form key="step3" variants={variants} initial="hidden" animate="visible" exit="exit" onSubmit={handleSubmitDonation} className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-black mb-2">{t.transferSubmitTitle}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{t.transferSubmitDesc}</p>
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
                            {method === "bank" ? t.bankMethodLabel : method}
                          </button>
                        ))}
                      </div>

                      {/* bKash/Nagad/Upay Details */}
                      {paymentMethod !== "bank" && (
                        <motion.div initial={false} animate={{ opacity: 1 }} className="p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700/50 rounded-[2rem] space-y-4">
                          <div className="flex justify-between items-center">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">{t.walletLabel}</span>
                              <p className="text-2xl sm:text-3xl font-mono font-black tracking-widest text-black dark:text-white mt-1">01726021267</p>
                            </div>
                            <button 
                              type="button"
                              aria-label={t.copyWalletAria}
                              onClick={() => copyToClipboard("01726021267", "Wallet Number")}
                              className="bg-white dark:bg-black border border-gray-200 dark:border-zinc-700 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors shadow-sm cursor-pointer"
                            >
                              <Clipboard className="h-5 w-5" />
                            </button>
                          </div>
                          <p className="text-xs text-gray-500 leading-relaxed border-t border-gray-200 dark:border-zinc-700 pt-4">
                            {t.walletInstructionLead.replace("{method}", paymentMethod)}{" "}
                            <strong className="text-[var(--ink-primary)]">{t.walletInstructionSend}</strong>{" "}
                            {t.walletInstructionOr}{" "}
                            <strong className="text-[var(--ink-primary)]">{t.walletInstructionCashIn}</strong>{" "}
                            {t.walletInstructionOf}{" "}
                            <strong className="text-[var(--ink-primary)]" dir="ltr">
                              ৳{Number(amount).toLocaleString()} BDT
                            </strong>{" "}
                            {t.walletInstructionTo.replace("{method}", paymentMethod)}
                          </p>
                        </motion.div>
                      )}

                      {/* Bank Details */}
                      {paymentMethod === "bank" && (
                        <motion.div initial={false} animate={{ opacity: 1 }} className="p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700/50 rounded-[2rem] space-y-5">
                          <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-zinc-700">
                            <Building className="h-6 w-6 text-blue-500" />
                            <span className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100">{t.bankAccountDetails}</span>
                          </div>
                          <div className="space-y-3 text-sm font-mono text-gray-600 dark:text-gray-300">
                            <div className="flex justify-between items-center"><span className="text-gray-400">{t.accName}</span><span className="font-bold text-gray-900 dark:text-white">Ilias Ahmed</span></div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-400">{t.accNumber}</span>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-lg text-gray-900 dark:text-white">2304640992001</span>
                                <button type="button" aria-label={t.copyAccountAria} onClick={() => copyToClipboard("2304640992001", "Account Number")} className="bg-white dark:bg-black border border-gray-200 dark:border-zinc-700 p-1.5 rounded-md hover:bg-gray-50 dark:hover:bg-zinc-800 cursor-pointer"><Clipboard className="h-3 w-3 text-gray-500" /></button>
                              </div>
                            </div>
                            <div className="flex justify-between items-center"><span className="text-gray-400">{t.bankLabel}</span><span className="font-semibold">City Bank Ltd.</span></div>
                            <div className="flex justify-between items-center"><span className="text-gray-400">{t.branchName}</span><span className="font-semibold">Rokeya Sarani Branch</span></div>
                            <div className="flex justify-between items-center"><span className="text-gray-400">{t.routingCode}</span><span className="font-semibold">225260991</span></div>
                            <div className="flex justify-between items-center"><span className="text-gray-400">{t.swiftCode}</span><span className="font-semibold">CIBLBDDH</span></div>
                          </div>
                        </motion.div>
                      )}

                      {/* Transaction ID input */}
                      <div className="space-y-3">
                        <label htmlFor="donate-trxid" className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
                          {paymentMethod === "bank" ? t.trxIdLabelBank : t.trxIdLabelMobile}
                        </label>
                        <div className="relative">
                          <Hash className="absolute start-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--ink-tertiary)]" />
                          <input
                            id="donate-trxid"
                            name="transactionId"
                            toolparamdescription="Mobile banking TrxID or bank transfer reference number"
                            type="text"
                            required
                            value={transactionId}
                            onChange={(e) => setTransactionId(e.target.value)}
                            placeholder={paymentMethod === "bank" ? "e.g. REF-893271" : "e.g. BLK98231AA"}
                            className="w-full ps-12 pe-5 py-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white font-mono text-base uppercase tracking-wider shadow-sm transition-colors"
                          />
                        </div>
                      </div>

                      {/* Screenshot Upload */}
                      <div className="space-y-3">
                        <span className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
                          {t.screenshotLabel}
                        </span>
                        <div className="relative">
                          <input id="dropzone-file" type="file" accept="image/*" onChange={handleFileChange} className="sr-only peer" required />
                          <label htmlFor="dropzone-file" className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--accent-emerald)] ${screenshot ? 'border-green-500 bg-green-50/20 dark:bg-green-900/10' : 'border-gray-300 dark:border-zinc-700 hover:border-gray-400 dark:hover:border-zinc-500 bg-white/30 dark:bg-black/30'}`}>
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              {screenshot ? (
                                <>
                                  <ImageIcon className="w-8 h-8 mb-2 text-green-500" />
                                  <p className="mb-2 text-sm font-semibold text-green-600 dark:text-green-400">{t.imageAttached}</p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">{screenshotName}</p>
                                </>
                              ) : (
                                <>
                                  <Upload className="w-8 h-8 mb-3 text-[var(--ink-tertiary)]" />
                                  <p className="mb-2 text-sm text-[var(--ink-secondary)]"><span className="font-semibold">{t.clickToUpload}</span>{t.dragDrop}</p>
                                  <p className="text-xs text-[var(--ink-tertiary)]">{t.processedName}</p>
                                </>
                              )}
                            </div>
                          </label>
                        </div>
                        <p className="caption-5 text-[var(--ink-tertiary)] text-center">{t.processedWarning}</p>
                      </div>

                      <div className="flex gap-4 pt-6">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="flex-1 border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-gray-200 py-4.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                        >
                          <ArrowLeft className="h-4 w-4" /> {t.btnBack}
                        </button>
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex-[2] bg-black text-white dark:bg-white dark:text-black py-4.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-xl"
                        >
                          {loading ? <RefreshCw className="h-5 w-5 animate-spin" /> : t.btnConfirm}
                        </button>
                      </div>
                    </motion.form>
                  )}

                  {/* STEP 4: SUBMISSION SUCCESS / PENDING BLOCK */}
                  {step === 4 && successData && (
                    <motion.div key="step4" variants={variants} initial="hidden" animate="visible" className="text-center space-y-6 py-8">
                      <div>
                        <CheckCircle2 className="h-20 w-20 text-green-500 mx-auto" />
                      </div>
                      
                      <div className="space-y-3">
                        <h2 className="font-extrabold text-3xl">{t.registeredTitle}</h2>
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 text-[10px] font-bold uppercase tracking-wider border border-yellow-200 dark:border-yellow-900/50">
                          {t.pendingAudit}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mx-auto">
                        {t.registeredDesc}
                      </p>

                      <div className="bg-gray-50 dark:bg-zinc-900/50 p-6 rounded-3xl space-y-3 text-left text-sm border border-gray-100 dark:border-zinc-800/80 font-mono max-w-md mx-auto shadow-inner">
                        <div className="flex justify-between"><span className="text-gray-500">{t.receiptId}</span><span className="font-bold text-gray-900 dark:text-white">{successData.id}</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">{t.trxIdRef}</span><span className="font-bold uppercase text-gray-900 dark:text-white">{successData.transactionId}</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">{t.methodLabel}</span><span className="font-bold uppercase text-gray-900 dark:text-white">{successData.paymentMethod}</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">{t.targetAllocation}</span><span className="font-bold text-right text-gray-900 dark:text-white">{successData.projectName}</span></div>
                        <div className="flex justify-between mt-4 pt-4 border-t border-gray-200 dark:border-zinc-700"><span className="text-gray-500">{t.bdtAmount}</span><span className="font-bold text-xl text-green-600 dark:text-green-400">৳{successData.amount.toLocaleString()}</span></div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 max-w-md mx-auto">
                        <Link 
                          href={localizeHref("/dashboard", locale)}
                          className="flex-[2] bg-black text-white dark:bg-white dark:text-black py-4 rounded-2xl font-bold text-xs uppercase tracking-wider text-center hover:scale-[1.02] transition-transform shadow-lg"
                        >
                          {t.btnDashboard}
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
                          {t.btnDonateAgain}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Side: Real Field Photo, Trust & Native SSR FAQs */}
            <div className="lg:w-5/12 w-full space-y-8">
              <div className="surface-card rounded-3xl p-2">
                <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                  <Image
                    src="/projects/project-18/122233984802572098.webp"
                    alt="Verified Ramadan Zakat and field distribution in Sirajganj"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <p className="p-3.5 caption-4 text-[var(--ink-secondary)]">
                  {t.photoCaption}
                </p>
              </div>

              {/* Trust badge card */}
              <div className="surface-card p-8 rounded-3xl space-y-6">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-tertiary)] border-b pb-4 border-[var(--border-subtle)]">
                  {t.trustCheckpoints}
                </h2>
                
                <div className="flex gap-5">
                  <div className="bg-[var(--accent-emerald-soft)] p-3 rounded-2xl h-fit">
                    <ShieldCheck className="h-6 w-6 text-[var(--accent-emerald)]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1.5 text-[var(--ink-primary)]">{t.coFounderAudit}</h3>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {t.coFounderAuditDesc}
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="bg-[var(--accent-emerald-soft)] p-3 rounded-2xl h-fit">
                    <Heart className="h-6 w-6 text-[var(--accent-emerald)]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1.5 text-[var(--ink-primary)]">{t.zeroAdmin}</h3>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {t.zeroAdminDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Native SSR Details FAQs (Works with 0 JS) */}
              <div className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-tertiary)] mb-4">
                  {t.manualFaqs}
                </h2>
                
                {faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    className="group surface-card rounded-2xl overflow-hidden"
                  >
                    <summary className="list-none p-5 flex justify-between items-center text-start cursor-pointer">
                      <span className="title-4 text-[var(--ink-primary)] pe-4">{faq.q}</span>
                      <ChevronDown className="h-4 w-4 text-[var(--ink-tertiary)] transition-transform shrink-0 group-open:rotate-180" />
                    </summary>
                    <div className="px-5 pb-5 pt-2 border-t border-[var(--border-subtle)] body-6 text-[var(--ink-secondary)]">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default function DonateClient({
  projects,
  locale = "en",
  headingTitle,
  headingLead,
}: {
  projects: Project[];
  locale?: LocaleCode;
  headingTitle?: string;
  headingLead?: string;
}) {
  return (
    <DonateFormContent
      projects={projects}
      locale={locale}
      headingTitle={headingTitle}
      headingLead={headingLead}
    />
  );
}
