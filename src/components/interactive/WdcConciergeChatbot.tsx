"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Calculator,
  Check,
  Copy,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

export interface ChatbotProjectSeed {
  id: string;
  number: number;
  name: string;
  geography: string;
  raisedBdt: number;
  spentBdt: number;
  outcome: string;
  category: string;
}

export interface ChatbotArticleSeed {
  slug: string;
  title: string;
  kind: "blog" | "news" | "pillar";
  summary: string;
  url: string;
  keywords: string;
}

export interface ChatbotStrings {
  launcherLabel: string;
  title: string;
  subtitle: string;
  placeholder: string;
  send: string;
  welcome: string;
  quickPrompts: string[];
  clearChat: string;
}

interface ChatCardLink {
  label: string;
  subtitle?: string;
  href: string;
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  links?: ChatCardLink[];
  zakatWidgetBdt?: number;
  showWallets?: boolean;
}

const SYNONYM_MAP: Record<string, string> = {
  jakat: "zakat",
  zakaat: "zakat",
  যাকাত: "zakat",
  زكاة: "zakat",
  tamlik: "zakat",
  nisab: "zakat",
  ramdan: "ramadan",
  romjan: "ramadan",
  ramzan: "ramadan",
  রমজান: "ramadan",
  رمضان: "ramadan",
  sirajgonj: "sirajganj",
  shirajganj: "sirajganj",
  সিরাজগঞ্জ: "sirajganj",
  moulovibazar: "moulvibazar",
  moulvibajar: "moulvibazar",
  মৌলভীবাজার: "moulvibazar",
  sylhet: "moulvibazar",
  kustia: "kushtia",
  কুষ্টিয়া: "kushtia",
  gopalgonj: "gopalganj",
  donet: "donate",
  donat: "donate",
  donashon: "donate",
  অনুদান: "donate",
  تبرع: "donate",
  donar: "donate",
  bksh: "bkash",
  bikash: "bkash",
  বিকাশ: "bkash",
  nagod: "nagad",
  নগদ: "nagad",
  ovrehead: "overhead",
  overhed: "overhead",
  commision: "overhead",
  commission: "overhead",
  admin: "overhead",
  tarabanu: "tara",
  dukhni: "dukhuni",
  omarfaruk: "omar",
  palestin: "palestine",
  gaza: "palestine",
  volunter: "volunteer",
  voluntir: "volunteer",
  স্বেচ্ছাসেবী: "volunteer",
  aply: "apply",
  nominat: "apply",
  nominate: "apply",
  nomination: "apply",
  postular: "apply",
  nominar: "apply",
  orienter: "apply",
  indicar: "apply",
  মনোনয়ন: "apply",
  মনোনীত: "apply",
  नामित: "apply",
  আবেদন: "apply",
  grant: "apply",
  प्रशासनिक: "overhead",
  প্রশাসনিক: "overhead",
  administrativos: "overhead",
  administrativa: "overhead",
  frais: "overhead",
  सिराजगंज: "sirajganj",
  সিরাজগঞ্জের: "sirajganj",
  ज़कात: "zakat",
  बीकैश: "bkash",
  नगद: "nagad",
  बैंक: "bank",
  ব্যাংক: "bank",
  banco: "bank",
  banque: "bank",
  latrin: "sanitation",
  toilet: "sanitation",
  wash: "sanitation",
  house: "housing",
  roof: "housing",
  shelter: "housing",
  blanket: "winter",
  cold: "winter",
  মাদ্রাসা: "madrasa",
  madrasah: "madrasa",
  founder: "founders",
  team: "founders",
  sami: "founders",
  ilias: "founders",
  rabbi: "founders",
  mahin: "founders",
  dipto: "founders",
  locaton: "contact",
  address: "contact",
  phone: "contact",
  email: "contact",
  mirpur: "contact",
};

const CORE_VOCAB = [
  "zakat",
  "ramadan",
  "sirajganj",
  "moulvibazar",
  "kushtia",
  "gopalganj",
  "donate",
  "bkash",
  "nagad",
  "upay",
  "bank",
  "overhead",
  "ledger",
  "audit",
  "projects",
  "tara",
  "dukhuni",
  "rahela",
  "reshna",
  "omar",
  "mira",
  "benjamin",
  "palestine",
  "volunteer",
  "apply",
  "sanitation",
  "housing",
  "winter",
  "madrasa",
  "founders",
  "contact",
  "hospital",
  "medical",
  "privacy",
  "refund",
];

function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (__, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + cost);
      }
    }
  }
  return dp[a.length][b.length];
}

const SUBSTRING_INTENT_RULES: Array<[RegExp, string]> = [
  [/যাকাত|زكاة|الزكاة|ज़कात|天课|zakat|jakat/i, "zakat"],
  [/বিকাশ|নগদ|ব্যাংক|بكاش|نغد|البنك|बीकैश|नगद|बैंक|银行|钱包|bkash|nagad|upay/i, "bkash"],
  [/প্রশাসনিক|الإدارية|प्रशासनिक|管理费|零管理费|0%|overhead|administrativ|frais/i, "overhead"],
  [/সিরাজগঞ্জ|سراج|सिराजगंज|锡拉杰甘杰|sirajg/i, "sirajganj"],
  [/মৌলভীবাজার|مولفي|मौलवीबाज़ार|莫울维巴扎尔|莫尔维巴扎尔|moulvib/i, "moulvibazar"],
  [/মনোনীত|মনোনয়ন|أرشح|ترشيح|नामित|推荐|申请|nominat|postular|orienter|indicar/i, "apply"],
];

function normalizeTokens(input: string): string[] {
  const injected: string[] = [];
  for (let i = 0; i < SUBSTRING_INTENT_RULES.length; i++) {
    const [re, target] = SUBSTRING_INTENT_RULES[i];
    if (re.test(input)) injected.push(target);
  }

  const raw = input
    .toLowerCase()
    .replace(/[,?!.;:()[\]'"“”؟？、¿¡।]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const mapped = raw.map((tok) => {
    if (SYNONYM_MAP[tok]) return SYNONYM_MAP[tok];
    if (tok.length >= 5) {
      let bestWord = tok;
      let bestDist = 3;
      for (let i = 0; i < CORE_VOCAB.length; i++) {
        const cand = CORE_VOCAB[i];
        if (cand.length < 5) continue;
        const maxAllowed = cand.length >= 7 ? 2 : 1;
        const d = editDistance(tok, cand);
        if (d <= maxAllowed && d < bestDist) {
          bestDist = d;
          bestWord = cand;
        }
      }
      if (SYNONYM_MAP[bestWord]) return SYNONYM_MAP[bestWord];
      return bestWord;
    }
    return tok;
  });

  return Array.from(new Set([...injected, ...mapped]));
}

function extractNumber(input: string): number | null {
  const cleaned = input.replace(/,/g, "");
  const match = cleaned.match(/\b(\d{3,10})\b/);
  if (!match) return null;
  const val = Number(match[1]);
  return Number.isFinite(val) && val > 0 ? val : null;
}

export default function WdcConciergeChatbot({
  locale = "en",
  strings,
  projects,
  articles,
  wallets,
}: {
  locale?: LocaleCode;
  strings: ChatbotStrings;
  projects: ChatbotProjectSeed[];
  articles: ChatbotArticleSeed[];
  wallets: {
    bkash: string;
    nagad: string;
    upay?: string;
    bankName: string;
    accountName: string;
    accountNumber: string;
    branch: string;
  };
}) {
  const pathname = usePathname() || "/";
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [copiedWallet, setCopiedWallet] = useState<string | null>(null);
  const [inlineAssetBdt, setInlineAssetBdt] = useState<number>(500000);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      role: "assistant",
      text: strings.welcome,
    },
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const totalRaised = useMemo(
    () => projects.reduce((s, p) => s + (Number(p.raisedBdt) || 0), 0),
    [projects]
  );
  const totalSpent = useMemo(
    () => projects.reduce((s, p) => s + (Number(p.spentBdt) || 0), 0),
    [projects]
  );

  if (pathname.startsWith("/admin") || pathname.endsWith("/atlas")) {
    return null;
  }

  const copyText = (label: string, val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedWallet(label);
    setTimeout(() => setCopiedWallet(null), 2000);
  };

  const buildReply = (rawQuery: string): ChatMessage => {
    const tokens = normalizeTokens(rawQuery);
    const tokenSet = new Set(tokens);
    const num = extractNumber(rawQuery);

    // 1. Zakat calculation & Tamlik rules
    if (tokenSet.has("zakat")) {
      const baseAmount = num && num >= 1000 ? num : 500000;
      const zakatDue = Math.round(baseAmount * 0.025);
      setInlineAssetBdt(baseAmount);
      return {
        id: `bot-${Date.now()}`,
        role: "assistant",
        text: `100% Direct Zakat (Tamlik): On ৳${baseAmount.toLocaleString()} BDT of net zakatable assets, your 2.5% annual Zakat is ৳${zakatDue.toLocaleString()} BDT. Unlike large NGOs that deduct up to 12.5% for collector overhead, We Do Charity founders cover all cash-out, hosting, and travel costs personally so 100% (৳${zakatDue.toLocaleString()} BDT) reaches verified Fuqara and Masakin households. Adjust the live calculator below:`,
        zakatWidgetBdt: baseAmount,
        links: [
          {
            label: "Zakat Policy & Direct Calculator",
            subtitle: "100% Tamlik segregation & Ramadan reserves",
            href: localizeHref("/zakat", locale),
          },
          {
            label: "Campaign #18: Ramadan 2026 Zakat (৳85,800)",
            subtitle: "Day-1 Sirajganj food & clothing audit",
            href: localizeHref("/projects/project-ramadan-2026", locale),
          },
          {
            label: "Fulfill Zakat Now (0% Cut)",
            subtitle: "bKash, Nagad, Upay or City Bank",
            href: localizeHref("/donate", locale),
          },
        ],
      };
    }

    // 2. Payment / Wallet / Bank / Donate details
    if (
      tokenSet.has("donate") ||
      tokenSet.has("bkash") ||
      tokenSet.has("nagad") ||
      tokenSet.has("upay") ||
      tokenSet.has("bank")
    ) {
      const impactHint =
        num && num >= 500
          ? ` A contribution of ৳${num.toLocaleString()} BDT delivers ৳${num.toLocaleString()} BDT to the field (0 BDT deducted) — enough for ${
              num >= 27000
                ? "an enclosed concrete ring-slab sanitary toilet and porch stabilization"
                : num >= 3350
                ? `${Math.max(1, Math.floor(num / 3350))} complete 20-item family Ramadan rations`
                : "emergency staple food or winter thermal kits"
            }.`
          : "";
      return {
        id: `bot-${Date.now()}`,
        role: "assistant",
        text: `You can contribute with 0% administrative or gateway deduction via direct mobile wallet or City Bank transfer.${impactHint} Tap any official account below to copy, then submit your reference ID on our Donate page for co-founder verification (2-12 hours):`,
        showWallets: true,
        links: [
          {
            label: "Open 3-Step Donation & Receipt Portal",
            subtitle: "Select campaign & upload screenshot",
            href: localizeHref("/donate", locale),
          },
          {
            label: "Inspect Live Transparency Ledger",
            subtitle: `৳${totalRaised.toLocaleString()} BDT verified across ${projects.length} drives`,
            href: localizeHref("/dashboard", locale),
          },
        ],
      };
    }

    // 3. 0% Overhead / Audit / Financial Numbers
    if (tokenSet.has("overhead") || tokenSet.has("ledger") || tokenSet.has("audit")) {
      return {
        id: `bot-${Date.now()}`,
        role: "assistant",
        text: `Across ${projects.length} completed campaigns (Oct 2024 - 2026), We Do Charity has raised ৳${totalRaised.toLocaleString()} BDT and disbursed ৳${totalSpent.toLocaleString()} BDT directly into rural housing, sanitary latrines, winter kits, food rations, and student scholarships, with ring-fenced Zakat reserves held exclusively for household stipends. Administrative overhead is strictly ৳0 (0%): our four co-founders pay hosting, bKash/Nagad cash-out fees, and field travel out of pocket, and even covered ৳2,060 BDT in carpentry overruns personally.`,
        links: [
          {
            label: "2024-2026 Annual Financial Audit Report",
            subtitle: "Chronological P01-P19 reconciliation table",
            href: localizeHref("/annual-report", locale),
          },
          {
            label: "Governance & Beneficiary Dignity Charter",
            subtitle: "4 binding articles & Git-backed JSON trail",
            href: localizeHref("/about/governance", locale),
          },
          {
            label: "Live Ledger Dashboard",
            subtitle: "Real-time campaign totals",
            href: localizeHref("/dashboard", locale),
          },
        ],
      };
    }

    // 4. Hospital / Medical / ICU Scope Question
    if (tokenSet.has("hospital") || tokenSet.has("medical")) {
      return {
        id: `bot-${Date.now()}`,
        role: "assistant",
        text: "Effective January 2026 (Charter Article III), We Do Charity transitioned permanently away from acute hospital, surgical, and ICU fundraising because informal clinical billing cannot be audited line-by-line by a volunteer collective. Historical pre-2026 surgical aid (Campaign #2, ৳27,140) remains archived transparently, while all current micro-grants focus on 100% inspectable shelter, WASH latrines, winter warmth, food security, and university enrollment.",
        links: [
          {
            label: "Governance Charter (Article III)",
            subtitle: "Non-clinical auditability mandate",
            href: localizeHref("/about/governance", locale),
          },
          {
            label: "4 Eligible Micro-Grant Tracks",
            subtitle: "৳3,500 - ৳48,000 BDT rural interventions",
            href: localizeHref("/apply/micro-grants", locale),
          },
        ],
      };
    }

    // 5. Apply / Nominate Family / Micro-Grants
    if (tokenSet.has("apply")) {
      return {
        id: `bot-${Date.now()}`,
        role: "assistant",
        text: "Teachers, neighbors, classmates, and community volunteers can nominate a vulnerable rural household or community school at zero fee. We operate four non-clinical micro-grant tracks: Classroom Lighting & Library (৳3,500-৳15,000), Emergency University Enrollment Bridge (৳8,000-৳18,000; 48-72h review), Enclosed Sanitary Latrine & Porch Stabilization (৳20,000-৳30,000), and Complete Shelter Reconstruction (৳35,000-৳48,000).",
        links: [
          {
            label: "Submit a Community Aid Nomination",
            subtitle: "Direct intake form -> regional verification",
            href: localizeHref("/apply", locale),
          },
          {
            label: "Explore 4 Micro-Grant Tracks & Precedents",
            subtitle: "Budget ranges & turnaround times",
            href: localizeHref("/apply/micro-grants", locale),
          },
        ],
      };
    }

    // 6. Co-Founders / Leadership / Contact / HQ
    if (tokenSet.has("founders") || tokenSet.has("contact") || tokenSet.has("volunteer")) {
      return {
        id: `bot-${Date.now()}`,
        role: "assistant",
        text: "We Do Charity was founded in October 2024 by Ilias Ahmed (Sami), Rabbi Miah, Mutasim Billah Mahin, and Imtiaz Ahmed Dipto. Zero salaries are drawn — our central desk operates from West Shewrapara, Mirpur 271, Dhaka 1216 (+880 1726-021267 • ilias@wedocharity.com) with field hubs in Sirajganj, Moulvibazar, Kushtia, and Gopalganj.",
        links: [
          {
            label: "Meet Co-Founders & Regional Leads",
            subtitle: "Dhaka, Sirajganj, Moulvibazar & Kushtia hubs",
            href: localizeHref("/about/team", locale),
          },
          {
            label: "Join Unpaid Volunteer & Batch Network",
            subtitle: "District verifiers & campus drives",
            href: localizeHref("/volunteer", locale),
          },
          {
            label: "Contact Co-Founder Desk",
            subtitle: "Mirpur HQ & direct inquiry form",
            href: localizeHref("/contact", locale),
          },
        ],
      };
    }

    // 7. Budget-Filtered Campaign Query (e.g. "projects under 25000")
    if (num && (rawQuery.toLowerCase().includes("under") || rawQuery.toLowerCase().includes("below") || tokenSet.has("projects"))) {
      const matches = projects
        .filter((p) => p.raisedBdt <= num)
        .sort((a, b) => b.raisedBdt - a.raisedBdt)
        .slice(0, 4);
      if (matches.length > 0) {
        return {
          id: `bot-${Date.now()}`,
          role: "assistant",
          text: `Found ${matches.length} audited campaigns funded at or under ৳${num.toLocaleString()} BDT:`,
          links: matches.map((m) => ({
            label: `#${m.number} ${m.name} (৳${m.raisedBdt.toLocaleString()})`,
            subtitle: `${m.geography} • ${m.outcome.slice(0, 75)}...`,
            href: localizeHref(`/projects/${m.id}`, locale),
          })),
        };
      }
    }

    // 8. Fuzzy Search Across All 19 Campaigns + 6 Pillars + 76 Research & News Publications
    const scoredProjects = projects
      .map((p) => {
        const hay = `${p.name} ${p.geography} ${p.outcome} ${p.category} ${p.id}`.toLowerCase();
        let score = 0;
        tokens.forEach((t) => {
          if (t.length >= 3 && hay.includes(t)) score += 4;
        });
        return { p, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const scoredArticles = articles
      .map((a) => {
        const hay = `${a.title} ${a.summary} ${a.keywords}`.toLowerCase();
        let score = 0;
        tokens.forEach((t) => {
          if (t.length >= 3 && hay.includes(t)) score += a.kind === "pillar" ? 4 : 3;
        });
        return { a, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    if (scoredProjects.length > 0 || scoredArticles.length > 0) {
      const topProj = scoredProjects[0]?.p;
      const intro = topProj
        ? `Here is what our verified ledger records for your query — anchored by Campaign #${topProj.number} (${topProj.name}, ৳${topProj.raisedBdt.toLocaleString()} BDT in ${topProj.geography}):`
        : "Here are the most relevant verified impact hubs and empirical field studies from our knowledge graph:";

      const combinedLinks: ChatCardLink[] = [
        ...scoredProjects.map(({ p }) => ({
          label: `Campaign #${p.number}: ${p.name}`,
          subtitle: `৳${p.raisedBdt.toLocaleString()} BDT • ${p.geography}`,
          href: localizeHref(`/projects/${p.id}`, locale),
        })),
        ...scoredArticles.map(({ a }) => ({
          label: `[${a.kind.toUpperCase()}] ${a.title}`,
          subtitle: a.summary.slice(0, 82) + "...",
          href: a.kind === "pillar" ? localizeHref(a.url, locale) : a.url,
        })),
      ].slice(0, 5);

      return {
        id: `bot-${Date.now()}`,
        role: "assistant",
        text: intro,
        links: combinedLinks,
      };
    }

    // 9. Helpful Grounded Fallback
    return {
      id: `bot-${Date.now()}`,
      role: "assistant",
      text: `We Do Charity operates 19 audited campaigns (৳${totalRaised.toLocaleString()} BDT raised, 0% overhead) across Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Dhaka, supported by 6 impact pillars and 76 research & newsroom publications. Try asking about Zakat calculations, bKash/Nagad numbers, a district (like Sirajganj or Moulvibazar), a beneficiary case (like Tara Banu, Dukhuni Aunty, or Omar Faruk), or how to nominate a household:`,
      links: [
        {
          label: "Explore All 19 Verified Campaigns",
          subtitle: "Itemized budgets & field photos",
          href: localizeHref("/projects", locale),
        },
        {
          label: "Six Humanitarian Impact Pillars",
          subtitle: "Housing, WASH, Zakat, Winter & Education",
          href: localizeHref("/impact", locale),
        },
        {
          label: "Donate 100% Directly",
          subtitle: "0% fee mobile & bank channels",
          href: localizeHref("/donate", locale),
        },
      ],
    };
  };

  const submitQuery = (q: string) => {
    const clean = q.trim();
    if (!clean) return;
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      text: clean,
    };
    const botMsg = buildReply(clean);
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 end-4 z-40 flex flex-col items-end">
      {isOpen && (
        <section
          role="dialog"
          aria-label={strings.title}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[calc(100dvh-6rem)] surface-card rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-[var(--border-strong)]"
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="h-8 w-8 rounded-full cta-emerald flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h2 className="title-4 text-[var(--ink-primary)] truncate">{strings.title}</h2>
                <p className="caption-5 text-[var(--ink-secondary)] truncate">{strings.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setMessages([{ id: "welcome", role: "assistant", text: strings.welcome }])
                }
                title={strings.clearChat}
                aria-label={strings.clearChat}
                className="p-1.5 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close concierge chat"
                className="p-1.5 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div
            ref={scrollRef}
            aria-live="polite"
            className="p-4 space-y-4 overflow-y-auto flex-1 max-h-[48vh]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                } space-y-2`}
              >
                <div
                  className={`rounded-2xl px-4 py-3 caption-2 leading-relaxed max-w-[92%] ${
                    msg.role === "user"
                      ? "cta-emerald"
                      : "bg-[var(--surface-subtle)] text-[var(--ink-primary)] border border-[var(--border-subtle)]"
                  }`}
                >
                  {msg.text}
                </div>

                {/* Inline Interactive Zakat Calculator Card */}
                {msg.zakatWidgetBdt !== undefined && (
                  <div className="w-full rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between caption-4">
                      <span className="inline-flex items-center gap-1 text-[var(--accent-emerald)]">
                        <Calculator className="h-3.5 w-3.5" /> Interactive 2.5% Zakat Slider
                      </span>
                      <span className="font-mono text-[var(--ink-primary)]">
                        Assets: ৳{inlineAssetBdt.toLocaleString()}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={50000}
                      max={5000000}
                      step={25000}
                      value={inlineAssetBdt}
                      aria-label="Adjust zakatable assets in BDT"
                      onChange={(e) => setInlineAssetBdt(Number(e.target.value))}
                      className="w-full accent-emerald-600 cursor-pointer"
                    />
                    <div className="flex items-center justify-between caption-3 pt-1">
                      <span className="text-[var(--ink-secondary)]">100% Direct Zakat Due:</span>
                      <span className="font-mono text-[var(--accent-emerald)]">
                        ৳{Math.round(inlineAssetBdt * 0.025).toLocaleString()} BDT
                      </span>
                    </div>
                  </div>
                )}

                {/* Inline Official Wallet Copy Cards */}
                {msg.showWallets && (
                  <div className="w-full rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] p-3 space-y-2 caption-4">
                    {[
                      { label: "bKash (Personal/Send)", val: wallets.bkash },
                      { label: "Nagad (Personal/Send)", val: wallets.nagad },
                      { label: `${wallets.bankName} A/C`, val: wallets.accountNumber },
                    ].map((w) => (
                      <div
                        key={w.label}
                        className="flex items-center justify-between gap-2 py-1 border-b last:border-b-0 border-[var(--border-subtle)]"
                      >
                        <div>
                          <span className="text-[var(--ink-tertiary)] block">{w.label}</span>
                          <span className="font-mono text-[var(--ink-primary)] font-semibold">
                            {w.val}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(w.label, w.val)}
                          className="px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] text-[var(--ink-primary)] inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedWallet === w.label ? (
                            <>
                              <Check className="h-3 w-3 text-[var(--accent-emerald)]" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" /> Copy
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Grounded Knowledge Graph Action Links */}
                {msg.links && msg.links.length > 0 && (
                  <div className="w-full space-y-1.5">
                    {msg.links.map((lk) => (
                      <Link
                        key={`${msg.id}-${lk.href}-${lk.label}`}
                        href={lk.href}
                        onClick={() => setIsOpen(false)}
                        className="block rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-emerald)] px-3.5 py-2.5 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="caption-3 text-[var(--ink-primary)] line-clamp-1">
                            {lk.label}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-emerald)] shrink-0" />
                        </div>
                        {lk.subtitle && (
                          <span className="caption-5 text-[var(--ink-secondary)] block mt-0.5 line-clamp-1">
                            {lk.subtitle}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
            {strings.quickPrompts.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => submitQuery(qp)}
                className="px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-elevated)] border border-[var(--border-subtle)] caption-5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer text-start"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitQuery(input);
            }}
            className="p-3 border-t border-[var(--border-subtle)] flex items-center gap-2 bg-[var(--surface-card)]"
          >
            <input
              type="text"
              name="chat_query"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={strings.placeholder}
              aria-label={strings.placeholder}
              className="flex-1 min-w-0 px-3.5 py-2 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-base sm:text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)]"
            />
            <button
              type="submit"
              aria-label={strings.send}
              className="p-2.5 rounded-xl cta-emerald cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={strings.launcherLabel}
        title={strings.launcherLabel}
        className="cta-emerald h-12 w-12 xl:h-auto xl:w-auto xl:px-4 xl:py-2.5 rounded-full shadow-xl inline-flex items-center justify-center gap-2 button-sm cursor-pointer transition-transform active:scale-95"
      >
        <MessageCircle className="h-5 w-5 xl:h-4 xl:w-4" />
        <span className="hidden xl:inline">{strings.launcherLabel}</span>
      </button>
    </div>
  );
}
