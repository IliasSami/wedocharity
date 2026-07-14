import { Octokit } from '@octokit/rest';
import { Project } from '@/types/project';
import { Update } from '@/types/update';

const OWNER = 'IliasSami';
const REPO = 'wedocharity';
const BRANCH = 'main';

async function getFile(octokit: Octokit, path: string) {
  try {
    const { data } = await octokit.repos.getContent({ owner: OWNER, repo: REPO, path, ref: BRANCH });
    if (!Array.isArray(data) && data.type === 'file') {
      return {
        sha: data.sha,
        content: Buffer.from(data.content, 'base64').toString('utf8'),
      };
    }
  } catch (err: any) {
    if (err.status !== 404) throw err;
  }
  return null;
}

export async function uploadImageToGitHub(base64Data: string, filename: string, folder: string, token: string) {
  const octokit = new Octokit({ auth: token });
  const path = `public/${folder}/${filename}`;
  const message = `CMS: Upload image ${filename}`;
  
  const base64Content = base64Data.split(',')[1] || base64Data;
  const fileData = await getFile(octokit, path);

  await octokit.repos.createOrUpdateFileContents({
    owner: OWNER, repo: REPO, path, message, content: base64Content, sha: fileData?.sha, branch: BRANCH,
  });

  return `/${folder}/${filename}`;
}

export async function saveProjectToGitHub(projectData: Project, token: string) {
  const octokit = new Octokit({ auth: token });
  const projectId = String(projectData.id);
  const projectPath = `src/data/projects/project-${projectId}.ts`;
  const indexPath = `src/data/projects/index.ts`;

  const projectContentStr = `import { Project } from '@/types/project';\n\nexport const project: Project = ${JSON.stringify(projectData, null, 2)};\n`;

  const fileData = await getFile(octokit, projectPath);
  await octokit.repos.createOrUpdateFileContents({
    owner: OWNER, repo: REPO, path: projectPath,
    message: `CMS: Save project ${projectId}`,
    content: Buffer.from(projectContentStr).toString('base64'),
    sha: fileData?.sha, branch: BRANCH,
  });

  const indexData = await getFile(octokit, indexPath);
  if (indexData) {
    let indexContent = indexData.content;
    const varName = `project${projectId}`;
    const importStatement = `import { project as ${varName} } from './project-${projectId}';`;
    
    if (!indexContent.includes(`./project-${projectId}`)) {
      indexContent = importStatement + '\n' + indexContent;
      const arrayStart = indexContent.indexOf('export const allProjects');
      if (arrayStart !== -1) {
        const bracketStart = indexContent.indexOf('[', arrayStart);
        if (bracketStart !== -1) {
          indexContent = indexContent.slice(0, bracketStart + 1) + `\n  ${varName},` + indexContent.slice(bracketStart + 1);
        }
      }
      await octokit.repos.createOrUpdateFileContents({
        owner: OWNER, repo: REPO, path: indexPath,
        message: `CMS: Update projects index for ${projectId}`,
        content: Buffer.from(indexContent).toString('base64'),
        sha: indexData.sha, branch: BRANCH,
      });
    }
  }
}

export async function saveUpdateToGitHub(updateData: Update, token: string) {
  const octokit = new Octokit({ auth: token });
  const slug = String(updateData.slug);
  const updatePath = `src/data/updates/${slug}.ts`;
  const indexPath = `src/data/updates/index.ts`;

  const updateContentStr = `import { Update } from '@/types/update';\n\nexport const update: Update = ${JSON.stringify(updateData, null, 2)};\n`;

  const fileData = await getFile(octokit, updatePath);
  await octokit.repos.createOrUpdateFileContents({
    owner: OWNER, repo: REPO, path: updatePath,
    message: `CMS: Save update ${slug}`,
    content: Buffer.from(updateContentStr).toString('base64'),
    sha: fileData?.sha, branch: BRANCH,
  });

  const indexData = await getFile(octokit, indexPath);
  if (indexData) {
    let indexContent = indexData.content;
    const varName = `u_${slug.replace(/[^a-zA-Z0-9]/g, '_')}`;
    const importStatement = `import { update as ${varName} } from './${slug}';`;
    
    if (!indexContent.includes(`./${slug}`)) {
      indexContent = importStatement + '\n' + indexContent;
      const arrayStart = indexContent.indexOf('export const allUpdates');
      if (arrayStart !== -1) {
        const bracketStart = indexContent.indexOf('[', arrayStart);
        if (bracketStart !== -1) {
          indexContent = indexContent.slice(0, bracketStart + 1) + `\n  ${varName},` + indexContent.slice(bracketStart + 1);
        }
      }
      await octokit.repos.createOrUpdateFileContents({
        owner: OWNER, repo: REPO, path: indexPath,
        message: `CMS: Update updates index for ${slug}`,
        content: Buffer.from(indexContent).toString('base64'),
        sha: indexData.sha, branch: BRANCH,
      });
    }
  }
}
