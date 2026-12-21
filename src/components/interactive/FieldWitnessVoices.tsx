import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageSquareQuote } from "lucide-react";
import { OFFICIAL_ENTITY_PROFILES } from "@/lib/entityNetwork";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { WITNESS_NOTES_BY_LOCALE } from "@/lib/i18n/auditChallengeStrings";

const WITNESS_SUB_I18N: Record<LocaleCode, { eyebrow: string; desc: string; fb: string; yt: string; gh: string }> = {
  en: {
    eyebrow: "First-Hand Peer & Field Verification",
    desc: "Documented field observations from classmate circles, digital peer contributors, and regional coordinators, paired with our public audit channels.",
    fb: "Facebook Community",
    yt: "YouTube Dispatches",
    gh: "GitHub Open Ledger",
  },
  bn: {
    eyebrow: "প্রত্যক্ষ পিয়ার ও মাঠপর্যায়ের যাচাইকরণ",
    desc: "সহপাঠী ব্যাচ, ডিজিটাল পেশাজীবী ও আঞ্চলিক সমন্বয়কারীদের প্রত্যক্ষ অভিজ্ঞতা এবং আমাদের উন্মুক্ত অডিট চ্যানেলসমূহ।",
    fb: "ফেসবুক কমিউনিটি",
    yt: "ইউটিউব ভিডিও",
    gh: "গিটহাব ওপেন লেজার",
  },
  ar: {
    eyebrow: "شهادات ميدانية وتدقيق مجتمعي مباشر",
    desc: "ملاحظات موثقة من زملاء الدراسة والمساهمين والمنسقين الإقليميين مقترنة بقنوات التدقيق المفتوحة.",
    fb: "مجتمع فيسبوك",
    yt: "مقاطع يوتيوب",
    gh: "سجل GitHub المفتوح",
  },
  es: {
    eyebrow: "Verificación Directa de Pares y Campo",
    desc: "Observaciones documentadas de exalumnos, colaboradores y coordinadores regionales junto a nuestros canales públicos de auditoría.",
    fb: "Comunidad Facebook",
    yt: "Videos en YouTube",
    gh: "Libro en GitHub",
  },
  fr: {
    eyebrow: "Vérification Directe par les Pairs sur le Terrain",
    desc: "Observations documentées des promotions d'anciens élèves, contributeurs et coordinateurs régionaux.",
    fb: "Communauté Facebook",
    yt: "Vidéos YouTube",
    gh: "Registre GitHub",
  },
  zh: {
    eyebrow: "一线同行见证与实地核查记录",
    desc: "来自校友批次、数字行业同行及地区协调员的真实实地核查记录与公开审计渠道。",
    fb: "Facebook 社区",
    yt: "YouTube 纪实",
    gh: "GitHub 公开账本",
  },
  hi: {
    eyebrow: "प्रत्यक्ष सहकर्मी एवं जमीनी सत्यापन",
    desc: "सहपाठी समूहों, डिजिटल पेशेवरों और क्षेत्रीय समन्वयकों के दस्तावेज़ी अनुभव तथा सार्वजनिक ऑडिट चैनल।",
    fb: "Facebook समुदाय",
    yt: "YouTube वीडियो",
    gh: "GitHub ओपन लेजर",
  },
  pt: {
    eyebrow: "Verificação Direta em Campo e por Pares",
    desc: "Observações documentadas de turmas de ex-alunos, colaboradores e coordenadores regionais.",
    fb: "Comunidade Facebook",
    yt: "Vídeos no YouTube",
    gh: "Razão no GitHub",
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
  const notes = WITNESS_NOTES_BY_LOCALE[locale] || WITNESS_NOTES_BY_LOCALE.en;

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
            {meta.fb} <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          </a>
          <a
            href={OFFICIAL_ENTITY_PROFILES.youtubeHandle}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full surface-card caption-3 text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-1"
          >
            {meta.yt} <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          </a>
          <a
            href={OFFICIAL_ENTITY_PROFILES.githubLedgerRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full surface-card caption-3 font-mono text-[var(--ink-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-1"
          >
            {meta.gh} <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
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
