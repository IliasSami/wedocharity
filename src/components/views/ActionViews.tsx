import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DonateClient from "@/app/donate/DonateClient";
import ApplyNominationForm from "@/app/apply/ApplyNominationForm";
import ContactClient from "@/app/contact/ContactClient";
import TransparencyCalculator from "@/components/ui/TransparencyCalculator";
import EntityMediaProofHub from "@/components/interactive/EntityMediaProofHub";
import HumanitarianAuditChallenge from "@/components/interactive/HumanitarianAuditChallenge";
import { getConfig, getProjects } from "@/lib/contentParser";
import {
  getContactSchema,
  getDonateSchema,
  getGenericWebPageSchema,
} from "@/lib/schemaGenerator";
import { buildPageMetadata } from "@/lib/seoMetadata";
import { getVideosForPillar } from "@/lib/entityNetwork";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { getLocalizedProject, getSiteDictionary } from "@/lib/i18n/dictionaries";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

/* ---------------- DONATE ---------------- */
export function getDonateMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.donate.metaTitle,
    description: dict.pages.donate.lead,
    path: "/donate",
    locale,
    ogImage: "/projects/project-18/122233984802572098.webp",
    keywords: [
      "donate charity bangladesh bkash nagad",
      "100 percent donation policy ngo",
      "give zakat bangladesh online",
    ],
  });
}

export function DonateView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const projects = getProjects().map((p) => getLocalizedProject(p, locale));
  const donateSchema = getDonateSchema(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(donateSchema) }}
      />
      <DonateClient
        projects={projects}
        locale={locale}
        headingTitle={dict.pages.donate.h1}
        headingLead={dict.pages.donate.lead}
      />
    </>
  );
}

/* ---------------- ZAKAT (SINGLE CLEAN CALCULATOR + REAL FIELD PHOTO + CHALLENGE) ---------------- */
export function getZakatMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.zakat.metaTitle,
    description: dict.pages.zakat.lead,
    path: "/zakat",
    locale,
    ogImage: "/projects/project-10/122177916374572098.webp",
    keywords: [
      "100 percent zakat policy bangladesh",
      "zero overhead zakat calculator",
      "direct tamlik zakat sirajganj",
      "ramadan zakat ration breakdown",
    ],
  });
}

export function ZakatView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const zp = dict.pages.zakat;
  const schema = getGenericWebPageSchema({
    path: "/zakat",
    locale,
    title: `${zp.metaTitle} | We Do Charity`,
    description: zp.lead,
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: zp.h1, path: "/zakat" },
    ],
  });
  const zakatVideos = getVideosForPillar("economic-empowerment-mutual-aid");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                100% Tamlik • 0% Collector Deduction
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">{zp.h1}</h1>
              <p className="body-3 text-[var(--ink-secondary)]">{zp.lead}</p>

              <div className="space-y-3 pt-1">
                {zp.points.map((pt) => (
                  <div
                    key={pt}
                    className="flex items-start gap-2.5 body-6 text-[var(--ink-secondary)]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="surface-card rounded-3xl p-2">
                <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                  <Image
                    src="/projects/project-10/122177916374572098.webp"
                    alt="Wholesale Zakat food ration packing in Sirajganj"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-3.5 flex items-center justify-between gap-2">
                  <span className="caption-4 text-[var(--ink-secondary)]">
                    Campaign #10 (৳204,509) &amp; Campaign #18 (৳85,800) • Sirajganj
                  </span>
                  <Link
                    href={localizeHref("/projects/project-ramadan-2026", locale)}
                    className="caption-3 text-[var(--accent-emerald)] inline-flex items-center gap-1 shrink-0"
                  >
                    <span>{dict.ui.common.inspectAudit}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <TransparencyCalculator locale={locale} />
            </div>
          </div>

          <HumanitarianAuditChallenge
            locale={locale}
            title={dict.pages.home.challengeTitle}
          />

          <EntityMediaProofHub
            videos={zakatVideos}
            locale={locale}
            heading={`Zakat • ${dict.ui.common.verifiedFieldMedia}`}
            contextLabel="YouTube • Facebook • GBP"
          />
        </div>
      </div>
    </>
  );
}

/* ---------------- APPLY ---------------- */
export function getApplyMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.apply.metaTitle,
    description: dict.pages.apply.lead,
    path: "/apply",
    locale,
    ogImage: "/projects/project-5/122111856674572098.webp",
    keywords: [
      "apply for housing wash aid bangladesh",
      "nominate poor family charity sirajganj",
      "emergency student admission grant application",
    ],
  });
}

export function ApplyView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const ap = dict.pages.apply;
  const schema = getGenericWebPageSchema({
    path: "/apply",
    locale,
    title: `${ap.metaTitle} | We Do Charity`,
    description: ap.lead,
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: ap.h1, path: "/apply" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              Community Referral Intake
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">{ap.h1}</h1>
            <p className="body-3 text-[var(--ink-secondary)]">{ap.lead}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-10">
              <h2 className="heading-5 text-[var(--ink-primary)] mb-6">{ap.formHeading}</h2>
              <ApplyNominationForm locale={locale} />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="surface-card rounded-3xl p-2">
                <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                  <Image
                    src="/projects/project-5/122111856674572098.webp"
                    alt="Verified rural house repair and sanitation build in Moulvibazar"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{ap.eligibleHeading}</span>
                </div>
                <ul className="space-y-3 body-6 text-[var(--ink-secondary)]">
                  {ap.eligibleItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={localizeHref("/apply/micro-grants", locale)}
                  className="pt-2 caption-3 text-[var(--accent-emerald)] inline-flex items-center gap-1 hover:underline"
                >
                  <span>{dict.pages.microGrants.h1}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-3">
                <div className="flex items-center gap-2 caption-3 text-amber-600 dark:text-amber-400">
                  <AlertCircle className="h-4 w-4" />
                  <span>{ap.scopeTitle}</span>
                </div>
                <p className="body-6 text-[var(--ink-secondary)]">{ap.scopeBody}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- MICRO-GRANTS ---------------- */
export function getMicroGrantsMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.microGrants.metaTitle,
    description: dict.pages.microGrants.lead,
    path: "/apply/micro-grants",
    locale,
    ogImage: "/projects/project-8/122141791688572098.webp",
    keywords: [
      "community micro grants bangladesh",
      "rural classroom lighting grant",
      "sanitary toilet and roof repair grant",
    ],
  });
}

export function MicroGrantsView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const mp = dict.pages.microGrants;
  const schema = getGenericWebPageSchema({
    path: "/apply/micro-grants",
    locale,
    title: `${mp.metaTitle} | We Do Charity`,
    description: mp.lead,
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: dict.pages.apply.h1, path: "/apply" },
      { name: mp.h1, path: "/apply/micro-grants" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                ৳3,500 - ৳48,000 BDT • 0% Fee
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">{mp.h1}</h1>
              <p className="body-3 text-[var(--ink-secondary)]">{mp.lead}</p>
            </div>
            <div className="lg:col-span-5 surface-card rounded-3xl p-2">
              <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                <Image
                  src="/projects/project-8/122141791688572098.webp"
                  alt="Rural madrasa bookshelves and bedding micro-grant in Sirajganj"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mp.tracks.map((tr) => (
              <article
                key={tr.code}
                className="surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono caption-4 text-[var(--ink-tertiary)]">
                      {tr.code}
                    </span>
                    <span className="font-mono caption-4 px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                      {tr.turnaround}
                    </span>
                  </div>
                  <h2 className="heading-5 text-[var(--ink-primary)]">{tr.title}</h2>
                  <p className="title-2 font-mono text-[var(--accent-emerald)]" dir="ltr">
                    {tr.range}
                  </p>
                  <p className="body-6 text-[var(--ink-secondary)]">{tr.summary}</p>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <span className="caption-5 text-[var(--ink-tertiary)]">{tr.benchmark}</span>
                  <Link
                    href={localizeHref(tr.benchmarkUrl, locale)}
                    className="caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] inline-flex items-center gap-1 shrink-0"
                  >
                    <span>{dict.ui.common.inspectAudit}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="surface-card rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="heading-5 text-[var(--ink-primary)]">{dict.pages.apply.h1}</h2>
              <p className="body-6 text-[var(--ink-secondary)]">{dict.pages.apply.lead}</p>
            </div>
            <Link
              href={localizeHref("/apply", locale)}
              className="button-md px-6 py-3 rounded-full cta-emerald inline-flex items-center gap-2 shrink-0"
            >
              <span>{dict.pages.apply.formHeading}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- VOLUNTEER ---------------- */
export function getVolunteerMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.volunteer.metaTitle,
    description: dict.pages.volunteer.lead,
    path: "/volunteer",
    locale,
    ogImage: "/projects/project-7/122132438828572098.webp",
    keywords: [
      "charity volunteer network bangladesh",
      "campus charity chapter sirajganj dhaka",
      "unpaid grassroots relief volunteers",
    ],
  });
}

export function VolunteerView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const vp = dict.pages.volunteer;
  const schema = getGenericWebPageSchema({
    path: "/volunteer",
    locale,
    title: `${vp.metaTitle} | We Do Charity`,
    description: vp.lead,
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: vp.h1, path: "/volunteer" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                Unpaid Grassroots Service
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">{vp.h1}</h1>
              <p className="body-3 text-[var(--ink-secondary)]">{vp.lead}</p>
            </div>
            <div className="lg:col-span-5 surface-card rounded-3xl p-2">
              <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                <Image
                  src="/projects/project-7/122132438828572098.webp"
                  alt="Student and community volunteers distributing winter warmth in Sirajganj"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {vp.roles.map((r) => (
              <div key={r.title} className="surface-card rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-1.5 caption-4 text-[var(--accent-emerald)]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{r.hubs}</span>
                </div>
                <h2 className="title-1 text-[var(--ink-primary)]">{r.title}</h2>
                <p className="body-6 text-[var(--ink-secondary)]">{r.detail}</p>
              </div>
            ))}
          </div>

          <div className="surface-card rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2 caption-3 text-[var(--accent-emerald)]">
                <Users className="h-4 w-4" />
                <span>{vp.metaTitle}</span>
              </div>
              <h2 className="heading-5 text-[var(--ink-primary)]">{vp.conductTitle}</h2>
              <ul className="space-y-2 body-6 text-[var(--ink-secondary)]">
                {vp.conductItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4">
              <Link
                href={localizeHref("/contact", locale)}
                className="w-full button-md py-3.5 px-6 rounded-full cta-emerald inline-flex items-center justify-center gap-2"
              >
                <span>{dict.pages.contact.h1}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- FAQ (PURE SSR NATIVE <details>) ---------------- */
export function getFaqMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.faq.metaTitle,
    description: dict.pages.faq.lead,
    path: "/faq",
    locale,
    keywords: [
      "we do charity faq",
      "100 percent donation policy questions",
      "zakat and bkash verification faq",
    ],
  });
}

export function FaqView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const fp = dict.pages.faq;
  const allFaqs = fp.groups.flatMap((g) => g.items);

  const schema = getGenericWebPageSchema({
    path: "/faq",
    locale,
    title: `${fp.metaTitle} | We Do Charity`,
    description: fp.lead,
    trail: [
      { name: dict.ui.brandName, path: "/" },
      { name: fp.h1, path: "/faq" },
    ],
    extraNodes: [
      {
        "@type": "FAQPage",
        "@id": `https://wedocharity.com${localizeHref("/faq", locale)}#faq`,
        mainEntity: allFaqs.map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: it.a,
          },
        })),
      },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-28 sm:pt-36 pb-20 px-6">
        <div className="mx-auto max-w-4xl space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                Donor &amp; Community Help Desk
              </span>
              <h1 className="heading-1 text-[var(--ink-primary)]">{fp.h1}</h1>
              <p className="body-3 text-[var(--ink-secondary)]">{fp.lead}</p>
            </div>
            <div className="md:col-span-5 surface-card rounded-3xl p-2">
              <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
                <Image
                  src="/projects/project-6/122144429300572098.webp"
                  alt="Community madrasa food and operational support in Kushtia"
                  fill
                  sizes="(max-width: 768px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {fp.groups.map((group) => (
            <section key={group.category} className="space-y-4">
              <h2 className="heading-4 text-[var(--ink-primary)]">{group.category}</h2>
              <div className="space-y-3">
                {group.items.map((item, idx) => (
                  <details
                    key={item.q}
                    open={idx === 0}
                    className="group surface-card rounded-3xl overflow-hidden"
                  >
                    <summary className="list-none px-6 py-5 flex items-center justify-between gap-4 cursor-pointer">
                      <h3 className="m-0 title-2 text-[var(--ink-primary)]">{item.q}</h3>
                      <ChevronDown className="h-4 w-4 text-[var(--ink-tertiary)] shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="px-6 pb-5 pt-2 border-t border-[var(--border-subtle)] body-6 text-[var(--ink-secondary)]">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}

          <div className="surface-card rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="title-1 text-[var(--ink-primary)]">{dict.pages.contact.h1}</h2>
              <p className="caption-2 text-[var(--ink-secondary)] mt-1">
                ilias@wedocharity.com • +880 1726-021267
              </p>
            </div>
            <Link
              href={localizeHref("/contact", locale)}
              className="button-md px-6 py-3 rounded-full cta-emerald inline-flex items-center gap-2 shrink-0"
            >
              <span>{dict.pages.contact.h1}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- CONTACT ---------------- */
export function getContactMetadata(locale: LocaleCode = "en"): Metadata {
  const dict = getSiteDictionary(locale);
  return buildPageMetadata({
    title: dict.pages.contact.metaTitle,
    description: dict.pages.contact.lead,
    path: "/contact",
    locale,
    ogImage: "/projects/project-16/122226802352572098.webp",
    keywords: [
      "contact we do charity dhaka",
      "mirpur charity office bangladesh",
      "ilias@wedocharity.com",
    ],
  });
}

export function ContactView({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getSiteDictionary(locale);
  const config = getConfig();
  const contactSchema = getContactSchema(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <ContactClient
        config={config}
        locale={locale}
        h1={dict.pages.contact.h1}
        lead={dict.pages.contact.lead}
      />
    </>
  );
}
