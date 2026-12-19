import { NextResponse } from "next/server";
import { createGitTransaction, FileMutation } from "@/lib/cmsDb";
import { requireAdminSession } from "@/lib/sessionDb";
import { invalidateContentCache } from "@/lib/contentParser";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, pageKey, config, pageData, token: sessionToken } = body;

    const auth = requireAdminSession(request, sessionToken);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;
    const dataToSave = pageData !== undefined ? pageData : config;
    const cleanKey = path.basename(String(pageKey || "")).replace(/[^a-zA-Z0-9_-]/g, "");

    if (!token || !cleanKey || dataToSave === undefined) {
      return NextResponse.json(
        { error: "Missing GitHub Token, pageKey or pageData/config" },
        { status: 400 }
      );
    }

    let contentString = "";
    if (typeof dataToSave === "string") {
      try {
        JSON.parse(dataToSave);
        contentString = dataToSave;
      } catch {
        return NextResponse.json(
          { error: "Invalid JSON configuration format" },
          { status: 400 }
        );
      }
    } else {
      contentString = JSON.stringify(dataToSave, null, 2);
    }

    const mutations: FileMutation[] = [
      {
        path: `content/pages/${cleanKey}.json`,
        content: contentString,
      },
    ];

    await createGitTransaction(mutations, `CMS: Edit Page Config ${cleanKey}`, token);
    invalidateContentCache();

    return NextResponse.json({
      success: true,
      message: "Page config updated successfully",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to save page config" },
      { status: 500 }
    );
  }
}
