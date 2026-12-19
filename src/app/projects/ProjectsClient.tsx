"use client";

import React, { Suspense, useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import ProjectCard from "@/components/ui/ProjectCard";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

const getProjectCategories = (p: { name: string }) => {
  const name = p.name.toLowerCase();
  const categories = ["all-projects"];
  if (name.includes("winter")) categories.push("winter");
  if (
    name.includes("madrasa") ||
    name.includes("school") ||
    name.includes("university") ||
    name.includes("loudspeaker") ||
    name.includes("enrollment") ||
    name.includes("hifz")
  ) {
    categories.push("education");
  }
  if (
    name.includes("driver") ||
    name.includes("dukhuni") ||
    name.includes("mira") ||
    name.includes("benjamin") ||
    name.includes("palestine")
  ) {
    categories.push("family");
  }
  if (
    name.includes("repair") ||
    name.includes("house") ||
    name.includes("rahela") ||
    name.includes("reshna") ||
    name.includes("toilet")
  ) {
    categories.push("shelter");
  }
  if (
    name.includes("ramadan") ||
    name.includes("eid") ||
    name.includes("iftar") ||
    name.includes("adha")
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

export default function ProjectsClient({ projects }: { projects: any[] }) {
  const router = useRouter();
  const pathname = usePathname();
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
    { id: "all-projects", label: `All (${projects.length})` },
    { id: "winter", label: "Winter Relief" },
    { id: "education", label: "Education & Madrasas" },
    { id: "shelter", label: "Shelter & WASH" },
    { id: "ramadan", label: "Ramadan & Zakat" },
    { id: "family", label: "Household Sustenance" },
  ];

  return (
    <div className="pt-28 sm:pt-36 pb-20 px-6">
      <Suspense fallback={null}>
        <CategoryParamSyncer onCategory={setActiveFilter} />
      </Suspense>

      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="caption-3 uppercase tracking-wider text-[var(--accent-emerald)]">
              Verified Field Archive
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">
              {projects.length} Completed Campaigns
            </h1>
            <p className="body-3 text-[var(--ink-secondary)]">
              Every project below includes original field photography, regional verification notes, and line-item BDT disbursements under our 100% direct policy.
            </p>
          </div>
          <Link
            href="/about/governance"
            className="surface-card rounded-2xl p-4 max-w-sm flex items-start gap-3 hover:border-[var(--border-strong)] transition-colors"
          >
            <ShieldCheck className="h-5 w-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
            <div>
              <span className="title-4 text-[var(--ink-primary)] flex items-center gap-1">
                Governance &amp; Dignity Charter <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
              <span className="caption-5 text-[var(--ink-secondary)] block mt-0.5">
                Strict alias protection and sustainable non-clinical mandate since Jan 2026.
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
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
