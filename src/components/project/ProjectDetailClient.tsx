"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowLeft, Calendar, MapPin, Users, Heart, Target, 
  CheckCircle, Quote, FileText, 
  DollarSign, Image as ImageIcon, BookOpen, AlertCircle
} from "lucide-react";
import { Project } from "@/types/project";
import LazyVideo from "@/components/ui/LazyVideo";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

interface DonationItem {
  projectId: string;
  amount: number;
}

const localTexts = {
  en: {
    backToProjects: "Back to Projects",
    alternativeIdentity: "Alternative Identity: ",
    storyTab: "Story & Impact",
    financeTab: "Financial Ledger",
    mediaTab: "Media Gallery",
    noStory: "No HTML story loaded for this campaign.",
    coreNeed: "The Core Need",
    impactCreated: "The Impact Created",
    spotlight: "Beneficiary Spotlight",
    financeTitle: "Financial Ledger & Receipts",
    financeDesc: "Every transaction is transparently detailed below. Zero administrative overhead has been deducted.",
    expenseItem: "Expense Item",
    disbursement: "Disbursement (BDT)",
    totalDisbursed: "Total Disbursed",
    noLedger: "No expense ledger logged for this project.",
    subInitiatives: "Sub-Initiatives",
    target: "Target",
    raised: "Raised",
    familiesServed: "Families Served",
    beneficiaries: "Beneficiaries",
    packageContents: "Package Contents",
    assessmentNote: "Case Assessment Note",
    mediaTitle: "Case Fieldwork Media",
    mediaDesc: "Direct photographic and video documentation collected by our verified volunteers.",
    mediaHash: "Media #",
    noMedia: "No gallery images uploaded for this project.",
    auditTitle: "Audit Verification",
    fundraisingTarget: "Fundraising Target",
    totalDeployments: "Total Deployments",
    beneficiariesAssisted: "Beneficiaries Assisted",
    fieldGeography: "Field Geography",
    timeline: "Case Timeline",
    contextImpact: "Context Impact Estimate",
    calcDesc: "Check the estimated outcome equivalents that a contribution of this size yields in the field.",
    contributionSize: "Contribution Size",
    equivalentOutcome: "Equivalent Outcome",
    btnGeneral: "Make a General Donation"
  },
  bn: {
    backToProjects: "প্রকল্পসমূহে ফিরে যান",
    alternativeIdentity: "বিকল্প পরিচিতি: ",
    storyTab: "ঘটনা ও মাঠ পর্যায়ের প্রভাব",
    financeTab: "আর্থিক হিসাব-নিকাশ",
    mediaTab: "মিডিয়া গ্যালারি",
    noStory: "এই ক্যাম্পেইনের জন্য কোনো বিস্তারিত ঘটনা পাওয়া যায়নি।",
    coreNeed: "মূল প্রয়োজনীয়তা",
    impactCreated: "বাস্তবায়িত প্রভাব",
    spotlight: "উপকারভোগীর বক্তব্য",
    financeTitle: "আর্থিক লেজার ও রসিদ",
    financeDesc: "প্রতিটি লেনদেনের হিসাব নিচে স্বচ্ছভাবে দেওয়া হলো। কোনো পরিচালনা ব্যয় কাটা হয়নি।",
    expenseItem: "খরচের খাত",
    disbursement: "বিতরণ (টাকা)",
    totalDisbursed: "সর্বমোট ব্যয়",
    noLedger: "এই প্রকল্পের জন্য কোনো খরচের লেজার পাওয়া যায়নি।",
    subInitiatives: "উপ-উদ্যোগসমূহ",
    target: "লক্ষ্যমাত্রা",
    raised: "সংগৃহীত",
    familiesServed: "উপকারভোগী পরিবার",
    beneficiaries: "সুবিধাভোগী",
    packageContents: "প্যাকেজের উপাদানসমূহ",
    assessmentNote: "কেস মূল্যায়ন নোট",
    mediaTitle: "মাঠ পর্যায়ের চিত্রসমূহ",
    mediaDesc: "আমাদের ভেরিফাইড স্বেচ্ছাসেবকদের দ্বারা সরাসরি সংগৃহীত ছবি ও ভিডিও প্রমাণাদি।",
    mediaHash: "মিডিয়া #",
    noMedia: "এই প্রকল্পের জন্য কোনো গ্যালারি ছবি আপলোড করা হয়নি।",
    auditTitle: "অডিট ও যাচাইকরণ",
    fundraisingTarget: "তহবিল লক্ষ্যমাত্রা",
    totalDeployments: "সর্বমোট সাহায্য বিতরণ",
    beneficiariesAssisted: "সহায়তাপ্রাপ্ত ব্যক্তি",
    fieldGeography: "মাঠ পর্যায়ের এলাকা",
    timeline: "সময়কাল",
    contextImpact: "অনুদানের প্রভাব অনুমান",
    calcDesc: "উক্ত পরিমাণ অনুদান মাঠ পর্যায়ে কী ধরণের বাস্তব প্রভাব রাখছে তা অনুমান করুন।",
    contributionSize: "অনুদানের পরিমাণ",
    equivalentOutcome: "সমতুল্য বাস্তব প্রভাব",
    btnGeneral: "সাধারণ অনুদান দিন"
  }
};

export default function ProjectDetailClient({ project: initialProject }: { project: Project }) {
  const { language, translateObject } = useLanguage();
  const t = localTexts[language];

  const [currentProject, setCurrentProject] = useState<Project>(initialProject);
  const [activeTab, setActiveTab] = useState<"story" | "finance" | "media">("story");
  const [readProgress, setReadProgress] = useState(0);
  const [calcAmount, setCalcAmount] = useState(2500);
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchProjectDonations = async () => {
      let approvedSum = 0;
      try {
        const res = await fetch("/api/donations/submit");
        if (res.ok) {
          const data = await res.json();
          const approvedList: DonationItem[] = data.donations || [];
          const matching = approvedList.filter((d: DonationItem) => d.projectId === initialProject.id);
          approvedSum = matching.reduce((acc: number, d: DonationItem) => acc + d.amount, 0);
        }
      } catch (err) {
        console.error("Failed loading approved project donations:", err);
      }

      // Check if we also have local pending items in localStorage for this browser
      let pendingSum = 0;
      const stored = localStorage.getItem("wdc_donations");
      if (stored) {
        try {
          const localList: DonationItem[] = JSON.parse(stored);
          const matchingLocal = localList.filter((d: DonationItem) => d.projectId === initialProject.id);
          matchingLocal.forEach((local: DonationItem) => {
            pendingSum += local.amount;
          });
        } catch (e) {
          console.error(e);
        }
      }

      const totalNewDonations = approvedSum + pendingSum;
      if (totalNewDonations > 0) {
        setCurrentProject({
          ...initialProject,
          raised_bdt: (initialProject.raised_bdt || 0) + totalNewDonations,
          spent_bdt: (initialProject.spent_bdt || 0) + totalNewDonations
        });
      }
    };

    fetchProjectDonations();
  }, [initialProject]);

  // Translate project dynamically matching active language context
  const project = translateObject(currentProject);

  // Calculate reading progress
  useEffect(() => {
    const handleScroll = () => {
      if (!storyRef.current) return;
      const element = storyRef.current;
      const totalHeight = element.clientHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const scrolled = window.scrollY - element.offsetTop;
      const progress = Math.min(Math.max((scrolled / totalHeight) * 100, 0), 100);
      setReadProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getHeroMedia = (p: Project) => {
    if (!p.images || p.images.length === 0) return null;
    const video = p.images.find(img => img.match(/\.(mp4|mov)$/i));
    if (video) return video;
    return p.images[0];
  };

  const heroImage = getHeroMedia(project);

  // Context-aware impact generator for the project calculator
  const getContextImpact = (amount: number) => {
    const nameLower = project.name.toLowerCase();
    const isBn = language === "bn";
    
    if (nameLower.includes("winter") || nameLower.includes("শীত")) {
      const items = Math.floor(amount / 500);
      return isBn 
        ? `মাঠ পর্যায়ে প্রায় ${items}টি কম্বল অথবা শীতবস্ত্রের প্যাকেজ বিতরণ করা সম্ভব।`
        : `Supports approximately ${items} warm blankets or winter clothing packages.`;
    } else if (nameLower.includes("ramadan") || nameLower.includes("eid") || nameLower.includes("রমজান") || nameLower.includes("ঈদ")) {
      const meals = Math.floor(amount / 150);
      return isBn 
        ? `প্রায় ${meals}টি পরিবারের সেহরি/ইফতার বা উৎসবের খাবারের খরচ মেটানো সম্ভব।`
        : `Funds approximately ${meals} dry food ration kits or holiday meals.`;
    } else if (nameLower.includes("school") || nameLower.includes("madrasa") || nameLower.includes("student") || nameLower.includes("মাদ্রাসা") || nameLower.includes("ছাত্র") || nameLower.includes("শিক্ষক")) {
      return isBn
        ? `মাদ্রাসার শিক্ষার্থীদের জন্য বই, ডেক্স, পড়ার টেবিল বা রিচার্জেবল লাইটের ব্যবস্থা করা সম্ভব।`
        : `Secures educational materials, classroom lighting, or textbooks for local pupils.`;
    } else if (nameLower.includes("toilet") || nameLower.includes("sanitary") || nameLower.includes("house") || nameLower.includes("repair") || nameLower.includes("টয়লেট") || nameLower.includes("ঘর") || nameLower.includes("মেরামত")) {
      const raised = Number(project.raised_bdt) || 1;
      const percent = Math.min(Math.floor((amount / raised) * 100), 100);
      return isBn
        ? `নির্মাণ সামগ্রীর (সিমেন্ট রিং স্ল্যাব, টিন, কাঠ, বাঁশ) প্রায় ${percent > 0 ? percent : "<1"}% খরচ বহন করা সম্ভব।`
        : `Contributes approximately ${percent > 0 ? percent : "<1"}% of the raw construction materials (cement, tin sheets, bamboo poles).`;
    }
    return isBn
      ? `উক্ত অর্থের ১০০% সরাসরি সুবিধাভোগীদের পুনর্বাসন বা মাঠ পর্যায়ের সামগ্রী ক্রয়ে ব্যয় করা হবে।`
      : `Deploys 100% of the funds to support community materials and direct field relief.`;
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black font-sans">
      {/* Interactive Top Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-black via-gray-600 to-black dark:from-white dark:via-gray-400 dark:to-white transition-all duration-100"
        style={{ width: `${readProgress}%` }}
      />

      {/* Hero Header */}
      <section className="relative w-full h-[60vh] min-h-[450px] flex items-end pb-12 bg-black text-white">
        {heroImage && (
          heroImage.match(/\.(mp4|mov)$/i) ? (
            <LazyVideo 
              src={heroImage}
              className="absolute inset-0 z-0 w-full h-full object-cover opacity-40 grayscale"
            />
          ) : (
            <Image 
              src={heroImage} 
              alt={project.name}
              fill
              priority
              className="absolute inset-0 z-0 object-cover opacity-50 grayscale"
            />
          )
        )}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/80 to-transparent" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 container mx-auto px-4 max-w-6xl"
        >
          <Link href="/projects" className="inline-flex items-center text-gray-300 hover:text-white mb-6 transition-colors font-semibold tracking-wide group">
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" /> {t.backToProjects}
          </Link>
          <div>
            <span className={`inline-block px-3.5 py-1 text-xs font-bold uppercase tracking-widest rounded-full mb-4 border ${
              project.status.includes("COMPLETED") 
                ? "bg-green-500/10 text-green-400 border-green-500/20" 
                : "bg-amber-500/10 text-amber-400 border-amber-500/20"
            }`}>
              {project.status}
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl mb-4 leading-tight">
              {project.name}
            </h1>
            {project.alias && (
              <p className="text-lg text-gray-400 font-medium tracking-wide">
                {t.alternativeIdentity} <span className="text-gray-300">{project.alias}</span>
              </p>
            )}
          </div>
        </motion.div>
      </section>

      {/* Interactive Tabs Segment Selector */}
      <section className="sticky top-16 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex space-x-8 h-16 items-center">
            <button
              onClick={() => setActiveTab("story")}
              className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider border-b-2 h-full transition-all ${
                activeTab === "story" 
                  ? "border-black text-black dark:border-white dark:text-white" 
                  : "border-transparent text-gray-500 hover:text-black dark:hover:text-white"
              }`}
            >
              <FileText className="h-4 w-4" /> {t.storyTab}
            </button>
            <button
              onClick={() => setActiveTab("finance")}
              className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider border-b-2 h-full transition-all ${
                activeTab === "finance" 
                  ? "border-black text-black dark:border-white dark:text-white" 
                  : "border-transparent text-gray-500 hover:text-black dark:hover:text-white"
              }`}
            >
              <DollarSign className="h-4 w-4" /> {t.financeTab}
            </button>
            <button
              onClick={() => setActiveTab("media")}
              className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider border-b-2 h-full transition-all ${
                activeTab === "media" 
                  ? "border-black text-black dark:border-white dark:text-white" 
                  : "border-transparent text-gray-500 hover:text-black dark:hover:text-white"
              }`}
            >
              <ImageIcon className="h-4 w-4" /> {t.mediaTab} ({project.images?.length || 0})
            </button>
          </div>
        </div>
      </section>

      {/* Main Grid Content */}
      <section className="py-16 px-4" ref={storyRef}>
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Content Area */}
            <div className="lg:w-2/3">
              <AnimatePresence mode="wait">
              {/* TAB 1: STORY & OUTCOMES */}
              {activeTab === "story" && (
                <motion.div 
                  key="story"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-12"
                >
                  {/* Detailed HTML Story */}
                  {project.full_story_html ? (
                    <div 
                      className="prose prose-lg dark:prose-invert max-w-none text-gray-800 dark:text-gray-200 font-sans leading-relaxed
                                 prose-h2:text-2xl prose-h2:font-extrabold prose-h2:tracking-tight prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-b prose-h2:border-gray-200 dark:prose-h2:border-gray-800 prose-h2:pb-2
                                 prose-p:mb-6 prose-p:leading-relaxed prose-strong:font-extrabold prose-strong:text-black dark:prose-strong:text-white"
                      dangerouslySetInnerHTML={{ __html: project.full_story_html }}
                    />
                  ) : (
                    <div className="p-8 border border-dashed border-gray-200 dark:border-gray-800 rounded-3xl text-center text-gray-500">
                      {t.noStory}
                    </div>
                  )}

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                    {project.need && (
                      <div className="p-8 bg-red-50/50 dark:bg-red-950/10 border border-red-100 dark:border-red-950/20 rounded-3xl">
                        <h4 className="text-lg font-bold text-red-600 dark:text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                          <Target className="h-5 w-5" /> {t.coreNeed}
                        </h4>
                        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                          {project.need}
                        </p>
                      </div>
                    )}

                    {project.outcome && (
                      <div className="p-8 bg-green-50/50 dark:bg-green-950/10 border border-green-100 dark:border-green-950/20 rounded-3xl">
                        <h4 className="text-lg font-bold text-green-600 dark:text-green-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                          <CheckCircle className="h-5 w-5" /> {t.impactCreated}
                        </h4>
                        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                          {project.outcome}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Beneficiary Spotlight Slider / Card */}
                  {project.stories && project.stories.length > 0 && (
                    <div className="bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 p-8 md:p-10 rounded-3xl relative overflow-hidden">
                      <Quote className="absolute right-6 top-6 h-24 w-24 text-gray-200/50 dark:text-gray-800/10 pointer-events-none" />
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">
                        {t.spotlight}
                      </h4>
                      {project.stories.map((story, idx) => (
                        <div key={idx} className="space-y-4">
                          <p className="text-lg md:text-xl font-medium leading-relaxed italic text-gray-800 dark:text-gray-200">
                            &ldquo;{story.story}&rdquo;
                          </p>
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-6 bg-black dark:bg-white rounded-full" />
                            <p className="font-bold uppercase tracking-widest text-xs">
                              {story.name_alias} <span className="text-gray-400 font-normal">({story.type})</span>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 2: FINANCIAL LEDGER */}
              {activeTab === "finance" && (
                <motion.div 
                  key="finance"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-12"
                >
                  <div>
                    <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">{t.financeTitle}</h3>
                    <p className="text-gray-500 text-sm mb-6">
                      {t.financeDesc}
                    </p>

                    {project.expense_breakdown && Object.keys(project.expense_breakdown).length > 0 ? (
                      <div className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                              <th className="p-4 font-bold uppercase tracking-wider text-xs text-gray-500">{t.expenseItem}</th>
                              <th className="p-4 font-bold uppercase tracking-wider text-xs text-gray-500 text-right">{t.disbursement}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {Object.entries(project.expense_breakdown).map(([item, cost], idx) => (
                              <tr key={idx} className="border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                                <td className="p-4 font-semibold text-gray-700 dark:text-gray-300 capitalize text-sm">
                                  {item.replace(/_/g, ' ')}
                                </td>
                                <td className="p-4 text-right font-mono font-bold text-gray-900 dark:text-gray-100 text-sm">
                                  ৳{typeof cost === 'number' ? cost.toLocaleString() : cost}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                          {project.spent_bdt && (
                            <tfoot className="bg-gray-50 dark:bg-gray-900 border-t-2 border-gray-200 dark:border-gray-800">
                              <tr>
                                <td className="p-4 font-bold uppercase tracking-wider text-sm">{t.totalDisbursed}</td>
                                <td className="p-4 text-right font-mono font-black text-lg text-black dark:text-white">
                                  ৳{project.spent_bdt.toLocaleString()}
                                </td>
                              </tr>
                            </tfoot>
                          )}
                        </table>
                      </div>
                    ) : (
                      <div className="p-8 border border-dashed border-gray-200 dark:border-gray-800 rounded-3xl text-center text-gray-500">
                        {t.noLedger}
                      </div>
                    )}
                  </div>

                  {/* Sub Initiatives */}
                  {project.sub_projects && Object.keys(project.sub_projects).length > 0 && (
                    <div>
                      <h3 className="text-2xl font-bold uppercase tracking-tight mb-6">{t.subInitiatives}</h3>
                      <div className="grid gap-6">
                        {Object.entries(project.sub_projects).map(([key, sub], idx) => (
                          <div key={idx} className="p-6 border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-900/20">
                            <h4 className="text-lg font-bold mb-4 capitalize">{key.replace(/_/g, ' ')}</h4>
                            <div className="grid sm:grid-cols-2 gap-4 text-xs">
                              {sub.target_bdt && <div><span className="text-gray-500 block uppercase tracking-wider font-semibold mb-1">{t.target}</span><span className="font-mono font-bold text-sm">৳{sub.target_bdt.toLocaleString()}</span></div>}
                              {sub.raised_bdt && <div><span className="text-gray-500 block uppercase tracking-wider font-semibold mb-1">{t.raised}</span><span className="font-mono font-bold text-sm">৳{sub.raised_bdt.toLocaleString()}</span></div>}
                              {sub.families_served && <div><span className="text-gray-500 block uppercase tracking-wider font-semibold mb-1">{t.familiesServed}</span><span className="font-bold">{sub.families_served}</span></div>}
                              {sub.beneficiaries && <div><span className="text-gray-500 block uppercase tracking-wider font-semibold mb-1">{t.beneficiaries}</span><span className="font-bold">{sub.beneficiaries}</span></div>}
                            </div>
                            {sub.package_contents && sub.package_contents.length > 0 && (
                              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                                <span className="text-gray-500 block uppercase tracking-wider text-[10px] font-bold mb-2">{t.packageContents}</span>
                                <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 text-xs space-y-1">
                                  {sub.package_contents.map((item, i) => <li key={i}>{item}</li>)}
                                </ul>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Project Notes Banner */}
                  {project.notes && (
                    <div className="p-6 bg-amber-50/50 dark:bg-amber-950/10 border-l-4 border-amber-500 rounded-r-2xl flex gap-4 items-start">
                      <AlertCircle className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-amber-800 dark:text-amber-500 mb-1 text-sm">
                          {t.assessmentNote}
                        </h4>
                        <p className="text-amber-950 dark:text-gray-400 text-sm leading-relaxed">
                          {project.notes}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 3: MEDIA GALLERY */}
              {activeTab === "media" && (
                <motion.div
                  key="media"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">{t.mediaTitle}</h3>
                  <p className="text-gray-500 text-sm mb-8">
                    {t.mediaDesc}
                  </p>

                  {project.images && project.images.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {project.images.map((img, idx) => (
                        <div 
                          key={idx} 
                          className="relative aspect-video rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 group shadow-sm"
                        >
                          {img.match(/\.(mp4|mov)$/i) ? (
                            <LazyVideo 
                              src={img} 
                              controls 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            />
                          ) : (
                            <Image 
                              src={img} 
                              alt={`${project.name} - Case Documentation ${idx + 1}`} 
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-500" 
                            />
                          )}
                          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                            {t.mediaHash}{idx + 1}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-16 border border-dashed border-gray-200 dark:border-gray-800 rounded-3xl text-center text-gray-400">
                      <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-30" />
                      <p>{t.noMedia}</p>
                    </div>
                  )}
                </motion.div>
              )}
              </AnimatePresence>
            </div>

            {/* Right Facts & Interactive Calculator Sidebar */}
            <div className="lg:w-1/3">
              <div className="space-y-8 sticky top-24">
                
                {/* Project Facts Card */}
                <div className="bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 p-8 rounded-3xl shadow-sm">
                  <h3 className="text-lg font-bold uppercase tracking-wide mb-6 border-b pb-4 border-gray-200 dark:border-gray-800">
                    {t.auditTitle}
                  </h3>
                  
                  <ul className="space-y-6">
                    {project.target_bdt && (
                      <li className="flex items-start">
                        <Target className="h-5 w-5 mr-4 text-gray-400 mt-1" />
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{t.fundraisingTarget}</p>
                          <p className="text-lg font-mono font-bold">৳{project.target_bdt.toLocaleString()}</p>
                        </div>
                      </li>
                    )}
                    {project.raised_bdt && (
                      <li className="flex items-start">
                        <Heart className="h-5 w-5 mr-4 text-green-500 mt-1" />
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{t.totalDeployments}</p>
                          <p className="text-lg font-mono font-bold text-green-600 dark:text-green-400">৳{project.raised_bdt.toLocaleString()}</p>
                        </div>
                      </li>
                    )}
                    {project.beneficiaries && (
                      <li className="flex items-start">
                        <Users className="h-5 w-5 mr-4 text-gray-400 mt-1" />
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{t.beneficiariesAssisted}</p>
                          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                            {project.beneficiary_count ? `${project.beneficiary_count} — ` : ''}{project.beneficiaries}
                          </p>
                        </div>
                      </li>
                    )}
                    {project.geography && (
                      <li className="flex items-start">
                        <MapPin className="h-5 w-5 mr-4 text-gray-400 mt-1" />
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{t.fieldGeography}</p>
                          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{project.geography}</p>
                        </div>
                      </li>
                    )}
                    {project.date_range && (
                      <li className="flex items-start">
                        <Calendar className="h-5 w-5 mr-4 text-gray-400 mt-1" />
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{t.timeline}</p>
                          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{project.date_range}</p>
                        </div>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Context-aware Interactive Donation Slider Card */}
                <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 p-8 rounded-3xl shadow-lg">
                  <h4 className="text-md font-bold uppercase tracking-wide mb-4 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-black dark:text-white" /> {t.contextImpact}
                  </h4>
                  <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                    {t.calcDesc}
                  </p>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between font-bold text-sm mb-2">
                        <span className="text-gray-400">{t.contributionSize}</span>
                        <span>৳{calcAmount.toLocaleString()} BDT</span>
                      </div>
                      <input
                        type="range"
                        min="500"
                        max="20000"
                        step="500"
                        value={calcAmount}
                        onChange={(e) => setCalcAmount(Number(e.target.value))}
                        className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-black dark:accent-white"
                      />
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-900">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400 block mb-1">{t.equivalentOutcome}</span>
                      <p className="text-xs text-gray-700 dark:text-gray-300 font-semibold leading-relaxed">
                        {getContextImpact(calcAmount)}
                      </p>
                    </div>

                    <Link 
                      href="/donate"
                      className="block w-full bg-black text-white dark:bg-white dark:text-black py-3 rounded-xl text-center font-bold text-xs hover:opacity-90 transition-opacity"
                    >
                      {t.btnGeneral}
                    </Link>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
