import { NextResponse } from "next/server";
import { deleteFileFromGitHub } from "@/lib/cmsDb";
import { requireAdminSession } from "@/lib/sessionDb";
import { invalidateContentCache } from "@/lib/contentParser";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, slug, token: sessionToken } = body;

    const auth = requireAdminSession(request, sessionToken);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;
    const cleanSlug = path.basename(String(slug || "")).replace(/[^a-zA-Z0-9_-]/g, "");

    if (!token || !cleanSlug) {
      return NextResponse.json(
        { error: "Missing GitHub Token or Slug" },
        { status: 400 }
      );
    }

    await deleteFileFromGitHub(
      `content/updates/${cleanSlug}.json`,
      `CMS: Delete Update ${cleanSlug}`,
      token
    );
    invalidateContentCache();

    return NextResponse.json({ success: true, message: "Update deleted successfully" });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to delete update" },
      { status: 500 }
    );
  }
}
