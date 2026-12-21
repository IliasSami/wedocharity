"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, CheckCircle2, HelpCircle, RotateCcw, ArrowUpRight } from "lucide-react";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { AUDIT_SCENARIOS_BY_LOCALE } from "@/lib/i18n/auditChallengeStrings";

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
    AUDIT_SCENARIOS_BY_LOCALE[locale] || AUDIT_SCENARIOS_BY_LOCALE.en;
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
