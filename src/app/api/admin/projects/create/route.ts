import { NextResponse } from 'next/server';
import { saveProjectToGitHub } from '@/lib/cmsDb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, projectData } = body;

    if (!githubToken || !projectData) {
      return NextResponse.json(
        { error: 'Missing githubToken or projectData' },
        { status: 400 }
      );
    }

    await saveProjectToGitHub(projectData, githubToken);

    return NextResponse.json({ success: true, message: 'Project saved successfully' });
  } catch (error: any) {
    console.error('Error saving project:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to save project' },
      { status: 500 }
    );
  }
}
