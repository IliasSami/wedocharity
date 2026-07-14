import { NextResponse } from 'next/server';
import { createGitTransaction, FileMutation } from '@/lib/cmsDb';
import { UpdateSchema } from '@/lib/schemaValidator';
import { checkSessionError } from "@/lib/sessionDb";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, updateData, token: sessionToken } = body;

    if (!sessionToken || checkSessionError(sessionToken) !== null) {
      return NextResponse.json({ error: "Unauthorized session" }, { status: 401 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;

    if (!token || !updateData) {
      return NextResponse.json(
        { error: 'Missing GitHub Token or updateData' },
        { status: 400 }
      );
    }

    // Validation
    try {
      UpdateSchema.parse(updateData);
    } catch (valErr: any) {
      return NextResponse.json({ error: 'Schema validation failed', details: valErr.errors }, { status: 400 });
    }

    const slug = String(updateData.slug);
    const mutations: FileMutation[] = [
      {
        path: `content/updates/${slug}.json`,
        content: JSON.stringify(updateData, null, 2)
      }
    ];

    await createGitTransaction(mutations, `CMS: Edit Update ${slug}`, token);
    return NextResponse.json({ success: true, message: 'Update updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to save update' }, { status: 500 });
  }
}
