import { NextResponse } from 'next/server';
import { createGitTransaction, FileMutation } from '@/lib/cmsDb';
import { checkSessionError } from "@/lib/sessionDb";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, pageKey, config, pageData, token: sessionToken } = body;

    if (!sessionToken || checkSessionError(sessionToken) !== null) {
      return NextResponse.json({ error: "Unauthorized session" }, { status: 401 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;
    const dataToSave = pageData !== undefined ? pageData : config;

    if (!token || !pageKey || dataToSave === undefined) {
      return NextResponse.json(
        { error: 'Missing GitHub Token, pageKey or pageData/config' },
        { status: 400 }
      );
    }

    let contentString = "";
    if (typeof dataToSave === "string") {
      try {
        JSON.parse(dataToSave);
        contentString = dataToSave;
      } catch (e) {
        return NextResponse.json({ error: 'Invalid JSON configuration format' }, { status: 400 });
      }
    } else {
      contentString = JSON.stringify(dataToSave, null, 2);
    }

    const mutations: FileMutation[] = [
      {
        path: `content/pages/${pageKey}.json`,
        content: contentString
      }
    ];

    await createGitTransaction(mutations, `CMS: Edit Page Config ${pageKey}`, token);
    return NextResponse.json({ success: true, message: 'Page config updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to save page config' }, { status: 500 });
  }
}
