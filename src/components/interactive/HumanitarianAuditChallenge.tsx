"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, CheckCircle2, HelpCircle, RotateCcw, ArrowUpRight } from "lucide-react";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

interface AuditScenario {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  proofUrl: string;
  proofLabel: string;
}

const SCENARIOS_EN: AuditScenario[] = [
  {
    id: "zakat-cut",
    question:
      "If a donor contributes ৳10,000 BDT in Zakat through We Do Charity via bKash, how much reaches verified impoverished households?",
    options: [
      "৳8,750 BDT (after a standard 12.5% collector deduction)",
      "৳9,815 BDT (after deducting the 1.85% mobile cash-out fee)",
      "৳10,000 BDT (100% reaches recipients; founders cover cash-out and hosting privately)",
    ],
    correctIndex: 2,
    explanation:
      "Under Charter Article I, co-founders personally absorb every bKash/Nagad cash-out charge, hosting bill, and travel expense so 100% of the ৳10,000 reaches Zakat-eligible families.",
    proofUrl: "/zakat",
    proofLabel: "Verify Zakat Policy",
  },
  {
    id: "shelter-wash",
    question:
      "What durable physical outcome did ৳27,140 BDT deliver in Campaign #11 (Tara Banu's household near Moulvibazar)?",
    options: [
      "Temporary plastic tarpaulins for one monsoon week",
      "Pond-bank erosion stabilization with cement posts, floor sealing, and an enclosed sanitary toilet",
      "Administrative feasibility study report only",
    ],
    correctIndex: 1,
    explanation:
      "Direct local hardware procurement and village carpentry stabilized Tara Banu's eroding pond-bank home and installed a private concrete ring-slab sanitary latrine.",
    proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
    proofLabel: "Inspect Campaign #11",
  },
  {
    id: "surplus-governance",
    question:
      "When wholesale bazar sourcing in Ramadan 2026 saved funds below retail estimates, where did the unspent ৳27,840 BDT go?",
    options: [
      "Reallocated into multi-month sustenance stipends for a bereaved driver's widow and an injured van-puller's family",
      "Used for paid social media advertisements",
      "Retained as executive bonuses",
    ],
    correctIndex: 0,
    explanation:
      "Wholesale surpluses never enter overhead; Campaign #18 publicly logged and redirected the savings into recurring stipends for verified vulnerable households.",
    proofUrl: "/projects/project-ramadan-2026",
    proofLabel: "Inspect Campaign #18",
  },
  {
    id: "dignity-charter",
    question:
      "Why does We Do Charity avoid close-up photographs of grieving widows or children holding food sacks?",
    options: [
      "Lack of smartphones in field districts",
      "Our Beneficiary Dignity Charter prohibits exploitative imagery and relies on invoices and structural proof instead",
      "No field visits were conducted",
    ],
    correctIndex: 1,
    explanation:
      "Protecting a rural family's honor in their village is non-negotiable. Impact is proven via itemized shop vouchers, wide-angle structural frames, and dual-founder reconciliation.",
    proofUrl: "/about/governance",
    proofLabel: "Read Dignity Charter",
  },
];

const SCENARIOS_BN: AuditScenario[] = [
  {
    id: "zakat-cut",
    question:
      "একজন দাতা বিকাশের মাধ্যমে উই ডু চ্যারিটিতে ৳১০,০০০ টাকা যাকাত দিলে উপকারভোগী পরিবারের হাতে কত টাকা পৌঁছায়?",
    options: [
      "৳৮,৭৫০ টাকা (১২.৫% ব্যবস্থাপনা কর্তনের পর)",
      "৳৯,৮১৫ টাকা (১.৮৫% ক্যাশ-আউট ফি কাটার পর)",
      "সম্পূর্ণ ৳১০,০০০ টাকা (ক্যাশ-আউট ও পরিচালনা ব্যয় প্রতিষ্ঠাতারা ব্যক্তিগত তহবিল থেকে বহন করেন)",
    ],
    correctIndex: 2,
    explanation:
      "সনদের ১ম অনুচ্ছেদ অনুযায়ী সহ-প্রতিষ্ঠাতারা বিকাশ/নগদ ক্যাশ-আউট চার্জ, হোস্টিং এবং যাতায়াত ব্যয় নিজেরা বহন করেন, ফলে যাকাতের শতভাগ ৳১০,০০০ টাকাই উপকারভোগীর হাতে পৌঁছায়।",
    proofUrl: "/zakat",
    proofLabel: "যাকাত নীতিমালা দেখুন",
  },
  {
    id: "shelter-wash",
    question:
      "মৌলভীবাজারের কাছে তারা বানুর পরিবারের ক্যাম্পেইন #১১-এ ৳২৭,১৪০ টাকায় কী স্থায়ী অবকাঠামো নির্মিত হয়েছিল?",
    options: [
      "এক সপ্তাহের জন্য অস্থায়ী প্লাস্টিক ত্রিপল",
      "পুকুরপাড়ের ভাঙন রোধে সিমেন্টের খুঁটি, মেঝে মেরামত এবং একটি পাকা স্যানিটারি টয়লেট",
      "শুধুমাত্র প্রশাসনিক জরিপ প্রতিবেদন",
    ],
    correctIndex: 1,
    explanation:
      "স্থানীয় বাজার থেকে সরাসরি নির্মাণসামগ্রী ক্রয় ও মিস্ত্রিদের মাধ্যমে তারা বানুর ভাঙনকবলিত ঘরটি মজবুত করা হয় এবং নিরাপদ রিং-স্ল্যাব স্যানিটারি ল্যাট্রিন স্থাপন করা হয়।",
    proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
    proofLabel: "ক্যাম্পেইন #১১ দেখুন",
  },
  {
    id: "surplus-governance",
    question:
      "রমজান ২০২৬-এ পাইকারি ক্রয়ের ফলে সাশ্রয় হওয়া উদ্বৃত্ত ৳২৭,৮৪০ টাকা কোথায় ব্যবহৃত হয়েছিল?",
    options: [
      "একজন প্রয়াত চালকের বিধবা স্ত্রী এবং আহত ভ্যানচালকের পরিবারের বহু-মাসিক ভাতায় পুনর্বণ্টন করা হয়",
      "সোশ্যাল মিডিয়া বিজ্ঞাপনে ব্যয় করা হয়",
      "প্রশাসনিক বোনাস হিসেবে রাখা হয়",
    ],
    correctIndex: 0,
    explanation:
      "পাইকারি ক্রয়ের উদ্বৃত্ত কখনোই পরিচালনা খাতে যায় না; ক্যাম্পেইন #১৮-এর লেজারে তা প্রকাশ্যে নথিভুক্ত করে অসহায় পরিবারের মাসিক সহায়তায় যুক্ত করা হয়েছে।",
    proofUrl: "/projects/project-ramadan-2026",
    proofLabel: "ক্যাম্পেইন #১৮ দেখুন",
  },
  {
    id: "dignity-charter",
    question:
      "উই ডু চ্যারিটি কেন ত্রাণের বস্তা হাতে অসহায় মানুষ বা শিশুদের ক্লোজ-আপ ছবি প্রকাশ করে না?",
    options: [
      "মাঠ পর্যায়ে ক্যামেরার অভাব",
      "আমাদের মর্যাদা সনদ (Dignity Charter) অমর্যাদাকর ছবি নিষিদ্ধ করে এবং পাকা রসিদ ও অবকাঠামোগত প্রমাণের ওপর নির্ভর করে",
      "মাঠ পরিদর্শন না করার কারণে",
    ],
    correctIndex: 1,
    explanation:
      "গ্রামীণ সমাজে উপকারভোগী পরিবারের আত্মমর্যাদা রক্ষা আমাদের সর্বোচ্চ অঙ্গীকার। দোকানের ভাউচার, অবকাঠামোর ছবি ও দ্বৈত অডিটের মাধ্যমে স্বচ্ছতা প্রমাণ করা হয়।",
    proofUrl: "/about/governance",
    proofLabel: "মর্যাদা সনদ পড়ুন",
  },
];

const SCENARIOS_AR: AuditScenario[] = [
  {
    id: "zakat-cut",
    question:
      "إذا تبرع محسن بمبلغ 10,000 تاكا بنغلاديشية كزكاة عبر We Do Charity، فكم يصل فعلياً إلى الأسر المستحقة؟",
    options: [
      "8,750 تاكا (بعد خصم 12.5% نفقات إدارية تقليدية)",
      "9,815 تاكا (بعد خصم 1.85% رسوم السحب الإلكتروني)",
      "10,000 تاكا كاملة (100% تصل للمستحقين؛ يتحمل المؤسسون رسوم السحب والتشغيل من مالهم الخاص)",
    ],
    correctIndex: 2,
    explanation:
      "بموجب المادة الأولى من الميثاق، يتحمل المؤسسون المشاركون جميع رسوم السحب والاستضافة والتنقل شخصياً ليصل 100% من مال الزكاة إلى الأسر المستحقة.",
    proofUrl: "/zakat",
    proofLabel: "تحقق من سياسة الزكاة",
  },
  {
    id: "shelter-wash",
    question:
      "ما الأثر العمراني الدائم الذي حققته ميزانية 27,140 تاكا في الحملة رقم #11 (أسرة تارا بانو في مولفيبازار)؟",
    options: [
      "أغطية بلاستيكية مؤقتة لأسبوع واحد",
      "تثبيت المنزل بأعمدة إسمنتية وإصلاح الأرضية وبناء مرحاض صحي مغلق",
      "تقرير دراسة جدوى إدارية فقط",
    ],
    correctIndex: 1,
    explanation:
      "عبر الشراء المباشر لمواد البناء والنجارة المحلية، تم تثبيت منزل الأسرة وبناء مرحاض صحي خرساني خاص يحفظ الكرامة.",
    proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
    proofLabel: "استعرض الحملة #11",
  },
  {
    id: "surplus-governance",
    question:
      "عندما وفّر الشراء بالجملة في رمضان 2026 فائضاً قدره 27,840 تاكا، أين ذهب هذا المبلغ؟",
    options: [
      "أُعيد توجيهه بالكامل كإعانات شهرية لأرملة سائق متوفى وأسرة سائق عربة مصاب",
      "أُنفق على إعلانات منصات التواصل",
      "احتُفظ به كمكافآت إدارية",
    ],
    correctIndex: 0,
    explanation:
      "لا يدخل أي فائض في النفقات الإدارية؛ وثّقت الحملة #18 الفائض علناً وحوّلته إلى إعانات معيشية مستمرة للأسر المتضررة.",
    proofUrl: "/projects/project-ramadan-2026",
    proofLabel: "استعرض الحملة #18",
  },
  {
    id: "dignity-charter",
    question:
      "لماذا تتجنب We Do Charity نشر صور مقربة للأرامل أو الأطفال وهم يحملون أكياس المساعدات؟",
    options: [
      "عدم توفر هواتف ذكية في المناطق الريفية",
      "ميثاق كرامة المستفيدين يحظر التصوير الاستغلالي ويعتمد على الفواتير وتوثيق البنية التحتية",
      "عدم إجراء زيارات ميدانية",
    ],
    correctIndex: 1,
    explanation:
      "حفظ كرامة الأسرة في قريتها مبدأ لا يقبل المساومة، ويتم إثبات الأثر عبر الفواتير التفصيلية وتوثيق المنشآت والمطابقة المزدوجة.",
    proofUrl: "/about/governance",
    proofLabel: "اقرأ ميثاق الكرامة",
  },
];

const UI_COPY: Record<
  LocaleCode,
  {
    eyebrow: string;
    subtitle: string;
    scoreLabel: string;
    resetAria: string;
    scenarioWord: string;
    correctSummary: string;
    reviewSummary: string;
    revealSummary: string;
  }
> = {
  en: {
    eyebrow: "Interactive Field Audit Literacy • 4 Real Scenarios",
    subtitle:
      "Test how zero-overhead grassroots mutual aid works in practice using real verified figures from our Bangladesh ledger.",
    scoreLabel: "Score",
    resetAria: "Reset audit challenge",
    scenarioWord: "SCENARIO",
    correctSummary: "Verified Correct • Audit Evidence",
    reviewSummary: "Review Verified Ledger Answer",
    revealSummary: "Reveal Verified Ledger Answer",
  },
  bn: {
    eyebrow: "ইন্টারঅ্যাক্টিভ অডিট কুইজ • ৪টি বাস্তব দৃষ্টান্ত",
    subtitle:
      "আমাদের বাংলাদেশের যাচাইকৃত লেজারের বাস্তব তথ্যের মাধ্যমে ০% ওভারহেড মানবিক সহায়তা কীভাবে কাজ করে তা যাচাই করুন।",
    scoreLabel: "স্কোর",
    resetAria: "পুনরায় শুরু করুন",
    scenarioWord: "দৃষ্টান্ত",
    correctSummary: "সঠিক উত্তর • অডিট প্রমাণ",
    reviewSummary: "যাচাইকৃত লেজার উত্তর দেখুন",
    revealSummary: "যাচাইকৃত উত্তর ও প্রমাণ দেখুন",
  },
  ar: {
    eyebrow: "اختبار الشفافية الميدانية التفاعلي • 4 حالات حقيقية",
    subtitle:
      "اختبر كيف يعمل التكافل المباشر بدون أي نفقات إدارية عبر أرقام حقيقية موثقة من سجلنا الميداني في بنغلاديش.",
    scoreLabel: "النتيجة",
    resetAria: "إعادة ضبط الاختبار",
    scenarioWord: "الحالة",
    correctSummary: "إجابة صحيحة • الدليل الموثق",
    reviewSummary: "راجع الإجابة الموثقة من السجل",
    revealSummary: "اعرض الإجابة الموثقة والدليل",
  },
  es: {
    eyebrow: "Evaluación Interactiva de Auditoría • 4 Casos Reales",
    subtitle:
      "Compruebe cómo funciona la ayuda mutua con 0% de gastos administrativos usando cifras reales de nuestro libro contable.",
    scoreLabel: "Puntaje",
    resetAria: "Reiniciar evaluación",
    scenarioWord: "CASO",
    correctSummary: "Correcto • Evidencia Auditada",
    reviewSummary: "Revisar Respuesta Verificada",
    revealSummary: "Ver Respuesta del Libro Contable",
  },
  fr: {
    eyebrow: "Quiz Interactif d'Audit • 4 Cas Réels",
    subtitle:
      "Testez le fonctionnement concret de l'entraide à 0 % de frais grâce aux chiffres vérifiés de notre registre au Bangladesh.",
    scoreLabel: "Score",
    resetAria: "Réinitialiser le quiz",
    scenarioWord: "CAS",
    correctSummary: "Exact • Preuve d'Audit",
    reviewSummary: "Voir la Réponse Vérifiée",
    revealSummary: "Afficher la Réponse du Registre",
  },
  zh: {
    eyebrow: "交互式实地审计问答 • 4个真实案例",
    subtitle:
      "通过孟加拉国公开账本中的真实核实数据，检验零管理费互助模式的实际运作方式。",
    scoreLabel: "得分",
    resetAria: "重置问答",
    scenarioWord: "案例",
    correctSummary: "回答正确 • 审计证据",
    reviewSummary: "查看账本核实答案",
    revealSummary: "显示账本核实答案",
  },
  hi: {
    eyebrow: "इंटरैक्टिव फ़ील्ड ऑडिट प्रश्नोत्तरी • 4 वास्तविक उदाहरण",
    subtitle:
      "हमारे बांग्लादेश लेजर के वास्तविक आँकड़ों के साथ जानें कि 0% प्रशासनिक व्यय मॉडल ज़मीन पर कैसे काम करता है।",
    scoreLabel: "स्कोर",
    resetAria: "रीसेट करें",
    scenarioWord: "उदाहरण",
    correctSummary: "सही उत्तर • ऑडिट प्रमाण",
    reviewSummary: "सत्यापित लेजर उत्तर देखें",
    revealSummary: "सत्यापित लेजर उत्तर खोलें",
  },
  pt: {
    eyebrow: "Desafio Interativo de Auditoria • 4 Casos Reais",
    subtitle:
      "Teste na prática como funciona o auxílio mútuo com 0% de custos administrativos usando números reais do nosso razão.",
    scoreLabel: "Pontuação",
    resetAria: "Reiniciar desafio",
    scenarioWord: "CASO",
    correctSummary: "Correto • Evidência Auditada",
    reviewSummary: "Rever Resposta Verificada",
    revealSummary: "Revelar Resposta do Razão",
  },
};

export default function HumanitarianAuditChallenge({
  locale = "en",
  title = "Interactive Transparency & Zakat Stewardship Check",
}: {
  locale?: LocaleCode;
  title?: string;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const scenarios =
    locale === "bn" ? SCENARIOS_BN : locale === "ar" ? SCENARIOS_AR : SCENARIOS_EN;
  const ui = UI_COPY[locale] || UI_COPY.en;

  const answeredCount = Object.keys(answers).length;
  const score = scenarios.reduce((acc, sc) => {
    return acc + (answers[sc.id] === sc.correctIndex ? 1 : 0);
  }, 0);

  const handleSelect = (id: string, idx: number) => {
    setAnswers((prev) => ({ ...prev, [id]: idx }));
  };

  return (
    <section
      aria-label={title}
      className="surface-card rounded-3xl p-6 sm:p-10 space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
            <Award className="h-4 w-4 shrink-0" />
            <span>{ui.eyebrow}</span>
          </div>
          <h2 className="heading-4 text-[var(--ink-primary)]">{title}</h2>
          <p className="caption-1 text-[var(--ink-secondary)]">{ui.subtitle}</p>
        </div>

        <div className="flex items-center gap-3 self-start">
          <div className="px-4 py-2 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] font-mono caption-3 text-[var(--ink-primary)]">
            {ui.scoreLabel}:{" "}
            <bdi dir="ltr">
              {score}/{scenarios.length}
            </bdi>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="p-2.5 rounded-xl bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              aria-label={ui.resetAria}
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {scenarios.map((sc, qIdx) => {
          const picked = answers[sc.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === sc.correctIndex;

          return (
            <div
              key={sc.id}
              className="rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-5 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="font-mono caption-4 text-[var(--ink-tertiary)]">
                  {ui.scenarioWord} <bdi dir="ltr">0{qIdx + 1}</bdi>
                </span>
                <h3 className="title-3 text-[var(--ink-primary)]">{sc.question}</h3>

                <div className="space-y-2 pt-1">
                  {sc.options.map((opt, optIdx) => {
                    const selected = picked === optIdx;
                    const showRight = isAnswered && optIdx === sc.correctIndex;
                    const showWrong = selected && !isCorrect;

                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handleSelect(sc.id, optIdx)}
                        className={`w-full text-start px-3.5 py-2.5 rounded-xl caption-2 border transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                          showRight
                            ? "border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)] text-[var(--ink-primary)] font-medium"
                            : showWrong
                            ? "border-red-500/50 bg-red-500/10 text-[var(--ink-primary)]"
                            : "border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)]"
                        }`}
                      >
                        <span>{opt}</span>
                        {showRight && (
                          <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <details open={isAnswered} className="pt-3 border-t border-[var(--border-subtle)]">
                <summary className="caption-3 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer inline-flex items-center gap-1.5">
                  <HelpCircle className="h-3.5 w-3.5 text-[var(--accent-emerald)] shrink-0" />
                  <span>
                    {isAnswered
                      ? isCorrect
                        ? ui.correctSummary
                        : ui.reviewSummary
                      : ui.revealSummary}
                  </span>
                </summary>
                <div className="mt-2.5 space-y-2 caption-2 text-[var(--ink-secondary)]">
                  <p>{sc.explanation}</p>
                  <Link
                    href={localizeHref(sc.proofUrl, locale)}
                    className="caption-3 text-[var(--accent-emerald)] hover:underline inline-flex items-center gap-1"
                  >
                    {sc.proofLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </details>
            </div>
          );
        })}
      </div>
    </section>
  );
}
