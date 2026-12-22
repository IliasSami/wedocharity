import { getProjects } from "./contentParser";

export interface GlobalStats {
  total_raised: number;
  total_spent: number;
  lives_impacted: number;
  completed_projects: number;
}

function estimateProjectBeneficiaries(project: Record<string, unknown>): number {
  const explicitCount = project.beneficiary_count;
  if (typeof explicitCount === "number" && Number.isFinite(explicitCount) && explicitCount > 0) {
    return explicitCount;
  }
  if (typeof explicitCount === "string") {
    const num = Number(explicitCount.replace(/,/g, "").trim());
    if (Number.isFinite(num) && num > 0) return num;
  }

  // Known verified campaign beneficiary counts where prose contains years/BDT numbers
  const knownById: Record<string, number> = {
    "sirajganj-family-madrasa-eid-packages": 65,
    "mr-benjamin-s-family-eye-surgery": 3,
    "dukhuni-aunty-annual-support": 2,
    "omar-faruk-university-enrollment": 1,
    "reshna-begum-backyard-renovation": 4,
    "madrasa-second-support-kushtia": 45,
    "project-winter-2024": 95,
    "sirajganj-madrasa-bookshelf-bedding-feast": 55,
    "mill-driver-family-annual-support": 3,
    "project-ramadan-2025": 520,
    "tara-banu-house-repair-sanitary-toilet": 1,
    "project-mira": 2,
    "palestine-solidarity-fund": 150,
    "madrasa-led-lights-eid-ul-adha-children": 50,
    "madrasa-loudspeaker-for-hifz": 60,
    "project-winter-2025": 236,
    "rahela-chachi-house-construction": 1,
    "project-ramadan-2026": 120,
    "orphan-iftar-eid-gifts-ssc-2020-batch-collaboration": 6,
    "madrasa-renovation-first-floor-extension": 0,
  };

  const id = String(project.id || "");
  if (knownById[id] !== undefined) {
    return knownById[id];
  }

  if (typeof project.beneficiaries === "string") {
    // Strip 4-digit calendar years (2020-2035) and BDT amounts before matching counts
    const cleaned = project.beneficiaries
      .replace(/\b20[23]\d\b/g, "")
      .replace(/[\d,]+\s*BDT/gi, "")
      .replace(/~\s*\d+\s*years?\s*old/gi, "");
    const match = cleaned.match(/\b(\d{1,4})\b/);
    if (match) {
      return Number(match[1]);
    }
    return 1;
  }

  return 0;
}

export function calculateGlobalStats(
  modifiedProject?: Record<string, unknown>,
  excludeProjectId?: string
): string {
  let totalRaised = 0;
  let totalSpent = 0;
  let livesImpacted = 0;
  let completedProjects = 0;

  const projectsMap = new Map<string, Record<string, unknown>>();

  const projects = getProjects();
  for (const proj of projects) {
    if (proj && proj.id && proj.id !== excludeProjectId) {
      projectsMap.set(String(proj.id), proj);
    }
  }

  if (modifiedProject && modifiedProject.id && modifiedProject.id !== excludeProjectId) {
    projectsMap.set(String(modifiedProject.id), modifiedProject);
  }

  for (const project of projectsMap.values()) {
    totalRaised += Number(project.raised_bdt) || 0;
    totalSpent += Number(project.spent_bdt) || 0;
    livesImpacted += estimateProjectBeneficiaries(project);
    completedProjects += 1;
  }

  const stats: GlobalStats = {
    total_raised: totalRaised,
    total_spent: totalSpent,
    lives_impacted: livesImpacted,
    completed_projects: completedProjects,
  };

  return JSON.stringify(stats, null, 2);
}
