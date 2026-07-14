import { NextResponse } from 'next/server';
import { createGitTransaction, FileMutation } from '@/lib/cmsDb';
import { ProjectSchema } from '@/lib/schemaValidator';
import { calculateGlobalStats } from '@/lib/eventLedger';
import { checkSessionError } from "@/lib/sessionDb";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, projectData, token: sessionToken } = body;

    if (!sessionToken || checkSessionError(sessionToken) !== null) {
      return NextResponse.json({ error: "Unauthorized session" }, { status: 401 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;

    if (!token || !projectData) {
      return NextResponse.json(
        { error: 'Missing GitHub Token or projectData' },
        { status: 400 }
      );
    }

    // 1. Validation Layer
    try {
      ProjectSchema.parse(projectData);
    } catch (valErr: any) {
      console.error('Validation error:', valErr.errors);
      return NextResponse.json({ error: 'Schema validation failed', details: valErr.errors }, { status: 400 });
    }

    // 2. Event Ledger (calculate new global stats)
    const newGlobalStats = calculateGlobalStats(projectData);

    // 3. Build Git Transaction
    const projectId = String(projectData.id);
    const mutations: FileMutation[] = [
      {
        path: `content/projects/project-${projectId}.json`,
        content: JSON.stringify(projectData, null, 2)
      },
      {
        path: `content/global-stats.json`,
        content: newGlobalStats
      }
    ];

    const message = `CMS: Edit Project ${projectId} and update global ledger`;
    await createGitTransaction(mutations, message, token);

    return NextResponse.json({ success: true, message: 'Project and ledger updated successfully' });
  } catch (error: any) {
    console.error('Error saving project:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to save project' },
      { status: 500 }
    );
  }
}
