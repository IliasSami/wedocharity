import { NextResponse } from 'next/server';
import { createGitTransaction, FileMutation } from '@/lib/cmsDb';
import { UpdateSchema } from '@/lib/schemaValidator';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, updateData } = body;

    const token = process.env.GITHUB_CMS_PAT || githubToken;

    if (!token || !updateData) {
      return NextResponse.json(
        { error: 'Missing GitHub Token or updateData' },
        { status: 400 }
      );
    }

    // 1. Validation Layer
    try {
      UpdateSchema.parse(updateData);
    } catch (valErr: any) {
      console.error('Validation error:', valErr.errors);
      return NextResponse.json({ error: 'Schema validation failed', details: valErr.errors }, { status: 400 });
    }

    // 2. Build Git Transaction
    const slug = String(updateData.slug);
    const mutations: FileMutation[] = [
      {
        path: `content/updates/${slug}.json`,
        content: JSON.stringify(updateData, null, 2)
      }
    ];

    const message = `CMS: Publish Update ${slug}`;
    await createGitTransaction(mutations, message, token);

    return NextResponse.json({ success: true, message: 'Update saved successfully' });
  } catch (error: any) {
    console.error('Error saving update:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to save update' },
      { status: 500 }
    );
  }
}
