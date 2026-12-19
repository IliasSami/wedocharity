"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Heart,
  Target,
  CheckCircle,
  FileText,
  DollarSign,
  Image as ImageIcon,
  BookOpen,
  AlertCircle,
  Layers,
} from "lucide-react";
import { Project } from "@/types/project";
import LazyVideo from "@/components/ui/LazyVideo";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

interface DonationItem {
  projectId: string;
  amount: number;
}

const localTexts = {
  en: {
    backToProjects: "All Verified Campaigns",
    alternativeIdentity: "Beneficiary Alias: ",
    allTab: "Full Audit View",
    storyTab: "Story & Outcomes",
    financeTab: "Financial Ledger",
    mediaTab: "Field Media",
    coreNeed: "Verified Field Need",
    impactCreated: "Audited Outcome",
    spotlight: "Beneficiary Case Record",
    financeTitle: "Itemized Financial Ledger",
    financeDesc:
      "Every Taka disbursed is reconciled below. Zero administrative or gateway overhead was deducted.",
    expenseItem: "Line Item",
    disbursement: "Disbursed (BDT)",
    totalDisbursed: "Total Disbursed",
    subInitiatives: "Campaign Sub-Allocations",
    target: "Target",
    raised: "Raised",
    familiesServed: "Families Served",
    beneficiaries: "Beneficiaries",
    packageContents: "Verified Package Contents",
    assessmentNote: "Field Coordinator Note",
    mediaTitle: "On-Ground Photographic & Video Evidence",
    mediaDesc:
      "Authentic field records documented by regional coordinators under our Dignity Charter.",
    mediaHash: "Record #",
    auditTitle: "Campaign Audit Summary",
    fundraisingTarget: "Initial Target",
    totalDeployments: "Verified Raised",
    beneficiariesAssisted: "Beneficiaries Reached",
    fieldGeography: "Operations Geography",
    timeline: "Execution Window",
    contextImpact: "Field Purchasing Power Simulator",
    calcDesc:
      "Adjust the slider to inspect what an equivalent 100% direct contribution funds on the ground.",
    contributionSize: "Contribution Size",
    equivalentOutcome: "Field Equivalent",
    btnGeneral: "Contribute 100% Directly",
  },
  bn: {
    backToProjects: "সকল যাচাইকৃত প্রকল্প",
    alternativeIdentity: "বিকল্প নাম: ",
    allTab: "সম্পূর্ণ অডিট ভিউ",
    storyTab: "বিবরণ ও ফলাফল",
    financeTab: "আর্থিক হিসাব",
    mediaTab: "মাঠ পর্যায়ের চিত্র",
    coreNeed: "মূল প্রয়োজনীয়তা",
    impactCreated: "বাস্তবায়িত ফলাফল",
    spotlight: "কেস বিবরণী",
    financeTitle: "বিস্তারিত আর্থিক লেজার",
    financeDesc:
      "প্রতিটি টাকার হিসাব নিচে স্বচ্ছভাবে দেওয়া হলো। কোনো পরিচালনা ব্যয় কাটা হয়নি।",
    expenseItem: "খরচের খাত",
    disbursement: "বিতরণ (টাকা)",
    totalDisbursed: "সর্বমোট ব্যয়",
    subInitiatives: "উপ-উদ্যোগসমূহ",
    target: "লক্ষ্যমাত্রা",
    raised: "সংগৃহীত",
    familiesServed: "উপকারভোগী পরিবার",
    beneficiaries: "সুবিধাভোগী",
    packageContents: "প্যাকেজের উপাদানসমূহ",
    assessmentNote: "মাঠ সমন্বয়কারীর নোট",
    mediaTitle: "মাঠ পর্যায়ের প্রমাণাদি",
    mediaDesc: "আমাদের আঞ্চলিক স্বেচ্ছাসেবকদের দ্বারা সংগৃহীত বাস্তব ছবি ও ভিডিও।",
    mediaHash: "রেকর্ড #",
    auditTitle: "অডিট সারসংক্ষেপ",
    fundraisingTarget: "লক্ষ্যমাত্রা",
    totalDeployments: "মোট সংগৃহীত",
    beneficiariesAssisted: "সহায়তাপ্রাপ্ত ব্যক্তি",
    fieldGeography: "এলাকা",
    timeline: "সময়কাল",
    contextImpact: "মাঠ পর্যায়ের ক্রয়ক্ষমতা",
    calcDesc: "সমপরিমাণ ১০০% সরাসরি অনুদান মাঠ পর্যায়ে কী প্রভাব ফেলে তা দেখুন।",
    contributionSize: "অনুদানের পরিমাণ",
    equivalentOutcome: "সমতুল্য প্রভাব",
    btnGeneral: "১০০% সরাসরি অনুদান দিন",
  },
  ar: {
    backToProjects: "جميع الحملات الموثقة",
    alternativeIdentity: "الاسم المستعار: ",
    allTab: "العرض الكامل للتدقيق",
    storyTab: "القصة والنتائج",
    financeTab: "السجل المالي",
    mediaTab: "التوثيق الميداني",
    coreNeed: "الاحتياج الميداني الموثق",
    impactCreated: "النتيجة المدققة",
    spotlight: "ملف الحالة المستفيدة",
    financeTitle: "السجل المالي التفصيلي",
    financeDesc: "كل تاكا مصروفة موثقة أدناه بدون أي خصم إداري أو رسوم بوابات دفع.",
    expenseItem: "البند",
    disbursement: "المصروف (تاكا)",
    totalDisbursed: "إجمالي المصروف",
    subInitiatives: "التخصيصات الفرعية للحملة",
    target: "المستهدف",
    raised: "المجموع",
    familiesServed: "الأسر المستفيدة",
    beneficiaries: "المستفيدون",
    packageContents: "محتويات الحزمة الموثقة",
    assessmentNote: "ملاحظة المنسق الميداني",
    mediaTitle: "التوثيق المرئي الميداني بالصور والفيديو",
    mediaDesc: "سجلات ميدانية حقيقية موثقة وفق ميثاق كرامة المستفيدين.",
    mediaHash: "سجل #",
    auditTitle: "ملخص تدقيق الحملة",
    fundraisingTarget: "الهدف الأولي",
    totalDeployments: "المبلغ الموثق",
    beneficiariesAssisted: "المستفيدون",
    fieldGeography: "نطاق العمليات",
    timeline: "فترة التنفيذ",
    contextImpact: "محاكي القوة الشرائية الميدانية",
    calcDesc: "حرك المؤشر لمعرفة ما يحققه التبرع المباشر بنسبة 100% على أرض الواقع.",
    contributionSize: "قيمة المساهمة",
    equivalentOutcome: "الأثر الميداني المكافئ",
    btnGeneral: "ساهم بنسبة 100% مباشرة",
  },
} as const;

export default function ProjectDetailClient({
  project: initialProject,
  locale = "en",
  donateLabel,
}: {
  project: Project;
  locale?: LocaleCode;
  donateLabel?: string;
}) {
  const t =
    locale === "bn"
      ? localTexts.bn
      : locale === "ar"
      ? localTexts.ar
      : localTexts.en;

  const [currentProject, setCurrentProject] = useState<Project>(initialProject);
  // Default to "all" so 100% of Story, Financial Ledger, Sub-Projects, and Media are present in SSR HTML!
  const [activeTab, setActiveTab] = useState<"all" | "story" | "finance" | "media">("all");
  const [readProgress, setReadProgress] = useState(0);
  const [calcAmount, setCalcAmount] = useState(3350);
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (String(initialProject.status || "").toUpperCase().includes("COMPLETED")) {
      setCurrentProject(initialProject);
      return;
    }
    const fetchProjectDonations = async () => {
      let approvedSum = 0;
      try {
        const res = await fetch("/api/donations/submit");
        if (res.ok) {
          const data = await res.json();
          const approvedList: DonationItem[] = data.donations || [];
          const matching = approvedList.filter(
            (d: DonationItem) => d.projectId === initialProject.id
          );
          approvedSum = matching.reduce((acc: number, d: DonationItem) => acc + d.amount, 0);
        }
      } catch (err) {
        console.error("Failed loading approved project donations:", err);
      }

      if (approvedSum > 0) {
        setCurrentProject({
          ...initialProject,
          raised_bdt: (initialProject.raised_bdt || 0) + approvedSum,
        });
      }
    };

    fetchProjectDonations();
  }, [initialProject]);

  const project = currentProject;

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      if (!storyRef.current) return;
      const element = storyRef.current;
      const totalHeight = element.clientHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const scrolled = window.scrollY - element.offsetTop;
      const progress = Math.min(Math.max((scrolled / totalHeight) * 100, 0), 100);
      setReadProgress(progress);
    };
    const handleScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const heroPhoto =
    project.images?.find((img: string) => !/\.(mp4|mov)$/i.test(img)) ||
    project.images?.[0] ||
    null;

  const getContextImpact = (amount: number) => {
    const nameLower = `${project.id} ${project.name}`.toLowerCase();
    const isBn = locale === "bn";

    if (nameLower.includes("winter") || nameLower.includes("শীত")) {
      const items = Math.max(1, Math.floor(amount / 556));
      return isBn
        ? `প্রায় ${items}টি উচ্চ-জিএসএম কম্বল বা শীতবস্ত্র প্যাকেজ বিতরণ করা সম্ভব।`
        : `Funds approximately ${items} high-GSM winter thermal packages (@ ৳556 audited benchmark).`;
    } else if (
      nameLower.includes("ramadan") ||
      nameLower.includes("eid") ||
      nameLower.includes("রমজান") ||
      nameLower.includes("ঈদ")
    ) {
      const packs = (amount / 980).toFixed(1);
      return isBn
        ? `প্রায় ${packs}টি পরিবারের পূর্ণাঙ্গ ইফতার/রমজান রেশন প্যাকেজ নিশ্চিত করে।`
        : `Provides ${packs} wholesale family staple & hydration rations (@ ৳980 audited unit cost).`;
    } else if (
      nameLower.includes("madrasa") ||
      nameLower.includes("enrollment") ||
      nameLower.includes("মাদ্রাসা")
    ) {
      const bulbs = Math.max(1, Math.floor(amount / 600));
      return isBn
        ? `মাদ্রাসার শিক্ষার্থীদের জন্য প্রায় ${bulbs}টি রিচার্জেবল ব্যাকআপ এলইডি লাইট বা শিক্ষা উপকরণ নিশ্চিত করে।`
        : `Equips rural study halls with ${bulbs} rechargeable backup LED units or direct student fee coverage.`;
    }
    const raised = Number(project.raised_bdt) || 25000;
    const percent = Math.min(Math.round((amount / raised) * 100), 100);
    return isBn
      ? `এই মানের একটি সম্পূর্ণ গ্রামীণ গৃহ বা স্যানিটেশন প্রকল্পের প্রায় ${Math.max(1, percent)}% উপকরণ ব্যয় বহন করে।`
      : `Covers ${Math.max(1, percent)}% of a comparable rural shelter or concrete ring-slab sanitation build at 0% overhead.`;
  };

  return (
    <div className="pt-24 sm:pt-32 pb-16">
      {/* Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-[var(--accent-emerald)] origin-left rtl:origin-right transition-transform duration-150"
        style={{ transform: `scaleX(${readProgress / 100})` }}
      />

      {/* Spatial Campaign Header */}
      <section className="px-6 pb-10">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="space-y-4 max-w-4xl">
            <Link
              href={localizeHref("/projects", locale)}
              className="inline-flex items-center gap-1.5 caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.backToProjects}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] caption-4 font-mono">
                CAMPAIGN #{project.project_number} • {project.status}
              </span>
              <span className="caption-3 font-mono text-[var(--ink-tertiary)]">
                {project.geography} • {project.date_range}
              </span>
            </div>

            <h1 className="heading-1 text-[var(--ink-primary)]">{project.name}</h1>

            {project.alias && (
              <p className="body-3 text-[var(--ink-secondary)]">
                {t.alternativeIdentity}
                <strong className="text-[var(--ink-primary)]">{project.alias}</strong>
              </p>
            )}
          </div>

          {heroPhoto && (
            <figure className="surface-card rounded-3xl p-2">
              <div className="relative h-72 sm:h-[440px] w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                {/\.(mp4|mov)$/i.test(heroPhoto) ? (
                  <LazyVideo
                    src={heroPhoto}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src={heroPhoto}
                    alt={project.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 1120px"
                    className="object-cover"
                  />
                )}
              </div>
              <figcaption className="px-4 py-2.5 caption-4 text-[var(--ink-tertiary)] flex flex-wrap items-center justify-between gap-2">
                <span>
                  Verified Campaign #{project.project_number} Documentation • {project.geography}
                </span>
                <span className="font-mono text-[var(--accent-emerald)]">
                  100% DIRECT DISBURSEMENT • 0% ADMIN DEDUCTION
                </span>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* Sticky Filter Bar (Defaults to Full Audit so 100% of DOM is SSR-rendered!) */}
      <section className="sticky top-16 z-30 bg-[var(--surface-canvas)]/85 backdrop-blur-xl border-y border-[var(--border-subtle)] px-6">
        <div className="mx-auto max-w-6xl py-2.5 flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: t.allTab, icon: Layers },
              { id: "story", label: t.storyTab, icon: FileText },
              { id: "finance", label: t.financeTab, icon: DollarSign },
              {
                id: "media",
                label: `${t.mediaTab} (${project.images?.length || 0})`,
                icon: ImageIcon,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full caption-3 inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--ink-primary)] text-[var(--surface-canvas)]"
                    : "bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Two-Column Body */}
      <section className="py-12 px-6" ref={storyRef}>
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-12">
            {/* SECTION 1: STORY & OUTCOMES */}
            {(activeTab === "all" || activeTab === "story") && (
              <div className="space-y-8">
                {(project.need || project.outcome) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.need && (
                      <div className="surface-card rounded-3xl p-6 space-y-2.5">
                        <h2 className="caption-3 uppercase tracking-wider text-[var(--ink-secondary)] flex items-center gap-2">
                          <Target className="h-4 w-4 text-[var(--accent-emerald)]" />
                          <span>{t.coreNeed}</span>
                        </h2>
                        <p className="body-6 text-[var(--ink-primary)]">{project.need}</p>
                      </div>
                    )}

                    {project.outcome && (
                      <div className="surface-card rounded-3xl p-6 space-y-2.5 border-s-4 border-s-[var(--accent-emerald)]">
                        <h2 className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          <span>{t.impactCreated}</span>
                        </h2>
                        <p className="body-6 text-[var(--ink-primary)]">{project.outcome}</p>
                      </div>
                    )}
                  </div>
                )}

                {typeof project.full_story_html === "string" && project.full_story_html.length > 0 && (
                  <div
                    className="surface-card rounded-3xl p-6 sm:p-8 wdc-prose max-w-none text-[var(--ink-secondary)]"
                    dangerouslySetInnerHTML={{ __html: project.full_story_html }}
                  />
                )}

                {project.stories && project.stories.length > 0 && (
                  <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
                    <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)] block">
                      {t.spotlight}
                    </span>
                    {project.stories.map((story: any, idx: number) => (
                      <div
                        key={idx}
                        className="space-y-2 pb-4 last:pb-0 border-b last:border-b-0 border-[var(--border-subtle)]"
                      >
                        <p className="body-2 text-[var(--ink-primary)]">
                          &ldquo;{story.story}&rdquo;
                        </p>
                        <p className="caption-3 font-mono text-[var(--ink-tertiary)]">
                          {story.name_alias} ({story.type})
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SECTION 2: ITEMIZED FINANCIAL LEDGER & SUB-PROJECTS */}
            {(activeTab === "all" || activeTab === "finance") && (
              <div className="space-y-8">
                <div className="surface-card rounded-3xl overflow-hidden">
                  <div className="p-6 border-b border-[var(--border-subtle)] space-y-1">
                    <h2 className="title-1 text-[var(--ink-primary)]">{t.financeTitle}</h2>
                    <p className="caption-2 text-[var(--ink-secondary)]">{t.financeDesc}</p>
                  </div>

                  {project.expense_breakdown &&
                  Object.keys(project.expense_breakdown).length > 0 ? (
                    <table className="w-full text-start border-collapse">
                      <thead>
                        <tr className="bg-[var(--surface-subtle)] border-b border-[var(--border-subtle)] caption-4 text-[var(--ink-secondary)]">
                          <th className="p-4">{t.expenseItem}</th>
                          <th className="p-4 text-end">{t.disbursement}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)] caption-1">
                        {Object.entries(project.expense_breakdown).map(([item, cost], idx) => (
                          <tr key={idx}>
                            <td className="p-4 text-[var(--ink-primary)] capitalize">
                              {item.replace(/_/g, " ")}
                            </td>
                            <td className="p-4 text-end font-mono text-[var(--accent-emerald)]" dir="ltr">
                              ৳{typeof cost === "number" ? cost.toLocaleString() : String(cost)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      {project.spent_bdt && (
                        <tfoot className="bg-[var(--surface-subtle)] border-t border-[var(--border-subtle)]">
                          <tr>
                            <td className="p-4 title-4 text-[var(--ink-primary)]">
                              {t.totalDisbursed}
                            </td>
                            <td className="p-4 text-end font-mono title-3 text-[var(--accent-emerald)]" dir="ltr">
                              ৳{Number(project.spent_bdt).toLocaleString()}
                            </td>
                          </tr>
                        </tfoot>
                      )}
                    </table>
                  ) : (
                    <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-4 rounded-2xl bg-[var(--surface-subtle)]">
                        <span className="caption-4 text-[var(--ink-tertiary)] block">
                          Verified Raised
                        </span>
                        <span className="title-2 font-mono text-[var(--accent-emerald)]">
                          ৳{(Number(project.raised_bdt) || 0).toLocaleString()}
                        </span>
                      </div>
                      <div className="p-4 rounded-2xl bg-[var(--surface-subtle)]">
                        <span className="caption-4 text-[var(--ink-tertiary)] block">
                          Direct Field Spend
                        </span>
                        <span className="title-2 font-mono text-[var(--ink-primary)]">
                          ৳{(Number(project.spent_bdt) || Number(project.raised_bdt) || 0).toLocaleString()}
                        </span>
                      </div>
                      <div className="p-4 rounded-2xl bg-[var(--surface-subtle)]">
                        <span className="caption-4 text-[var(--ink-tertiary)] block">
                          Admin Overhead
                        </span>
                        <span className="title-2 font-mono text-[var(--accent-emerald)]">
                          ৳0 (0.0%)
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {project.sub_projects && Object.keys(project.sub_projects).length > 0 && (
                  <div className="space-y-4">
                    <h3 className="title-1 text-[var(--ink-primary)]">{t.subInitiatives}</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {Object.entries(project.sub_projects).map(([key, sub]: [string, any], idx) => (
                        <div key={idx} className="surface-card rounded-3xl p-6 space-y-4">
                          <h4 className="title-2 text-[var(--ink-primary)] capitalize">
                            {key.replace(/_/g, " ")}
                          </h4>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {sub.target_bdt && (
                              <div className="p-3 rounded-xl bg-[var(--surface-subtle)]">
                                <span className="caption-5 text-[var(--ink-tertiary)] block">
                                  {t.target}
                                </span>
                                <span className="caption-1 font-mono text-[var(--ink-primary)]">
                                  ৳{Number(sub.target_bdt).toLocaleString()}
                                </span>
                              </div>
                            )}
                            {(sub.raised_bdt || sub.cost_bdt) && (
                              <div className="p-3 rounded-xl bg-[var(--surface-subtle)]">
                                <span className="caption-5 text-[var(--ink-tertiary)] block">
                                  {sub.raised_bdt ? t.raised : "Audited Cost"}
                                </span>
                                <span className="caption-1 font-mono text-[var(--accent-emerald)]">
                                  ৳{Number(sub.raised_bdt || sub.cost_bdt).toLocaleString()}
                                </span>
                              </div>
                            )}
                            {sub.families_served && (
                              <div className="p-3 rounded-xl bg-[var(--surface-subtle)] col-span-2">
                                <span className="caption-5 text-[var(--ink-tertiary)] block">
                                  {t.familiesServed}
                                </span>
                                <span className="caption-2 text-[var(--ink-primary)]">
                                  {sub.families_served}
                                </span>
                              </div>
                            )}
                            {sub.beneficiaries && (
                              <div className="p-3 rounded-xl bg-[var(--surface-subtle)] col-span-2">
                                <span className="caption-5 text-[var(--ink-tertiary)] block">
                                  {t.beneficiaries}
                                </span>
                                <span className="caption-2 text-[var(--ink-primary)]">
                                  {sub.beneficiaries}
                                </span>
                              </div>
                            )}
                          </div>

                          {sub.package_contents && sub.package_contents.length > 0 && (
                            <div className="pt-3 border-t border-[var(--border-subtle)]">
                              <span className="caption-4 text-[var(--ink-tertiary)] block mb-2">
                                {t.packageContents}
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {sub.package_contents.map((item: string, i: number) => (
                                  <span
                                    key={i}
                                    className="px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] caption-4 text-[var(--ink-secondary)]"
                                  >
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.notes && (
                  <div className="surface-card rounded-3xl p-6 border-s-4 border-s-amber-500 flex gap-3.5 items-start">
                    <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h3 className="title-4 text-[var(--ink-primary)]">{t.assessmentNote}</h3>
                      <p className="body-6 text-[var(--ink-secondary)]">{project.notes}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* SECTION 3: FIELDWORK MEDIA GALLERY */}
            {(activeTab === "all" || activeTab === "media") &&
              project.images &&
              project.images.length > 0 && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <h2 className="title-1 text-[var(--ink-primary)]">{t.mediaTitle}</h2>
                    <p className="caption-2 text-[var(--ink-secondary)]">{t.mediaDesc}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.images.slice(0, activeTab === "media" ? 120 : 12).map((img: string, idx: number) => (
                      <figure key={idx} className="surface-card rounded-3xl p-2">
                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                          {/\.(mp4|mov)$/i.test(img) ? (
                            <LazyVideo
                              src={img}
                              poster={heroPhoto && !/\.(mp4|mov)$/i.test(heroPhoto) ? heroPhoto : undefined}
                              controls
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Image
                              src={img}
                              alt={`${project.name} field record ${idx + 1}`}
                              fill
                              sizes="(max-width: 640px) 100vw, 420px"
                              className="object-cover"
                            />
                          )}
                        </div>
                        <figcaption className="px-3 pt-2 pb-1 caption-5 font-mono text-[var(--ink-tertiary)]">
                          {t.mediaHash}
                          {idx + 1} • {project.geography}
                        </figcaption>
                      </figure>
                    ))}
                  </div>

                  {activeTab === "all" && project.images.length > 12 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("media")}
                      className="button-sm px-5 py-2.5 rounded-full surface-card text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                    >
                      Inspect All {project.images.length} Field Records →
                    </button>
                  )}
                </div>
              )}
          </div>

          {/* Right Audit Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="surface-card rounded-3xl p-6 space-y-5">
              <h2 className="title-2 text-[var(--ink-primary)] pb-3 border-b border-[var(--border-subtle)]">
                {t.auditTitle}
              </h2>

              <ul className="space-y-4">
                {project.target_bdt && (
                  <li className="flex items-start gap-3">
                    <Target className="h-4 w-4 text-[var(--ink-tertiary)] mt-1 shrink-0" />
                    <div>
                      <span className="caption-4 text-[var(--ink-tertiary)] block">
                        {t.fundraisingTarget}
                      </span>
                      <span className="title-3 font-mono text-[var(--ink-primary)]">
                        ৳{Number(project.target_bdt).toLocaleString()}
                      </span>
                    </div>
                  </li>
                )}
                {project.raised_bdt && (
                  <li className="flex items-start gap-3">
                    <Heart className="h-4 w-4 text-[var(--accent-emerald)] mt-1 shrink-0" />
                    <div>
                      <span className="caption-4 text-[var(--ink-tertiary)] block">
                        {t.totalDeployments}
                      </span>
                      <span className="title-3 font-mono text-[var(--accent-emerald)]">
                        ৳{Number(project.raised_bdt).toLocaleString()}
                      </span>
                    </div>
                  </li>
                )}
                {project.beneficiaries && (
                  <li className="flex items-start gap-3">
                    <Users className="h-4 w-4 text-[var(--ink-tertiary)] mt-1 shrink-0" />
                    <div>
                      <span className="caption-4 text-[var(--ink-tertiary)] block">
                        {t.beneficiariesAssisted}
                      </span>
                      <span className="caption-1 text-[var(--ink-primary)]">
                        {project.beneficiaries}
                      </span>
                    </div>
                  </li>
                )}
                {project.geography && (
                  <li className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-[var(--ink-tertiary)] mt-1 shrink-0" />
                    <div>
                      <span className="caption-4 text-[var(--ink-tertiary)] block">
                        {t.fieldGeography}
                      </span>
                      <span className="caption-1 text-[var(--ink-primary)]">
                        {project.geography}
                      </span>
                    </div>
                  </li>
                )}
                {project.date_range && (
                  <li className="flex items-start gap-3">
                    <Calendar className="h-4 w-4 text-[var(--ink-tertiary)] mt-1 shrink-0" />
                    <div>
                      <span className="caption-4 text-[var(--ink-tertiary)] block">
                        {t.timeline}
                      </span>
                      <span className="caption-1 font-mono text-[var(--ink-primary)]">
                        {project.date_range}
                      </span>
                    </div>
                  </li>
                )}
              </ul>
            </div>

            <div className="surface-card rounded-3xl p-6 space-y-4">
              <h3 className="title-3 text-[var(--ink-primary)] flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[var(--accent-emerald)]" />
                <span>{t.contextImpact}</span>
              </h3>
              <p className="caption-2 text-[var(--ink-secondary)]">{t.calcDesc}</p>

              <div className="space-y-2">
                <div className="flex justify-between caption-2">
                  <span className="text-[var(--ink-tertiary)]">{t.contributionSize}</span>
                  <span className="font-mono font-semibold text-[var(--ink-primary)]">
                    ৳{calcAmount.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="600"
                  max="45000"
                  step="250"
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Number(e.target.value))}
                  aria-label={t.contributionSize}
                  className="w-full accent-[#10B981] cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--surface-subtle)] space-y-1">
                <span className="caption-5 font-mono uppercase text-[var(--accent-emerald)] block">
                  {t.equivalentOutcome}
                </span>
                <p className="caption-2 text-[var(--ink-primary)]">
                  {getContextImpact(calcAmount)}
                </p>
              </div>

              <Link
                href={localizeHref(`/donate?projectId=${project.id}`, locale)}
                className="block w-full py-3 rounded-xl cta-emerald text-center button-sm"
              >
                {donateLabel || t.btnGeneral}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
