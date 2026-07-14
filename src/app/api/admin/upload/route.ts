import { NextResponse } from 'next/server';
import { uploadImageToGitHub } from '@/lib/cmsDb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, base64Data, filename, folder } = body;

    if (!githubToken || !base64Data || !filename || !folder) {
      return NextResponse.json(
        { error: 'Missing githubToken, base64Data, filename, or folder' },
        { status: 400 }
      );
    }

    const publicUrl = await uploadImageToGitHub(base64Data, filename, folder, githubToken);

    return NextResponse.json({ success: true, url: publicUrl });
  } catch (error: any) {
    console.error('Error uploading image:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to upload image' },
      { status: 500 }
    );
  }
}
