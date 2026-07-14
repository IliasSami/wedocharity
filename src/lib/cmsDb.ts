import { Octokit } from '@octokit/rest';

const OWNER = 'IliasSami';
const REPO = 'wedocharity';
const BRANCH = 'main';

export interface FileMutation {
  path: string;
  content: string; // File content in UTF-8
}

export async function createGitTransaction(mutations: FileMutation[], message: string, token: string) {
  const octokit = new Octokit({ auth: token });

  // 1. Get current branch ref
  const refRes = await octokit.git.getRef({
    owner: OWNER,
    repo: REPO,
    ref: `heads/${BRANCH}`
  });
  const currentCommitSha = refRes.data.object.sha;

  // 2. Get the tree SHA for the commit
  const commitRes = await octokit.git.getCommit({
    owner: OWNER,
    repo: REPO,
    commit_sha: currentCommitSha
  });
  const baseTreeSha = commitRes.data.tree.sha;

  // 3. Create a new Tree
  const treeItems = mutations.map(m => ({
    path: m.path,
    mode: '100644' as const,
    type: 'blob' as const,
    content: m.content
  }));

  const treeRes = await octokit.git.createTree({
    owner: OWNER,
    repo: REPO,
    tree: treeItems,
    base_tree: baseTreeSha
  });
  const newTreeSha = treeRes.data.sha;

  // 4. Create a new Commit
  const newCommitRes = await octokit.git.createCommit({
    owner: OWNER,
    repo: REPO,
    message: message,
    tree: newTreeSha,
    parents: [currentCommitSha]
  });
  const newCommitSha = newCommitRes.data.sha;

  // 5. Update the branch reference
  await octokit.git.updateRef({
    owner: OWNER,
    repo: REPO,
    ref: `heads/${BRANCH}`,
    sha: newCommitSha
  });

  return newCommitSha;
}

export async function uploadImageToGitHub(base64Data: string, filename: string, folder: string, token: string) {
  const octokit = new Octokit({ auth: token });
  const path = `public/${folder}/${filename}`;
  const message = `CMS: Upload image ${filename}`;
  
  const base64Content = base64Data.split(',')[1] || base64Data;
  
  // Try to get existing file to get sha
  let existingSha = undefined;
  try {
    const { data } = await octokit.repos.getContent({ owner: OWNER, repo: REPO, path, ref: BRANCH });
    if (!Array.isArray(data) && data.type === 'file') {
      existingSha = data.sha;
    }
  } catch (err: any) {
    if (err.status !== 404) throw err;
  }

  await octokit.repos.createOrUpdateFileContents({
    owner: OWNER, repo: REPO, path, message, content: base64Content, sha: existingSha, branch: BRANCH,
  });

  return `/${folder}/${filename}`;
}

export async function deleteFileFromGitHub(path: string, message: string, token: string) {
  const octokit = new Octokit({ auth: token });

  let existingSha = undefined;
  try {
    const { data } = await octokit.repos.getContent({ owner: OWNER, repo: REPO, path, ref: BRANCH });
    if (!Array.isArray(data) && data.type === 'file') {
      existingSha = data.sha;
    }
  } catch (err: any) {
    if (err.status !== 404) throw err;
  }

  if (existingSha) {
    await octokit.repos.deleteFile({
      owner: OWNER,
      repo: REPO,
      path,
      message,
      sha: existingSha,
      branch: BRANCH,
    });
  }
}

export async function getFileFromGitHub(path: string, token: string): Promise<string | null> {
  const octokit = new Octokit({ auth: token });
  try {
    const { data } = await octokit.repos.getContent({
      owner: OWNER,
      repo: REPO,
      path,
      ref: BRANCH,
    });
    if (!Array.isArray(data) && data.type === 'file' && data.content) {
      return Buffer.from(data.content, 'base64').toString('utf-8');
    }
  } catch (err: any) {
    if (err.status !== 404) throw err;
  }
  return null;
}

