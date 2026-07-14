import { NextResponse } from 'next/server';
import { deleteFileFromGitHub } from '@/lib/cmsDb';
import { checkSessionError } from "@/lib/sessionDb";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, slug, token: sessionToken } = body;

    if (!sessionToken || checkSessionError(sessionToken) !== null) {
      return NextResponse.json({ error: "Unauthorized session" }, { status: 401 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;

    if (!token || !slug) {
      return NextResponse.json(
        { error: 'Missing GitHub Token or Update Slug' },
        { status: 400 }
      );
    }

    const path = `content/updates/${slug}.json`;
    await deleteFileFromGitHub(path, `CMS: Delete Update ${slug}`, token);
    return NextResponse.json({ success: true, message: 'Update deleted successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to delete update' }, { status: 500 });
  }
}
