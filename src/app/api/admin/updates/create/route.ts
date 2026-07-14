import { NextResponse } from 'next/server';
import { saveUpdateToGitHub } from '@/lib/cmsDb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, updateData } = body;

    if (!githubToken || !updateData) {
      return NextResponse.json(
        { error: 'Missing githubToken or updateData' },
        { status: 400 }
      );
    }

    await saveUpdateToGitHub(updateData, githubToken);

    return NextResponse.json({ success: true, message: 'Update saved successfully' });
  } catch (error: any) {
    console.error('Error saving update:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to save update' },
      { status: 500 }
    );
  }
}
