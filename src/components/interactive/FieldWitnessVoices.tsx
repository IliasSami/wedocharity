import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageSquareQuote } from "lucide-react";
import { OFFICIAL_ENTITY_PROFILES } from "@/lib/entityNetwork";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

interface WitnessNote {
  role: string;
  context: string;
  quote: string;
  verificationTag: string;
  campaignHref: string;
  campaignLabel: string;
}

const WITNESS_NOTES: WitnessNote[] = [
  {
    role: "Unukha Pagla Pir High School SSC 2020 Classmate Circle",
    context: "Sirajganj Peer Verification • Campaigns #4 & #19",
    quote:
      "When our classmate Omar Faruk earned admission to Begum Rokeya University, the registration deadline left less than 72 hours. Pooling ৳11,000 directly with zero platform fee kept his seat secure, and every classmate could verify the university receipt immediately.",
    verificationTag: "Verified Batch Contributors",
    campaignHref: "/projects/omar-faruk-university-enrollment",
    campaignLabel: "Campaign #4 Audit",
  },
  {
    role: "Bangladesh SEO & Digital Practitioner Peer Circle",
    context: "Kushtia Community Madrasa • Campaign #6",
    quote:
      "Instead of routing funds through multi-layer intermediaries, local coordinators purchased food staples directly for Al-Madrasatul Arabiyatu in Kushtia (৳29,600) and published the line-item breakdown publicly on the Git-backed ledger.",
    verificationTag: "Verified Peer Audit",
    campaignHref: "/projects/madrasa-second-support-kushtia",
    campaignLabel: "Campaign #6 Audit",
  },
  {
    role: "Moulvibazar Shelter & Sanitation Field Inspection",
    context: "Pond-Bank Stabilization & Enclosed Latrine • Campaign #11",
    quote:
      "When local well-drilling contractors quoted beyond safe technical limits for the pond-edge plot, We Do Charity documented the deferred tube-well honestly instead of inflating the invoice, delivering cement stabilization posts, sandbag retention, and a complete sanitary toilet for ৳27,140.",
    verificationTag: "On-Site Structural Log",
    campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
    campaignLabel: "Campaign #11 Audit",
  },
  {
    role: "Sirajganj Wholesale Bazar & Day-1 Ramadan Crew",
    context: "Calibrated Zakat Rations • Campaigns #10 & #18",
    quote:
      "Buying rice, lentils, oil, dates, chickpeas, and ORS saline at wholesale rates before Ramadan price spikes allowed unpaid student volunteers to deliver complete 20-item rations on Day 1 while locking unspent Zakat surpluses into bereaved-family stipends.",
    verificationTag: "Wholesale Voucher Verified",
    campaignHref: "/projects/project-ramadan-2026",
    campaignLabel: "Campaign #18 Audit",
  },
];

const WITNESS_NOTES_BN: WitnessNote[] = [
  {
    role: "উনুখা পাগলা পীর উচ্চ বিদ্যালয় এসএসসি ২০২০ সহপাঠী সার্কেল",
    context: "সিরাজগঞ্জ পিয়ার যাচাইকরণ • ক্যাম্পেইন #৪ ও #১৯",
    quote:
      "আমাদের সহপাঠী ওমর ফারুক বেগম রোকেয়া বিশ্ববিদ্যালয়ে ভর্তির সুযোগ পাওয়ার পর রেজিস্ট্রেশনের সময় ছিল মাত্র ৭২ ঘণ্টার কম। কোনো প্ল্যাটফর্ম ফি ছাড়াই সরাসরি ৳১১,০০০ টাকা সংগ্রহ করে তার ভর্তি নিশ্চিত করা হয় এবং প্রতিটি সহপাঠী বিশ্ববিদ্যালয়ের রসিদ তাৎক্ষণিকভাবে যাচাই করতে পেরেছে।",
    verificationTag: "যাচাইকৃত ব্যাচ অনুদানকারী",
    campaignHref: "/projects/omar-faruk-university-enrollment",
    campaignLabel: "ক্যাম্পেইন #৪ অডিট",
  },
  {
    role: "বাংলাদেশ এসইও ও ডিজিটাল প্র্যাকটিশনার কমিউনিটি",
    context: "কুষ্টিয়া কমিউনিটি মাদ্রাসা • ক্যাম্পেইন #৬",
    quote:
      "মধ্যস্বত্বভোগীর মাধ্যমে তহবিল না পাঠিয়ে স্থানীয় সমন্বয়কারীরা কুষ্টিয়ার আল-মাদ্রাসাতুল আরাবিয়াতু মাদ্রাসার জন্য সরাসরি ৳২৯,৬০০ টাকার খাদ্যসামগ্রী ক্রয় করেন এবং গিট-ভিত্তিক পাবলিক লেজারে প্রতিটি খরচের হিসাব প্রকাশ করেন।",
    verificationTag: "যাচাইকৃত পিয়ার অডিট",
    campaignHref: "/projects/madrasa-second-support-kushtia",
    campaignLabel: "ক্যাম্পেইন #৬ অডিট",
  },
  {
    role: "মৌলভীবাজার আবাসন ও স্যানিটেশন মাঠ পরিদর্শন",
    context: "পুকুরপাড়ের ঘর রক্ষা ও ঘেরা ল্যাট্রিন • ক্যাম্পেইন #১১",
    quote:
      "পুকুরপাড়ের জমিতে গভীর নলকূপ বসানো কারিগরিভাবে ঝুঁকিপূর্ণ হওয়ায় বিল বাড়িয়ে দেখানোর বদলে উই ডু চ্যারিটি স্বচ্ছভাবে তা নথিবদ্ধ করে এবং ৳২৭,১৪০ টাকায় সিমেন্টের খুঁটি, বালির বস্তা ও সম্পূর্ণ পাকা স্যানিটারি টয়লেট নির্মাণ সম্পন্ন করে।",
    verificationTag: "সরেজমিন নির্মাণ নথি",
    campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
    campaignLabel: "ক্যাম্পেইন #১১ অডিট",
  },
  {
    role: "সিরাজগঞ্জ পাইকারি বাজার ও ১ম রমজান স্বেচ্ছাসেবী দল",
    context: "পরিবারভিত্তিক যাকাত রেশন • ক্যাম্পেইন #১০ ও #১৮",
    quote:
      "রমজানের মূল্যবৃদ্ধির আগেই পাইকারি দরে চাল, ডাল, তেল, খেজুর, ছোলা ও খাবার স্যালাইন কিনে বিনা পারিশ্রমিকের শিক্ষার্থী স্বেচ্ছাসেবকেরা ১ম রমজানেই ২০ পদের রেশন পৌঁছে দেন এবং উদ্বৃত্ত যাকাত অর্থ শোকাহত পরিবারের মাসিক ভাতায় সংরক্ষিত রাখেন।",
    verificationTag: "পাইকারি ভাউচার যাচাইকৃত",
    campaignHref: "/projects/project-ramadan-2026",
    campaignLabel: "ক্যাম্পেইন #১৮ অডিট",
  },
];

const WITNESS_NOTES_AR: WitnessNote[] = [
  {
    role: "زملاء دفعة 2020 لمدرسة أونوخا باغلا بير الثانوية",
    context: "تحقق مجتمعي في سراج غانج • الحملتان #4 و #19",
    quote:
      "عندما حصل زميلنا عمر فاروق على قبول في جامعة بيغوم روكيا الحكومية قبل أقل من 72 ساعة من إغلاق التسجيل، جمعنا 11,000 تاكا مباشرة دون أي رسوم إدارية لتأمين مقعده الجامعي مع نشر إيصال الجامعة للتحقق العلني.",
    verificationTag: "مساهمون موثقون",
    campaignHref: "/projects/omar-faruk-university-enrollment",
    campaignLabel: "تدقيق الحملة #4",
  },
  {
    role: "شبكة متخصصي البحث الرقمي في بنغلاديش",
    context: "مدرسة كوشتيا المجتمعية • الحملة #6",
    quote:
      "بدلاً من الوسطاء، اشترى المنسقون المحليون المواد الغذائية مباشرة للمدرسة العربية في كوشتيا بقيمة 29,600 تاكا ونشروا الفواتير التفصيلية على السجل المفتوح.",
    verificationTag: "تدقيق أقران موثق",
    campaignHref: "/projects/madrasa-second-support-kushtia",
    campaignLabel: "تدقيق الحملة #6",
  },
  {
    role: "معاينة ميدانية للمأوى والصرف الصحي في مولفيبازار",
    context: "تثبيت منزل تارا بانو ومرحاض صحي • الحملة #11",
    quote:
      "وثقت المؤسسة بكل شفافية تأجيل حفر البئر بسبب طبيعة التربة المحاذية للبركة، وأنجزت تثبيت الأساسات بالأعمدة الإسمنتية وبناء مرحاض صحي متكامل بتكلفة 27,140 تاكا.",
    verificationTag: "سجل إنشائي ميداني",
    campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
    campaignLabel: "تدقيق الحملة #11",
  },
  {
    role: "فريق الشراء بالجملة وتوزيع اليوم الأول من رمضان في سراج غانج",
    context: "حصص الزكاة المعايرة • الحملتان #10 و #18",
    quote:
      "أدى شراء الأرز والعدس والزيت والتمر وأملاح الإماهة بأسعار الجملة قبل رمضان إلى إيصال طرود من 20 صنفاً في اليوم الأول وتوجيه وفورات الزكاة لإعانة الأسر المفجوعة.",
    verificationTag: "فواتير جملة موثقة",
    campaignHref: "/projects/project-ramadan-2026",
    campaignLabel: "تدقيق الحملة #18",
  },
];

const WITNESS_SUB_I18N: Record<LocaleCode, { eyebrow: string; desc: string }> = {
  en: {
    eyebrow: "First-Hand Peer & Field Verification",
    desc: "Documented field observations from classmate circles, digital peer contributors, and regional coordinators, paired with our public audit channels.",
  },
  bn: {
    eyebrow: "প্রত্যক্ষ পিয়ার ও মাঠপর্যায়ের যাচাইকরণ",
    desc: "সহপাঠী ব্যাচ, ডিজিটাল পেশাজীবী ও আঞ্চলিক সমন্বয়কারীদের প্রত্যক্ষ অভিজ্ঞতা এবং আমাদের উন্মুক্ত অডিট চ্যানেলসমূহ।",
  },
  ar: {
    eyebrow: "شهادات ميدانية وتدقيق مجتمعي مباشر",
    desc: "ملاحظات موثقة من زملاء الدراسة والمساهمين والمنسقين الإقليميين مقترنة بقنوات التدقيق المفتوحة.",
  },
  es: {
    eyebrow: "Verificación Directa de Pares y Campo",
    desc: "Observaciones documentadas de exalumnos, colaboradores y coordinadores regionales junto a nuestros canales públicos de auditoría.",
  },
  fr: {
    eyebrow: "Vérification Directe par les Pairs sur le Terrain",
    desc: "Observations documentées des promotions d'anciens élèves, contributeurs et coordinateurs régionaux.",
  },
  zh: {
    eyebrow: "一线同行见证与实地核查记录",
    desc: "来自校友批次、数字行业同行及地区协调员的真实实地核查记录与公开审计渠道。",
  },
  hi: {
    eyebrow: "प्रत्यक्ष सहकर्मी एवं जमीनी सत्यापन",
    desc: "सहपाठी समूहों, डिजिटल पेशेवरों और क्षेत्रीय समन्वयकों के दस्तावेज़ी अनुभव तथा सार्वजनिक ऑडिट चैनल।",
  },
  pt: {
    eyebrow: "Verificação Direta em Campo e por Pares",
    desc: "Observações documentadas de turmas de ex-alunos, colaboradores e coordenadores regionais.",
  },
};
export default function FieldWitnessVoices({
  locale = "en",
  heading = "Field Witness Notes & Community Audit Consensus",
}: {
  locale?: LocaleCode;
  heading?: string;
}) {
  const meta = WITNESS_SUB_I18N[locale] || WITNESS_SUB_I18N.en;
  const notes =
    locale === "bn"
      ? WITNESS_NOTES_BN
      : locale === "ar"
        ? WITNESS_NOTES_AR
        : WITNESS_NOTES;

  return (
    <section aria-label={heading} className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 caption-3 text-[var(--ink-tertiary)]">
            <MessageSquareQuote className="h-4 w-4 text-[var(--accent-emerald)]" />
            <span>{meta.eyebrow}</span>
          </div>
          <h2 className="heading-3 text-[var(--ink-primary)]">{heading}</h2>
          <p className="body-6 text-[var(--ink-secondary)]">{meta.desc}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={OFFICIAL_ENTITY_PROFILES.facebookPage}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full surface-card caption-3 text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-1"
          >
            Facebook Community <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          </a>
          <a
            href={OFFICIAL_ENTITY_PROFILES.youtubeHandle}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full surface-card caption-3 text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-1"
          >
            YouTube Dispatches <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          </a>
          <a
            href={OFFICIAL_ENTITY_PROFILES.githubLedgerRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full surface-card caption-3 font-mono text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-1"
          >
            GitHub Open Ledger <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {notes.map((note) => (
          <article
            key={note.campaignHref}
            className="surface-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
                  {note.context}
                </span>
                <span className="inline-flex items-center gap-1 caption-4 text-[var(--accent-emerald)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {note.verificationTag}
                </span>
              </div>
              <p className="body-3 text-[var(--ink-primary)] leading-relaxed">
                &ldquo;{note.quote}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <span className="caption-3 text-[var(--ink-secondary)]">{note.role}</span>
              <Link
                href={localizeHref(note.campaignHref, locale)}
                className="caption-3 text-[var(--accent-emerald)] hover:underline inline-flex items-center gap-1 shrink-0"
              >
                {note.campaignLabel} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
