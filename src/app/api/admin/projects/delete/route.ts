import { NextResponse } from 'next/server';
import { deleteFileFromGitHub, createGitTransaction, FileMutation } from '@/lib/cmsDb';
import { checkSessionError } from "@/lib/sessionDb";
import { calculateGlobalStats } from '@/lib/eventLedger';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, id, token: sessionToken } = body;

    if (!sessionToken || checkSessionError(sessionToken) !== null) {
      return NextResponse.json({ error: "Unauthorized session" }, { status: 401 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;

    if (!token || !id) {
      return NextResponse.json(
        { error: 'Missing GitHub Token or Project ID' },
        { status: 400 }
      );
    }

    const projectId = String(id);
    const path = `content/projects/project-${projectId}.json`;

    // Recalculate global stats without the deleted project
    const statsContent = calculateGlobalStats(undefined, projectId);

    // 1. Delete the project file
    await deleteFileFromGitHub(path, `CMS: Delete Project ${projectId}`, token);

    // 2. Commit the new stats
    const mutations: FileMutation[] = [
      {
        path: `content/global-stats.json`,
        content: statsContent
      }
    ];
    await createGitTransaction(mutations, `CMS: Update global stats after deleting Project ${projectId}`, token);

    return NextResponse.json({ success: true, message: 'Project deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting project:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to delete project' },
      { status: 500 }
    );
  }
}
