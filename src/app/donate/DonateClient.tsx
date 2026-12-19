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

const localTexts = {
  en: {
    title: "Support Community Impact",
    description: "Choose a campaign, complete the transfer manually in your app, and enter your reference ID. Zero administrative cuts.",
    step: "Step {step} of 3",
    campaignLabel: "Select Campaign Target",
    generalFund: "General Support Fund (Distributed by Need)",
    selectAmount: "Select Amount (BDT)",
    customAmountPlaceholder: "Or enter custom amount in BDT",
    directFieldImpact: "Direct Field Impact",
    btnNextContact: "Next: Contact details",
    billingTitle: "Billing & Contact Information",
    billingDesc: "Please provide your details so we can send your verified email receipt.",
    donorName: "Donor Name",
    emailAddr: "Email Address",
    mobileNum: "Mobile Number",
    btnBack: "Back",
    btnNextPayment: "Next: Payment",
    transferSubmitTitle: "Transfer & Submit",
    transferSubmitDesc: "Complete the transfer manually and upload the screenshot below.",
    walletLabel: "Official Wallet Number",
    walletInstructions: "Please complete a <strong>Send Money</strong> or <strong>Cash In</strong> of <strong>৳{amount} BDT</strong> to the {method} number above.",
    bankAccountDetails: "City Bank Account Details",
    accName: "Account Name:",
    accNumber: "Account Number:",
    bankLabel: "Bank:",
    branchName: "Branch Name:",
    routingCode: "Routing Code:",
    swiftCode: "Swift Code:",
    trxIdLabelBank: "Bank Reference / Receipt Number",
    trxIdLabelMobile: "Mobile Transaction ID (TrxID)",
    screenshotLabel: "Attach Screenshot",
    clickToUpload: "Click to upload",
    dragDrop: " or drag and drop",
    imageAttached: "Image Attached",
    processedName: "PNG, JPG, JPEG (Max 5MB)",
    processedWarning: "Note: Your screenshot will be automatically deleted from our servers once verified.",
    btnConfirm: "Confirm Donation",
    registeredTitle: "Donation Registered",
    pendingAudit: "Pending Manual Audit",
    registeredDesc: "Thank you! Your transaction reference and screenshot have been securely logged. Our co-founders will verify this against our live statements.",
    receiptId: "Receipt ID:",
    trxIdRef: "TrxID/Ref:",
    methodLabel: "Method:",
    targetAllocation: "Target allocation:",
    bdtAmount: "BDT Amount:",
    btnDashboard: "Transparency dashboard",
    btnDonateAgain: "Donate Again",
    trustCheckpoints: "Trust checkpoints",
    coFounderAudit: "Co-founder Audit",
    coFounderAuditDesc: "Your donation and screenshot are verified directly by our founders against bank statements before public logging.",
    zeroAdmin: "0% Administration Cuts",
    zeroAdminDesc: "Operating fees are fully covered by the founders. Every Taka reaches the field.",
    manualFaqs: "Manual Verification FAQs",
    walletCopied: "Wallet Number copied to clipboard!",
    accNumCopied: "Account Number copied to clipboard!",
    errSelectAmount: "Please select or enter a valid amount.",
    errContactDetails: "Please fill out your contact details.",
    errValidPhone: "Please enter a valid 11-digit Bangladeshi mobile number.",
    errTrxId: "Please enter the transaction reference / ID.",
    errScreenshot: "Please attach a screenshot of your transaction for verification.",
    errLargeFile: "File is too large. Please select an image under 5MB.",
    errProcessFile: "Failed to process image.",
    errConnectPortal: "Failed connecting to submission portal.",
    presetDefault: "Select or enter an amount to see the direct field impact.",
    presetLow: "৳{amount} BDT secures emergency food rations (rice, lentils, oil) for a vulnerable family for 1 week.",
    presetMedium: "৳{amount} BDT funds winter blankets and warm jackets for multiple families or covers a year of study books.",
    presetHigh: "৳{amount} BDT secures major structural materials (iron sheets, cement posts) to rehabilitate a broken house.",
    presetHuge: "৳{amount} BDT covers critical grassroots sanitization work, like building a concrete sanitary toilet unit."
  },
  bn: {
    title: "অনুদানে পাশে দাঁড়ান",
    description: "একটি নির্দিষ্ট ক্যাম্পেইন নির্বাচন করুন, আপনার মোবাইল অ্যাপ বা ব্যাংক থেকে ম্যানুয়ালি অর্থ পাঠান এবং ট্রানজেকশন রেফারেন্স/আইডি দিন। কোনো প্রশাসনিক চার্জ কাটা হবে না।",
    step: "ধাপ {step} (সর্বমোট ৩)",
    campaignLabel: "সাহায্যের খাত নির্বাচন করুন",
    generalFund: "সাধারণ সহায়তা তহবিল (প্রয়োজন অনুযায়ী বণ্টন)",
    selectAmount: "অনুদানের পরিমাণ নির্বাচন করুন (টাকা)",
    customAmountPlaceholder: "অথবা কাস্টম পরিমাণ টাইপ করুন (টাকা)",
    directFieldImpact: "মাঠ পর্যায়ে সরাসরি প্রভাব",
    btnNextContact: "পরবর্তী ধাপ: যোগাযোগের তথ্য",
    billingTitle: "অনুদাতা ও যোগাযোগের তথ্য",
    billingDesc: "অনুগ্রহ করে আপনার তথ্য দিন যাতে আমরা আপনার ইমেইলে ভেরিফাইড রসিদ পাঠাতে পারি।",
    donorName: "অনুদাতার নাম",
    emailAddr: "ইমেইল ঠিকানা",
    mobileNum: "মোবাইল নম্বর",
    btnBack: "পূর্ববর্তী",
    btnNextPayment: "পরবর্তী ধাপ: পেমেন্ট ও ভেরিফিকেশন",
    transferSubmitTitle: "অর্থ প্রেরণ ও সাবমিট",
    transferSubmitDesc: "নিচের নম্বরে অর্থ পাঠিয়ে ট্রানজেকশন স্ক্রিনশট এবং রেফারেন্স আইডি দিন।",
    walletLabel: "অফিসিয়াল ওয়ালেট নম্বর",
    walletInstructions: "অনুগ্রহ করে উপরের নম্বরে <strong>৳{amount}</strong> টাকা <strong>Send Money</strong> বা <strong>Cash In</strong> করুন।",
    bankAccountDetails: "সিটি ব্যাংক অ্যাকাউন্ট বিবরণ",
    accName: "অ্যাকাউন্টের নাম:",
    accNumber: "অ্যাকাউন্ট নম্বর:",
    bankLabel: "ব্যাংক:",
    branchName: "শাখার নাম:",
    routingCode: "রাউটিং কোড:",
    swiftCode: "সুইফট কোড:",
    trxIdLabelBank: "ব্যাংক রেফারেন্স / রসিদ নম্বর",
    trxIdLabelMobile: "মোবাইল ট্রানজেকশন আইডি (TrxID)",
    screenshotLabel: "স্ক্রিনশট আপলোড করুন",
    clickToUpload: "আপলোড করতে ক্লিক করুন",
    dragDrop: " অথবা ড্র্যাগ করে ছেড়ে দিন",
    imageAttached: "স্ক্রিনশট সংযুক্ত হয়েছে",
    processedName: "PNG, JPG, JPEG (সর্বোচ্চ ৫ মেগাবাইট)",
    processedWarning: "নোট: অনুদান ভেরিফাই হওয়া মাত্রই আপনার আপলোড করা স্ক্রিনশট সার্ভার থেকে স্থায়ীভাবে মুছে ফেলা হবে।",
    btnConfirm: "অনুদানের সত্যতা নিশ্চিত করুন",
    registeredTitle: "অনুদানের তথ্য সফলভাবে জমা হয়েছে",
    pendingAudit: "অডিট ও ভেরিফিকেশন পেন্ডিং",
    registeredDesc: "ধন্যবাদ! আপনার ট্রানজেকশন রেফারেন্স এবং স্ক্রিনশট সফলভাবে সংরক্ষণ করা হয়েছে। আমাদের সহ-প্রতিষ্ঠাতারা ব্যাংক স্টেটমেন্টের সাথে এটি যাচাই করবেন।",
    receiptId: "রসিদ আইডি:",
    trxIdRef: "TrxID/রেফারেন্স:",
    methodLabel: "মাধ্যম:",
    targetAllocation: "সাহায্যের লক্ষ্যবস্তু:",
    bdtAmount: "টাকার পরিমাণ:",
    btnDashboard: "লেজার ড্যাশবোর্ড দেখুন",
    btnDonateAgain: "আবার অনুদান দিন",
    trustCheckpoints: "নিরাপত্তা ও বিশ্বস্ততা",
    coFounderAudit: "প্রতিষ্ঠাতাদের দ্বারা সরাসরি অডিট",
    coFounderAuditDesc: "আপনার অনুদান এবং স্ক্রিনশটটি সরাসরি আমাদের সহ-প্রতিষ্ঠাতারা ব্যাংক বিবরণীর সাথে মিলিয়ে লেজারে যুক্ত করেন।",
    zeroAdmin: "০% প্রশাসনিক খরচ",
    zeroAdminDesc: "যাবতীয় প্রশাসনিক বা পরিচালনা খরচ সহ-প্রতিষ্ঠাতারা ব্যক্তিগত তহবিল থেকে বহন করেন। অনুদানের প্রতিটি টাকা মাঠ পর্যায়ে পৌঁছায়।",
    manualFaqs: "ভেরিফিকেশন সংক্রান্ত সাধারণ জিজ্ঞাসা",
    walletCopied: "ওয়ালেট নম্বর ক্লিপবোর্ডে কপি করা হয়েছে!",
    accNumCopied: "অ্যাকাউন্ট নম্বর ক্লিপবোর্ডে কপি করা হয়েছে!",
    errSelectAmount: "অনুগ্রহ করে একটি সঠিক অনুদানের পরিমাণ নির্বাচন বা টাইপ করুন।",
    errContactDetails: "অনুগ্রহ করে আপনার যোগাযোগের তথ্য পূরণ করুন।",
    errValidPhone: "অনুগ্রহ করে একটি সঠিক ১১-ডিজিটের বাংলাদেশী মোবাইল নম্বর দিন।",
    errTrxId: "অনুগ্রহ করে ট্রানজেকশন রেফারেন্স বা আইডি দিন।",
    errScreenshot: "অনুগ্রহ করে যাচাইকরণের জন্য আপনার লেনদেনের স্ক্রিনশট যুক্ত করুন।",
    errLargeFile: "ফাইল সাইজ খুব বড়। অনুগ্রহ করে ৫ মেগাবাইটের নিচের ছবি সিলেক্ট করুন।",
    errProcessFile: "ছবি প্রসেস করতে ব্যর্থ হয়েছে।",
    errConnectPortal: "সাবমিশন পোর্টালের সাথে সংযোগ স্থাপন করা যাচ্ছে না।",
    presetDefault: "মাঠ পর্যায়ে অনুদানের প্রভাব দেখতে একটি পরিমাণ নির্বাচন করুন।",
    presetLow: "৳{amount} টাকা দিয়ে একটি অসহায় পরিবারকে ১ সপ্তাহের জরুরি খাদ্য সামগ্রী (চাল, ডাল, তেল) দেওয়া সম্ভব।",
    presetMedium: "৳{amount} টাকা দিয়ে কয়েকটি পরিবারের জন্য শীতের কম্বল ও সোয়েটার অথবা ১ বছরের পড়াশোনার বই কেনা সম্ভব।",
    presetHigh: "৳{amount} টাকা দিয়ে গৃহহারা একটি পরিবারের ঘর মেরামতের জন্য মূল সামগ্রী (টিন, সিমেন্টের পিলার) কেনা সম্ভব।",
    presetHuge: "৳{amount} টাকা দিয়ে মাঠ পর্যায়ে একটি পাকা স্যানিটারি টয়লেট বা রি-হ্যাবিলিটেশন ইউনিট নির্মাণ করা সম্ভব।"
  }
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
  const t = locale === "bn" ? localTexts.bn : localTexts.en;
  const isBn = locale === "bn";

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
        setInlineNotice({ kind: "err", msg: data.error || "Submission failed. Please check your entries." });
      }
    } catch {
      setInlineNotice({ kind: "err", msg: t.errConnectPortal });
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      q: isBn ? "অনুদানের সত্যতা কেন ম্যানুয়ালি যাচাই করা হয়?" : "Why is donation verification manual?",
      a: isBn 
        ? "অনুদানের প্রতিটি টাকার শতভাগ সঠিকতা বজায় রাখতে এবং বিভিন্ন পেমেন্ট গেটওয়ের অতিরিক্ত ফি পরিহার করতে আমাদের সহ-প্রতিষ্ঠাতারা সরাসরি ব্যাংক বা ওয়ালেট বিবরণীর সাথে আপনার আইডি মিলিয়ে সত্যতা যাচাই করেন এবং লেজারে যুক্ত করেন।" 
        : "To ensure absolute accuracy and bypass expensive merchant integration fees, our co-founders manually match each submitted Transaction ID against our live wallet/bank statements before approving and publishing to the public ledger."
    },
    {
      q: isBn ? "১০০% প্রশাসনিক খরচ-মুক্ত নীতি কী?" : "What is your 100% donation overhead-free policy?",
      a: isBn 
        ? "উই ডু চ্যারিটি অনুদানের টাকা থেকে কোনো সার্ভার বিল, ব্যাংক থেকে টাকা তোলার ফি, প্রশাসনিক কোনো খরচ বা স্বেচ্ছাসেবকদের যাতায়াত খরচ কাটে না। আপনার দান করা প্রতিটি টাকা সরাসরি নির্মাণ সামগ্রী বা মাঠ পর্যায়ের ত্রাণ সামগ্রী কিনতে ব্যয় করা হয়। যাবতীয় খরচ প্রতিষ্ঠাতারা ব্যক্তিগত পকেট থেকে দেন।" 
        : "We Do Charity does not deduct server bills, bank withdrawal fees, administrative salaries, or travel costs from donations. 100% of every Taka you send goes directly to purchasing supplies and construction labor on the ground."
    },
    {
      q: isBn ? "আমার দেওয়া অনুদান কখন ড্যাশবোর্ডে প্রকাশিত হবে?" : "When will my contribution appear on the public ledger?",
      a: isBn 
        ? "আপনার অনুদানের তথ্য ও স্ক্রিনশট সাবমিট করার পর আমাদের টিম ২-১২ ঘণ্টার মধ্যে তা ব্যাংক স্টেটমেন্টের সাথে যাচাই করে অনুমোদন করে। অনুমোদিত হওয়া মাত্রই আপনার ইমেইলে ভেরিফাইড রসিদ চলে যাবে এবং আমাদের লাইভ লেজার ড্যাশবোর্ডে আপনার নামটি যুক্ত হবে।" 
        : "Once you submit your transaction slip, our team verifies it within 2–12 hours. Upon approval, you will receive a Resend receipt email, and your contribution will instantly light up on our live ledger dashboard."
    }
  ];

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
            <span>100% Direct Disbursement • 0% Admin Fee</span>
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
                              placeholder={isBn ? "আনিসুর রহমান" : "Anisur Rahman"}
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
                            {method === "bank" ? (isBn ? "ব্যাংক" : "Bank") : method}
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
                              aria-label="Copy official wallet number"
                              onClick={() => copyToClipboard("01726021267", "Wallet Number")}
                              className="bg-white dark:bg-black border border-gray-200 dark:border-zinc-700 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors shadow-sm cursor-pointer"
                            >
                              <Clipboard className="h-5 w-5" />
                            </button>
                          </div>
                          <p className="text-xs text-gray-500 leading-relaxed border-t border-gray-200 dark:border-zinc-700 pt-4" dangerouslySetInnerHTML={{
                            __html: t.walletInstructions
                              .replace("{amount}", Number(amount).toLocaleString())
                              .replace("{method}", paymentMethod)
                          }} />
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
                                <button type="button" aria-label="Copy City Bank account number" onClick={() => copyToClipboard("2304640992001", "Account Number")} className="bg-white dark:bg-black border border-gray-200 dark:border-zinc-700 p-1.5 rounded-md hover:bg-gray-50 dark:hover:bg-zinc-800 cursor-pointer"><Clipboard className="h-3 w-3 text-gray-500" /></button>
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
                  100% direct procurement • Campaign #18 Day-1 Ramadan Zakat Rations (Sirajganj)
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
