import { NextResponse } from "next/server";
import { createGitTransaction, FileMutation } from "@/lib/cmsDb";
import { UpdateSchema } from "@/lib/schemaValidator";
import { requireAdminSession } from "@/lib/sessionDb";
import { invalidateContentCache } from "@/lib/contentParser";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, updateData, token: sessionToken } = body;

    const auth = requireAdminSession(request, sessionToken);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;
    if (!token || !updateData) {
      return NextResponse.json(
        { error: "Missing GitHub Token or updateData" },
        { status: 400 }
      );
    }

    const cleanSlug = path
      .basename(String(updateData.slug || ""))
      .replace(/[^a-zA-Z0-9_-]/g, "");
    if (!cleanSlug) {
      return NextResponse.json({ error: "Invalid update slug" }, { status: 400 });
    }

    const normalized = { ...updateData, slug: cleanSlug };
    const parsed = UpdateSchema.safeParse(normalized);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Schema validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const mutations: FileMutation[] = [
      {
        path: `content/updates/${cleanSlug}.json`,
        content: JSON.stringify(parsed.data, null, 2),
      },
    ];

    await createGitTransaction(mutations, `CMS: Publish Update ${cleanSlug}`, token);
    invalidateContentCache();

    return NextResponse.json({ success: true, message: "Update saved successfully" });
  } catch (error: any) {
    console.error("Error saving update:", error);
    return NextResponse.json(
      { error: error.message || "Failed to save update" },
      { status: 500 }
    );
  }
}
