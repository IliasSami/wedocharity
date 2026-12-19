import fs from "fs";
import path from "path";
import enMaster from "../../../content/locales/en.json";
import type { LocaleCode } from "./config";
import type { ImpactPillar } from "@/types/content";
import type { Project } from "@/types/project";

export type SiteDictionary = typeof enMaster;

const isProd = process.env.NODE_ENV === "production";
const dictCache = new Map<LocaleCode, SiteDictionary>();

export function getSiteDictionary(locale: LocaleCode = "en"): SiteDictionary {
  if (locale === "en") {
    return enMaster;
  }
  if (isProd && dictCache.has(locale)) {
    return dictCache.get(locale)!;
  }

  const filePath = path.join(process.cwd(), "content", "locales", `${locale}.json`);
  if (!fs.existsSync(filePath)) {
    return enMaster;
  }

  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8")) as SiteDictionary;
    if (isProd) {
      dictCache.set(locale, parsed);
    }
    return parsed;
  } catch (err) {
    console.error(`Failed parsing locale dictionary ${locale}.json:`, err);
    return enMaster;
  }
}

export function getLocalizedPillar(pillar: ImpactPillar, locale: LocaleCode = "en"): ImpactPillar {
  const dict = getSiteDictionary(locale);
  const tr = (dict.pillars as Record<string, any>)?.[pillar.slug];
  if (!tr) return pillar;

  return {
    ...pillar,
    eyebrow: tr.eyebrow || pillar.eyebrow,
    title: tr.title || pillar.title,
    shortTitle: tr.shortTitle || pillar.shortTitle,
    tagline: tr.tagline || pillar.tagline,
    summary: tr.summary || pillar.summary,
    evidenceNote: tr.evidenceNote || pillar.evidenceNote,
    metrics: Array.isArray(tr.metrics) && tr.metrics.length === pillar.metrics.length
      ? tr.metrics
      : pillar.metrics,
    challengeTitle: tr.challengeTitle || pillar.challengeTitle,
    challengeBody: Array.isArray(tr.challengeBody) && tr.challengeBody.length > 0
      ? tr.challengeBody
      : pillar.challengeBody,
    approachTitle: tr.approachTitle || pillar.approachTitle,
    approachSteps: Array.isArray(tr.approachSteps) && tr.approachSteps.length > 0
      ? tr.approachSteps
      : pillar.approachSteps,
    faqs: Array.isArray(tr.faqs) && tr.faqs.length > 0 ? tr.faqs : pillar.faqs,
  };
}

export function getLocalizedProject(project: Project, locale: LocaleCode = "en"): Project {
  const dict = getSiteDictionary(locale);
  const tr = (dict.projects as Record<string, any>)?.[project.id];
  if (!tr) {
    return {
      ...project,
      name: (project.name || "").replace(/\s*—\s*/g, ": "),
    };
  }

  return {
    ...project,
    name: tr.name || project.name,
    geography: tr.geography || project.geography,
    category: tr.category || project.category,
    status: tr.status || project.status,
    date_range: tr.date_range || project.date_range,
    need: tr.need || project.need,
    outcome: tr.outcome || project.outcome,
  };
}
