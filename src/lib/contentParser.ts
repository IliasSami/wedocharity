import fs from 'fs';
import path from 'path';

export function getProjects() {
  const projectsDir = path.join(process.cwd(), 'content', 'projects');
  if (!fs.existsSync(projectsDir)) return [];
  const files = fs.readdirSync(projectsDir).filter(f => f.endsWith('.json'));
  const projects = files.map(file => {
    return JSON.parse(fs.readFileSync(path.join(projectsDir, file), 'utf8'));
  });
  return projects.sort((a, b) => b.project_number - a.project_number);
}

export function getUpdates() {
  const updatesDir = path.join(process.cwd(), 'content', 'updates');
  if (!fs.existsSync(updatesDir)) return [];
  const files = fs.readdirSync(updatesDir).filter(f => f.endsWith('.json'));
  const updates = files.map(file => {
    return JSON.parse(fs.readFileSync(path.join(updatesDir, file), 'utf8'));
  });
  // Sort by date descending
  return updates.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getConfig() {
  const configPath = path.join(process.cwd(), 'content', 'config.json');
  if (!fs.existsSync(configPath)) return {};
  return JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

export function getGlobalStats() {
  const statsPath = path.join(process.cwd(), 'content', 'global-stats.json');
  if (!fs.existsSync(statsPath)) return { total_raised: 0, total_spent: 0, lives_impacted: 0, completed_projects: 0 };
  return JSON.parse(fs.readFileSync(statsPath, 'utf8'));
}

export function getTranslations() {
  const config = getConfig();
  const en: any = {
    nav: config.nav_en,
    footer: config.footer_en,
    legal: config.legal_en,
    donate: config.donate_en,
    pages: {}
  };
  const bn: any = {
    nav: config.nav_bn,
    footer: config.footer_bn,
    legal: config.legal_bn,
    donate: config.donate_bn,
    pages: {}
  };
  
  const pagesDir = path.join(process.cwd(), 'content', 'pages');
  if (fs.existsSync(pagesDir)) {
    const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.json'));
    for (const file of files) {
      const pageKey = file.replace('.json', '');
      const pageData = JSON.parse(fs.readFileSync(path.join(pagesDir, file), 'utf8'));
      en.pages[pageKey] = pageData.en;
      bn.pages[pageKey] = pageData.bn;
    }
  }
  
  return { en, bn };
}
