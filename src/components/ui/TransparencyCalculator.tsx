"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

interface CalcLocaleStrings {
  eyebrow: string;
  heading: string;
  modeAid: string;
  modeZakat: string;
  amountLabel: string;
  assetsLabel: string;
  zakatDueLabel: string;
  adminCutLabel: string;
  adminCutNote: string;
  reachesLabel: string;
  reachesNote: string;
  equivalentHeading: string;
  contributeBtn: string;
  verifyBtn: string;
  tiers: [string, string, string, string, string];
}

const CALC_I18N: Record<LocaleCode, CalcLocaleStrings> = {
  en: {
    eyebrow: "Zero Deduction Simulator",
    heading: "100% Direct Allocation Calculator",
    modeAid: "Direct Aid",
    modeZakat: "Zakat 2.5%",
    amountLabel: "Contribution Amount",
    assetsLabel: "Net Zakatable Savings & Gold Value (BDT)",
    zakatDueLabel: "2.5% Annual Zakat Obligation:",
    adminCutLabel: "Admin & Gateway Cut",
    adminCutNote: "Paid personally by co-founders",
    reachesLabel: "Reaches Beneficiaries",
    reachesNote: "100% direct procurement",
    equivalentHeading: "Audited Field Equivalent",
    contributeBtn: "Contribute",
    verifyBtn: "Verify Ledger",
    tiers: [
      "Funds a complete 7-item Ramadan Mini Food Ration (৳770 in Campaign #18) or classroom LED bulbs.",
      "Covers a 20-item Big Family Ramadan Ration with ORS saline and clothing (৳3,350 in Campaign #18) or winter thermal kits.",
      "Bridges an entire public university merit enrollment cliff (৳11,000 in Campaign #4) or installs a madrasa PA / bookshelf unit.",
      "Funds a full year of monthly sustenance for a bereaved household or builds an enclosed sanitary toilet plus roof repair (৳27,140 in Campaign #11).",
      "Underwrites complete rural home construction for a vulnerable widow (৳40,650 in Campaign #17) or village-wide winter blanket relief.",
    ],
  },
  bn: {
    eyebrow: "শূন্য কর্তন সিমুলেটর",
    heading: "১০০% সরাসরি বরাদ্দ ক্যালকুলেটর",
    modeAid: "সরাসরি অনুদান",
    modeZakat: "যাকাত ২.৫%",
    amountLabel: "অনুদানের পরিমাণ",
    assetsLabel: "মোট যাকাতযোগ্য সঞ্চয় ও স্বর্ণের মূল্য (টাকা)",
    zakatDueLabel: "বার্ষিক ২.৫% প্রদেয় যাকাত:",
    adminCutLabel: "প্রশাসনিক ও গেটওয়ে খরচ",
    adminCutNote: "সহ-প্রতিষ্ঠাতারা ব্যক্তিগতভাবে বহন করেন",
    reachesLabel: "উপকারভোগীর কাছে পৌঁছায়",
    reachesNote: "১০০% সরাসরি ক্রয় ও বিতরণ",
    equivalentHeading: "মাঠপর্যায়ের যাচাইকৃত সমতুল্য প্রভাব",
    contributeBtn: "অনুদান দিন",
    verifyBtn: "লেজার যাচাই করুন",
    tiers: [
      "ক্যাম্পেইন #১৮-এর ৭ পদের মিনি রমজান খাদ্য প্যাকেজ (৳৭৭০) অথবা পাঠকক্ষের এলইডি বাল্ব নিশ্চিত করে।",
      "খাবার স্যালাইন ও নতুন পোশাকসহ ২০ পদের পারিবারিক রমজান প্যাকেজ (৳৩,৩৫০) অথবা শীতবস্ত্র কিট বহন করে।",
      "গ্রামীণ মেধাবী শিক্ষার্থীর পাবলিক বিশ্ববিদ্যালয় ভর্তি ফি (৳১১,০০০, ক্যাম্পেইন #৪) অথবা মাদ্রাসার সাউন্ড সিস্টেম স্থাপন করে।",
      "শোকাহত পরিবারের পূর্ণ এক বছরের মাসিক ভাতা অথবা ঘেরা স্যানিটারি টয়লেট ও চাল মেরামত (৳২৭,১৪০, ক্যাম্পেইন #১১) সম্পন্ন করে।",
      "অসহায় প্রবীণ বিধবার জন্য সম্পূর্ণ নতুন ঢেউটিনের ঘর নির্মাণ (৳৪০,৬৫০, ক্যাম্পেইন #১৭) অথবা গ্রামব্যাপী কম্বল বিতরণ নিশ্চিত করে।",
    ],
  },
  ar: {
    eyebrow: "محاكي التخصيص الصفري",
    heading: "حاسبة التخصيص المباشر بنسبة 100%",
    modeAid: "دعم مباشر",
    modeZakat: "الزكاة 2.5%",
    amountLabel: "مبلغ المساهمة",
    assetsLabel: "صافي المدخرات والأصول الخاضعة للزكاة (تاكا BDT)",
    zakatDueLabel: "مقدار الزكاة السنوية (2.5%):",
    adminCutLabel: "الرسوم الإدارية والمصرفية",
    adminCutNote: "يتحملها المؤسسون شخصياً",
    reachesLabel: "يصل إلى المستفيدين",
    reachesNote: "شراء وتوريد مباشر 100%",
    equivalentHeading: "الأثر الميداني الموثق",
    contributeBtn: "تبرع بمبلغ",
    verifyBtn: "فحص السجل",
    tiers: [
      "يمول سلة غذائية رمضانية مصغرة من 7 أصناف (770 تاكا) أو مصابيح LED للفصول الريفية.",
      "يغطي سلة عائلية كبرى من 20 صنفاً مع الملابس وأملاح الإماهة (3,350 تاكا) أو أطقم التدفئة الشتوية.",
      "يسد رسوم القبول الجامعي الحكومي لطالب متفوق (11,000 تاكا) أو يجهز مكتبة مدرسية ريفية.",
      "يمول إعانة معيشية سنوية لأسرة أرملة أو يبني مرحاضاً صحياً مغلقاً مع إصلاح السقف (27,140 تاكا).",
      "يبني منزلاً ريفياً متكاملاً من الصفيح المجلفن لأرملة مسنة (40,650 تاكا في الحملة #17).",
    ],
  },
  es: {
    eyebrow: "Simulador Cero Deducciones",
    heading: "Calculadora de Asignación 100% Directa",
    modeAid: "Ayuda Directa",
    modeZakat: "Zakat 2.5%",
    amountLabel: "Monto de Contribución",
    assetsLabel: "Ahorros y Activos Sujetos a Zakat (BDT)",
    zakatDueLabel: "Zakat Anual (2.5%):",
    adminCutLabel: "Comisión Administrativa",
    adminCutNote: "Cubierta por los cofundadores",
    reachesLabel: "Llega a Beneficiarios",
    reachesNote: "100% compra local directa",
    equivalentHeading: "Equivalente Auditado en Campo",
    contributeBtn: "Donar",
    verifyBtn: "Ver Libro Mayor",
    tiers: [
      "Financia una ración alimentaria compacta de 7 artículos (৳770) o iluminación LED escolar.",
      "Cubre un paquete familiar completo de 20 artículos con ropa y sales ORS (৳3,350) o mantas térmicas.",
      "Cubre la matrícula completa en universidad pública (৳11,000, Campaña #4) o estanterías escolares.",
      "Construye una letrina sanitaria cerrada más reparación de techo (৳27,140, Campaña #11).",
      "Construye una vivienda rural completa de chapa galvanizada (৳40,650, Campaña #17).",
    ],
  },
  fr: {
    eyebrow: "Simulateur Zéro Retenue",
    heading: "Calculateur d'Allocation 100% Directe",
    modeAid: "Don Direct",
    modeZakat: "Zakat 2,5%",
    amountLabel: "Montant de la Contribution",
    assetsLabel: "Épargne Nette Soumise à la Zakat (BDT)",
    zakatDueLabel: "Obligation Annuelle Zakat (2,5%) :",
    adminCutLabel: "Frais Administratifs",
    adminCutNote: "Payés par les cofondateurs",
    reachesLabel: "Reçu par les Familles",
    reachesNote: "100% achat direct sur place",
    equivalentHeading: "Équivalent Terrain Audité",
    contributeBtn: "Contribuer",
    verifyBtn: "Voir le Registre",
    tiers: [
      "Finance un colis alimentaire familial de 7 articles (৳770) ou des ampoules LED scolaires.",
      "Couvre un grand colis Ramadan de 20 articles avec vêtements (৳3,350) ou des couvertures d'hiver.",
      "Finance les frais d'admission à l'université publique (৳11,000, Campagne #4).",
      "Construit une latrine sanitaire fermée avec réparation de toiture (৳27,140, Campagne #11).",
      "Finance la reconstruction complète d'une maison rurale durable (৳40,650, Campagne #17).",
    ],
  },
  zh: {
    eyebrow: "零扣费透明模拟器",
    heading: "100% 善款直达计算器",
    modeAid: "直接捐助",
    modeZakat: "天课 2.5%",
    amountLabel: "捐助金额",
    assetsLabel: "应缴天课净储蓄与黄金估值 (BDT)",
    zakatDueLabel: "年度 2.5% 应缴天课：",
    adminCutLabel: "行政与通道扣费",
    adminCutNote: "由联合创始人私人全额承担",
    reachesLabel: "直达受助家庭",
    reachesNote: "100% 一线物资直采",
    equivalentHeading: "经审计的一线物资折算",
    contributeBtn: "立即捐助",
    verifyBtn: "核查公开账本",
    tiers: [
      "可提供一份 7 件套斋月小家庭口粮包 (৳770) 或乡村学堂应急 LED 照明。",
      "可覆盖一份含口服补液盐与新衣的 20 件套大家庭口粮包 (৳3,350) 或保暖毛毯包。",
      "可全额解决一名农村寒门学子的公立大学入学注册费 (৳11,000，第 4 期项目)。",
      "可建成一座封闭式混凝土卫生厕所并加固屋顶 (৳27,140，第 11 期项目)。",
      "可为农村高龄寡妇重建一整栋防风防雨铁皮住宅 (৳40,650，第 17 期项目)。",
    ],
  },
  hi: {
    eyebrow: "शून्य कटौती सिम्युलेटर",
    heading: "100% प्रत्यक्ष आवंटन कैलकुलेटर",
    modeAid: "प्रत्यक्ष दान",
    modeZakat: "ज़कात 2.5%",
    amountLabel: "सहयोग राशि",
    assetsLabel: "कुल ज़कात-योग्य बचत एवं स्वर्ण मूल्य (BDT)",
    zakatDueLabel: "वार्षिक 2.5% ज़कात राशि:",
    adminCutLabel: "प्रशासनिक एवं गेटवे शुल्क",
    adminCutNote: "सह-संस्थापकों द्वारा निजी रूप से वहन",
    reachesLabel: "लाभार्थियों तक पहुँच",
    reachesNote: "100% प्रत्यक्ष सामग्री खरीद",
    equivalentHeading: "सत्यापित जमीनी प्रभाव",
    contributeBtn: "सहयोग करें",
    verifyBtn: "लेजर देखें",
    tiers: [
      "7 वस्तुओं का मिनी रमज़ान राशन पैक (৳770) या अध्ययन कक्ष के लिए एलईडी बल्ब उपलब्ध कराता है।",
      "20 वस्तुओं का बड़ा पारिवारिक राशन पैक और कपड़े (৳3,350) या शीतकालीन कंबल किट देता है।",
      "ग्रामीण मेधावी छात्र का सार्वजनिक विश्वविद्यालय प्रवेश शुल्क (৳11,000, अभियान #4) पूरा करता है।",
      "बंद रिंग-स्लैब सैनिटरी शौचालय और छत की मरम्मत (৳27,140, अभियान #11) का खर्च उठाता है।",
      "बुजुर्ग विधवा के लिए संपूर्ण टिन-शेड मकान निर्माण (৳40,650, अभियान #17) संपन्न करता है।",
    ],
  },
  pt: {
    eyebrow: "Simulador Taxa Zero",
    heading: "Calculadora de Alocação 100% Direta",
    modeAid: "Doação Direta",
    modeZakat: "Zakat 2,5%",
    amountLabel: "Valor da Contribuição",
    assetsLabel: "Poupança Líquida Sujeita ao Zakat (BDT)",
    zakatDueLabel: "Zakat Anual (2,5%):",
    adminCutLabel: "Taxa Administrativa",
    adminCutNote: "Coberta pelos cofundadores",
    reachesLabel: "Chega às Famílias",
    reachesNote: "100% compra direta local",
    equivalentHeading: "Equivalente Auditado em Campo",
    contributeBtn: "Contribuir",
    verifyBtn: "Ver Razão Público",
    tiers: [
      "Financia uma cesta compacta de 7 itens (৳770) ou lâmpadas LED para salas rurais.",
      "Cobre uma cesta familiar de 20 itens com roupas (৳3,350) ou kits térmicos de inverno.",
      "Garante a matrícula em universidade pública (৳11,000, Campanha #4) ou estantes escolares.",
      "Constrói um banheiro sanitário fechado mais reparo estrutural (৳27,140, Campanha #11).",
      "Financia a construção completa de uma casa rural segura (৳40,650, Campanha #17).",
    ],
  },
};

export default function TransparencyCalculator({ locale = "en" }: { locale?: LocaleCode }) {
  const [mode, setMode] = useState<"donation" | "zakat">("donation");
  const [amount, setAmount] = useState<number>(3350);
  const [zakatableAssets, setZakatableAssets] = useState<number>(200000);
  const copy = CALC_I18N[locale] || CALC_I18N.en;

  const effectiveBdt = mode === "zakat" ? Math.round(zakatableAssets * 0.025) : amount;

  const describeImpact = (val: number) => {
    if (val < 1000) return copy.tiers[0];
    if (val < 3500) return copy.tiers[1];
    if (val < 12000) return copy.tiers[2];
    if (val < 28000) return copy.tiers[3];
    return copy.tiers[4];
  };

  return (
    <div className="surface-card rounded-3xl p-6 sm:p-8 w-full max-w-xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
            {copy.eyebrow}
          </span>
          <h2 className="heading-6 text-[var(--ink-primary)] mt-0.5">{copy.heading}</h2>
        </div>

        <div
          role="group"
          aria-label="Calculator mode"
          className="inline-flex rounded-full p-1 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] shrink-0"
        >
          <button
            type="button"
            aria-pressed={mode === "donation"}
            onClick={() => setMode("donation")}
            className={`px-3 py-1 rounded-full caption-4 whitespace-nowrap transition-all cursor-pointer ${
              mode === "donation"
                ? "bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-xs"
                : "text-[var(--ink-secondary)]"
            }`}
          >
            {copy.modeAid}
          </button>
          <button
            type="button"
            aria-pressed={mode === "zakat"}
            onClick={() => setMode("zakat")}
            className={`px-3 py-1 rounded-full caption-4 whitespace-nowrap transition-all cursor-pointer ${
              mode === "zakat"
                ? "bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-xs"
                : "text-[var(--ink-secondary)]"
            }`}
          >
            {copy.modeZakat}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {mode === "donation" ? (
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <label htmlFor="wdc-calc-slider" className="body-5 text-[var(--ink-secondary)]">
                {copy.amountLabel}
              </label>
              <span className="heading-5 font-mono text-[var(--ink-primary)]" dir="ltr">
                ৳{amount.toLocaleString()}
              </span>
            </div>
            <input
              id="wdc-calc-slider"
              type="range"
              min={500}
              max={45000}
              step={250}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-[var(--surface-subtle)] accent-[var(--accent-emerald-fill)]"
            />
            <div className="flex justify-between caption-5 font-mono text-[var(--ink-tertiary)] mt-1.5" dir="ltr">
              <span>৳500</span>
              <span>৳11,000</span>
              <span>৳27,140</span>
              <span>৳45,000</span>
            </div>
          </div>
        ) : (
          <div>
            <label
              htmlFor="wdc-zakat-assets"
              className="body-5 text-[var(--ink-secondary)] block mb-2"
            >
              {copy.assetsLabel}
            </label>
            <input
              id="wdc-zakat-assets"
              type="number"
              min={0}
              step={5000}
              dir="ltr"
              value={zakatableAssets}
              onChange={(e) => setZakatableAssets(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] font-mono text-base text-[var(--ink-primary)]"
            />
            <p className="caption-2 text-[var(--ink-secondary)] mt-2">
              {copy.zakatDueLabel}{" "}
              <strong className="font-mono text-[var(--ink-primary)]" dir="ltr">
                ৳{effectiveBdt.toLocaleString()} BDT
              </strong>
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[var(--surface-subtle)] p-4 border border-[var(--border-subtle)]">
            <span className="caption-4 text-[var(--ink-tertiary)] block">
              {copy.adminCutLabel}
            </span>
            <span className="title-1 font-mono text-[var(--ink-primary)] mt-1 block" dir="ltr">
              ৳0 (0%)
            </span>
            <span className="caption-5 text-[var(--ink-secondary)] mt-0.5 block">
              {copy.adminCutNote}
            </span>
          </div>

          <div className="rounded-2xl bg-[var(--accent-emerald-soft)] p-4 border border-emerald-500/20">
            <span className="caption-4 text-[var(--accent-emerald)] block">
              {copy.reachesLabel}
            </span>
            <span className="title-1 font-mono text-[var(--accent-emerald)] mt-1 block" dir="ltr">
              ৳{effectiveBdt.toLocaleString()}
            </span>
            <span className="caption-5 text-[var(--ink-secondary)] mt-0.5 block">
              {copy.reachesNote}
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-[var(--surface-subtle)] p-4 border border-[var(--border-subtle)] space-y-1.5">
          <div className="flex items-center gap-1.5 caption-3 text-[var(--ink-primary)]">
            <ShieldCheck className="h-4 w-4 text-[var(--accent-emerald)] shrink-0" />
            <span>{copy.equivalentHeading}</span>
          </div>
          <p className="body-6 text-[var(--ink-secondary)]">{describeImpact(effectiveBdt)}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href={localizeHref("/donate", locale)}
            className="flex-1 button-md py-3 px-5 rounded-xl cta-emerald text-center transition-colors flex items-center justify-center gap-2"
          >
            <span>
              {copy.contributeBtn} <span dir="ltr">৳{effectiveBdt.toLocaleString()}</span>
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={localizeHref("/dashboard", locale)}
            className="button-sm py-3 px-4 rounded-xl border border-[var(--border-strong)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] text-center flex items-center justify-center"
          >
            {copy.verifyBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
