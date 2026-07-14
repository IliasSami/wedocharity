import { getProjects } from './contentParser';

export interface GlobalStats {
  total_raised: number;
  total_spent: number;
  lives_impacted: number;
  completed_projects: number;
}

export function calculateGlobalStats(modifiedProject?: any, excludeProjectId?: string): string {
  let totalRaised = 0;
  let totalSpent = 0;
  let livesImpacted = 0;
  let completedProjects = 0;

  const projectsMap = new Map<string, any>();

  // Load existing projects from file system using centralized contentParser helper
  const projects = getProjects();
  for (const proj of projects) {
    if (proj && proj.id && proj.id !== excludeProjectId) {
      projectsMap.set(proj.id, proj);
    }
  }

  // Override or add the modified project
  if (modifiedProject && modifiedProject.id && modifiedProject.id !== excludeProjectId) {
    projectsMap.set(modifiedProject.id, modifiedProject);
  }

  // Calculate totals
  for (const project of projectsMap.values()) {
    totalRaised += Number(project.raised_bdt) || 0;
    totalSpent += Number(project.spent_bdt) || 0;
    
    if (project.beneficiaries) {
      const impactMatch = String(project.beneficiaries).match(/\d+/);
      if (impactMatch) {
        livesImpacted += Number(impactMatch[0]);
      }
    }
    
    completedProjects += 1; 
  }

  const stats: GlobalStats = {
    total_raised: totalRaised,
    total_spent: totalSpent,
    lives_impacted: livesImpacted,
    completed_projects: completedProjects
  };

  return JSON.stringify(stats, null, 2);
}
