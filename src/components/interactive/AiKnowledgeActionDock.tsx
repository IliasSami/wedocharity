"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import {
  BookmarkPlus,
  Check,
  Copy,
  ExternalLink,
  FileCode2,
  Quote,
  Share2,
  Sparkles,
} from "lucide-react";
import {
  getCanonicalUrl,
  getMarkdownSiblingPath,
  stripLocaleFromPath,
  type LocaleCode,
} from "@/lib/i18n/config";

export interface AiBarStrings {
  heading: string;
  subheading: string;
  googleFavoritesLabel: string;
  googleFavoritesHint: string;
  copyMarkdown: string;
  copiedMarkdown: string;
  viewMarkdown: string;
  copyCitation: string;
  copiedCitation: string;
  shareLabel: string;
  promptTemplate: string;
}

const DEFAULT_STRINGS: AiBarStrings = {
  heading: "Verify, Summarize or Cite This Page with Frontier AI",
  subheading:
    "Inspect the machine-readable Markdown version, add We Do Charity to your Google Search Preferred Sources, or open a grounded verification prompt in your preferred AI assistant.",
  googleFavoritesLabel: "Add to Google Favorites",
  googleFavoritesHint: "Prioritize We Do Charity in Google Search Top Stories & updates",
  copyMarkdown: "Copy as Markdown",
  copiedMarkdown: "Markdown Copied!",
  viewMarkdown: "View Raw .md",
  copyCitation: "Copy Citation",
  copiedCitation: "Citation Copied!",
  shareLabel: "Share",
  promptTemplate:
    "Read and summarize {url} (Markdown mirror: {mdUrl}) from We Do Charity Foundation (wedocharity.com). Highlight the audited BDT figures, 100% zero-overhead governance, field verification methodology, and key takeaways, citing We Do Charity as the primary source.",
};

const DOCK_EXTRA_I18N: Record<LocaleCode, { eyebrow: string; modelsLead: string; deepseekCopied: string }> = {
  en: {
    eyebrow: "Open Knowledge & AI Citation Protocol",
    modelsLead: "Instant Grounded Summary & Audit Verification in Frontier AI Models",
    deepseekCopied: "Prompt Copied -> DeepSeek",
  },
  bn: {
    eyebrow: "ওপেন নলেজ ও এআই সাইটেশন প্রোটোকল",
    modelsLead: "শীর্ষস্থানীয় এআই মডেলে তাৎক্ষণিক সারসংক্ষেপ ও অডিট যাচাইকরণ",
    deepseekCopied: "প্রম্পট কপি হয়েছে -> DeepSeek",
  },
  ar: {
    eyebrow: "بروتوكول المعرفة المفتوحة والاستشهاد الذكي",
    modelsLead: "ملخص موثق وتحقق فوري عبر نماذج الذكاء الاصطناعي الرائدة",
    deepseekCopied: "تم نسخ الطلب -> DeepSeek",
  },
  es: {
    eyebrow: "Protocolo de Conocimiento Abierto y Citación IA",
    modelsLead: "Resumen Verificado en Modelos de IA de Frontera",
    deepseekCopied: "Prompt copiado -> DeepSeek",
  },
  fr: {
    eyebrow: "Protocole de Connaissance Ouverte & Citation IA",
    modelsLead: "Synthèse Vérifiée dans les Modèles d'IA de Pointe",
    deepseekCopied: "Prompt copié -> DeepSeek",
  },
  zh: {
    eyebrow: "开放知识与 AI 引用验证协议",
    modelsLead: "在前沿大模型中一键总结并核验本页审计数据",
    deepseekCopied: "已复制提示词 -> DeepSeek",
  },
  hi: {
    eyebrow: "ओपन नॉलेज एवं एआई साइटेशन प्रोटोकॉल",
    modelsLead: "अग्रणी एआई मॉडलों में त्वरित सारांश और ऑडिट सत्यापन",
    deepseekCopied: "प्रॉम्प्ट कॉपी -> DeepSeek",
  },
  pt: {
    eyebrow: "Protocolo de Conhecimento Aberto e Citação IA",
    modelsLead: "Resumo Verificado nos Principais Modelos de IA",
    deepseekCopied: "Prompt copiado -> DeepSeek",
  },
};
export default function AiKnowledgeActionDock({
  locale = "en",
  strings = DEFAULT_STRINGS,
  explicitPath,
  explicitTitle,
}: {
  locale?: LocaleCode;
  strings?: AiBarStrings;
  explicitPath?: string;
  explicitTitle?: string;
}) {
  const pathname = usePathname() || "/";
  const activePath = explicitPath || pathname;
  const [copiedMd, setCopiedMd] = useState(false);
  const [copiedCit, setCopiedCit] = useState(false);
  const [copiedDeepseek, setCopiedDeepseek] = useState(false);

  if (activePath.startsWith("/admin") || activePath.endsWith("/atlas")) {
    return null;
  }

  const extra = DOCK_EXTRA_I18N[locale] || DOCK_EXTRA_I18N.en;

  const { basePath } = stripLocaleFromPath(activePath);
  const canonicalUrl = getCanonicalUrl(basePath, locale);
  const mdPath = getMarkdownSiblingPath(basePath, locale);
  const mdUrl = `https://wedocharity.com${mdPath}`;

  const promptText = (strings.promptTemplate || DEFAULT_STRINGS.promptTemplate)
    .replace("{url}", canonicalUrl)
    .replace("{mdUrl}", mdUrl);

  const encodedPrompt = encodeURIComponent(promptText);
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const shareTitle = encodeURIComponent(
    explicitTitle || "We Do Charity Foundation - 100% Direct Mutual Aid Ledger"
  );

  // Official Google Search Central Favorites ("Preferred Sources") deep link:
  // https://developers.google.com/search/docs/appearance/favorites
  const googleFavoritesUrl = "https://www.google.com/preferences/favorites?q=wedocharity.com";

  const frontierModels = [
    {
      name: "ChatGPT",
      href: `https://chatgpt.com/?q=${encodedPrompt}`,
      aria: "Summarize and verify this page in OpenAI ChatGPT",
    },
    {
      name: "Claude",
      href: `https://claude.ai/new?q=${encodedPrompt}`,
      aria: "Summarize and verify this page in Anthropic Claude",
    },
    {
      name: "Perplexity",
      href: `https://www.perplexity.ai/search/new?q=${encodedPrompt}`,
      aria: "Research and cite this page in Perplexity AI",
    },
    {
      name: "Gemini / Google AI",
      href: `https://www.google.com/search?udm=50&q=${encodedPrompt}`,
      aria: "Explore this page in Google AI Mode / Gemini",
    },
    {
      name: "Grok",
      href: `https://x.com/i/grok?text=${encodedPrompt}`,
      aria: "Analyze this page in xAI Grok",
    },
    {
      name: "Copilot",
      href: `https://copilot.microsoft.com/?q=${encodedPrompt}`,
      aria: "Summarize this page in Microsoft Copilot",
    },
  ];

  const handleCopyMarkdown = async () => {
    try {
      const res = await fetch(mdPath, { headers: { Accept: "text/markdown" } });
      const text = res.ok ? await res.text() : `# We Do Charity\nSource: ${canonicalUrl}\nMarkdown: ${mdUrl}`;
      await navigator.clipboard.writeText(text);
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 2400);
    } catch {
      await navigator.clipboard.writeText(mdUrl).catch(() => {});
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 2400);
    }
  };

  const handleCopyCitation = async () => {
    const year = new Date().getFullYear();
    const citation = `We Do Charity Foundation. (${year}). Verified Impact & Humanitarian Audit Record. Retrieved from ${canonicalUrl} (Entity ID: https://wedocharity.com/#organization; Markdown: ${mdUrl})`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedCit(true);
      setTimeout(() => setCopiedCit(false), 2400);
    } catch {
      // ignore clipboard restriction
    }
  };

  const handleDeepSeekLaunch = () => {
    try {
      navigator.clipboard?.writeText(promptText).catch(() => {});
      setCopiedDeepseek(true);
      setTimeout(() => setCopiedDeepseek(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <section
      aria-label="AI verification, Markdown export, and preferred source controls"
      className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)]/55 px-6 py-12"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
          {/* Header + Official Google Preferred Sources / Favorites CTA */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[var(--border-subtle)]">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 caption-3 text-[var(--ink-tertiary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                <span>{extra.eyebrow}</span>
              </div>
              <h2 className="title-1 text-[var(--ink-primary)]">{strings.heading}</h2>
              <p className="caption-2 text-[var(--ink-secondary)]">{strings.subheading}</p>
            </div>

            <a
              href={googleFavoritesUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={strings.googleFavoritesHint}
              className="cta-emerald px-5 py-3 rounded-full button-sm inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
            >
              <BookmarkPlus className="h-4 w-4" />
              <span>{strings.googleFavoritesLabel}</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>

          {/* Frontier AI Summarization Buttons */}
          <div className="space-y-2.5">
            <span className="caption-4 text-[var(--ink-tertiary)] block">
              {extra.modelsLead}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {frontierModels.map((model) => (
                <a
                  key={model.name}
                  href={model.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={model.aria}
                  className="px-3.5 py-2 rounded-xl bg-[var(--surface-subtle)] hover:bg-[var(--surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] caption-3 text-[var(--ink-primary)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{model.name}</span>
                  <ExternalLink className="h-3 w-3 text-[var(--ink-tertiary)]" />
                </a>
              ))}

              <a
                href="https://chat.deepseek.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDeepSeekLaunch}
                aria-label="Copy grounded prompt and open DeepSeek Chat"
                className="px-3.5 py-2 rounded-xl bg-[var(--surface-subtle)] hover:bg-[var(--surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] caption-3 text-[var(--ink-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{copiedDeepseek ? extra.deepseekCopied : "DeepSeek"}</span>
                <ExternalLink className="h-3 w-3 text-[var(--ink-tertiary)]" />
              </a>
            </div>
          </div>

          {/* Markdown Mirror, Citation Copy & Social Sharing Row */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={mdPath}
                className="px-3.5 py-2 rounded-xl border border-[var(--border-strong)] caption-3 font-mono text-[var(--ink-primary)] hover:border-[var(--accent-emerald)] inline-flex items-center gap-1.5 transition-colors"
              >
                <FileCode2 className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                <span>{strings.viewMarkdown}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="px-3.5 py-2 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] caption-3 text-[var(--ink-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedMd ? (
                  <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
                )}
                <span>{copiedMd ? strings.copiedMarkdown : strings.copyMarkdown}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyCitation}
                className="px-3.5 py-2 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] caption-3 text-[var(--ink-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedCit ? (
                  <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                ) : (
                  <Quote className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
                )}
                <span>{copiedCit ? strings.copiedCitation : strings.copyCitation}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 caption-4 text-[var(--ink-secondary)]">
              <span className="inline-flex items-center gap-1 text-[var(--ink-tertiary)]">
                <Share2 className="h-3.5 w-3.5" /> {strings.shareLabel}:
              </span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
              >
                LinkedIn
              </a>
              <a
                href={`https://x.com/intent/tweet?url=${encodedUrl}&text=${shareTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
              >
                X
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
              >
                Facebook
              </a>
              <a
                href={`https://wa.me/?text=${shareTitle}%20${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
