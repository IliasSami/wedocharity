const fs = require('fs');
const path = require('path');

const brainPath = path.join(__dirname, '../../we_do_charity_brain.json');
const projectsOutDir = path.join(__dirname, '../src/data/projects');
const publicProjectsDir = path.join(__dirname, '../public/projects');

if (!fs.existsSync(projectsOutDir)) {
  fs.mkdirSync(projectsOutDir, { recursive: true });
}

const brainData = JSON.parse(fs.readFileSync(brainPath, 'utf8'));
const projects = brainData.projects;
const beneficiaryStories = brainData.beneficiary_stories;

function getMediaForProject(projectId) {
  const dir = path.join(publicProjectsDir, `project-${projectId}`);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir);
  return files
    .filter(f => f.match(/\\.(jpg|jpeg|png|mp4|mov)$/i))
    .map(f => `/projects/project-${projectId}/${f}`);
}

const exportedProjects = [];

projects.forEach(p => {
  const idStr = `project-${p.project_number}`;
  const media = getMediaForProject(p.project_number);
  
  // Find related stories
  const relatedStories = beneficiaryStories.filter(story => {
    if (Array.isArray(story.projects)) {
      return story.projects.includes(p.project_number);
    }
    return story.project === p.project_number;
  });

  const fullProject = {
    id: idStr,
    ...p,
    url: `/projects/${idStr}`,
    images: media,
    stories: relatedStories.length > 0 ? relatedStories : undefined,
  };

  const fileContent = `import { Project } from "@/types/project";\n\nexport const project${p.project_number}: Project = ${JSON.stringify(fullProject, null, 2)};\n`;
  
  fs.writeFileSync(path.join(projectsOutDir, `${idStr}.ts`), fileContent);
  exportedProjects.push(`export { project${p.project_number} } from "./${idStr}";`);
});

// Create index.ts
const importLines = exportedProjects.map(line => line.replace('export {', 'import {')).join('\n');
const exportLines = exportedProjects.join('\n');
const projectVars = projects.map(p => `project${p.project_number}`).join(',\n  ');

const indexContent = `${importLines}

import { Project } from "@/types/project";

${exportLines}

export const allProjects: Project[] = [
  ${projectVars}
];
`;

fs.writeFileSync(path.join(projectsOutDir, 'index.ts'), indexContent);

console.log('Successfully generated 20 projects!');
