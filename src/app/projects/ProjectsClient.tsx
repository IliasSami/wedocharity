"use client";

import React, { Suspense, useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import ProjectCard from "@/components/ui/ProjectCard";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";
import { getUiMicroStrings } from "@/lib/i18n/uiStrings";
import type { Project } from "@/types/project";

const getProjectCategories = (p: { id: string; name: string }) => {
  const key = `${p.id} ${p.name}`.toLowerCase();
  const categories = ["all-projects"];
  if (key.includes("winter")) categories.push("winter");
  if (
    key.includes("madrasa") ||
    key.includes("school") ||
    key.includes("university") ||
    key.includes("loudspeaker") ||
    key.includes("enrollment") ||
    key.includes("hifz")
  ) {
    categories.push("education");
  }
  if (
    key.includes("driver") ||
    key.includes("dukhuni") ||
    key.includes("mira") ||
    key.includes("benjamin") ||
    key.includes("palestine")
  ) {
    categories.push("family");
  }
  if (
    key.includes("repair") ||
    key.includes("house") ||
    key.includes("rahela") ||
    key.includes("reshna") ||
    key.includes("tara-banu") ||
    key.includes("toilet")
  ) {
    categories.push("shelter");
  }
  if (
    key.includes("ramadan") ||
    key.includes("eid") ||
    key.includes("iftar") ||
    key.includes("adha")
  ) {
    categories.push("ramadan");
  }
  return categories;
};

function CategoryParamSyncer({
  onCategory,
}: {
  onCategory: (cat: string) => void;
}) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  useEffect(() => {
    onCategory(categoryParam || "all-projects");
  }, [categoryParam, onCategory]);
  return null;
}

export default function ProjectsClient({
  projects,
  locale = "en",
  h1 = "19 Verified Mutual Aid Campaigns",
  lead = "Inspect itemized budgets, real field photography, HD video dispatches, and beneficiary outcomes across every completed drive since October 2024.",
  filterAllLabel = "All Campaigns",
  governanceTitle = "Governance & Dignity Charter",
  spentLabel = "Field Disbursed",
  auditLabel = "Inspect Audit",
}: {
  projects: Project[];
  locale?: LocaleCode;
  h1?: string;
  lead?: string;
  filterAllLabel?: string;
  governanceTitle?: string;
  spentLabel?: string;
  auditLabel?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const ms = getUiMicroStrings(locale);
  const [activeFilter, setActiveFilter] = useState("all-projects");

  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId);
    const url =
      filterId === "all-projects" ? pathname : `${pathname}?category=${encodeURIComponent(filterId)}`;
    router.push(url, { scroll: false });
  };

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (activeFilter === "all-projects") return true;
      return getProjectCategories(p).includes(activeFilter);
    });
  }, [projects, activeFilter]);

  const filters = [
    { id: "all-projects", label: `${filterAllLabel} (${projects.length})` },
    { id: "winter", label: ms.filterWinter },
    { id: "education", label: ms.filterEducation },
    { id: "shelter", label: ms.filterShelter },
    { id: "ramadan", label: ms.filterRamadan },
    { id: "family", label: ms.filterFamily },
  ];

  return (
    <div className="pt-28 sm:pt-36 pb-20 px-6">
      <Suspense fallback={null}>
        <CategoryParamSyncer onCategory={setActiveFilter} />
      </Suspense>

      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              {ms.verifiedFieldArchive}
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">{h1}</h1>
            <p className="body-3 text-[var(--ink-secondary)]">{lead}</p>
          </div>
          <Link
            href={localizeHref("/about/governance", locale)}
            className="surface-card rounded-2xl p-4 max-w-sm flex items-start gap-3 hover:border-[var(--border-strong)] transition-colors"
          >
            <ShieldCheck className="h-5 w-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
            <div>
              <span className="title-4 text-[var(--ink-primary)] flex items-center gap-1">
                {governanceTitle} <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
              <span className="caption-5 text-[var(--ink-secondary)] block mt-0.5">
                {ms.governanceBadgeSub}
              </span>
            </div>
          </Link>
        </div>

        {/* Segmented Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => handleFilterChange(filter.id)}
                className={`px-4 py-2 rounded-full button-sm transition-all duration-300 cursor-pointer ${
                  active
                    ? "bg-[var(--ink-primary)] text-[var(--surface-card)] shadow-sm"
                    : "surface-card text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              locale={locale}
              spentLabel={spentLabel}
              auditLabel={auditLabel}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
