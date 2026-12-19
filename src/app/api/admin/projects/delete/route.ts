import { NextResponse } from "next/server";
import { deleteFileFromGitHub, createGitTransaction, FileMutation } from "@/lib/cmsDb";
import { requireAdminSession } from "@/lib/sessionDb";
import { calculateGlobalStats } from "@/lib/eventLedger";
import { invalidateContentCache } from "@/lib/contentParser";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, id, token: sessionToken } = body;

    const auth = requireAdminSession(request, sessionToken);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;
    const projectId = path.basename(String(id || "")).replace(/[^a-zA-Z0-9_-]/g, "");

    if (!token || !projectId) {
      return NextResponse.json(
        { error: "Missing GitHub Token or Project ID" },
        { status: 400 }
      );
    }

    const statsContent = calculateGlobalStats(undefined, projectId);
    await deleteFileFromGitHub(
      `content/projects/project-${projectId}.json`,
      `CMS: Delete Project ${projectId}`,
      token
    );

    const mutations: FileMutation[] = [
      {
        path: `content/global-stats.json`,
        content: statsContent,
      },
    ];
    await createGitTransaction(
      mutations,
      `CMS: Update global stats after deleting Project ${projectId}`,
      token
    );
    invalidateContentCache();

    return NextResponse.json({ success: true, message: "Project deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting project:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete project" },
      { status: 500 }
    );
  }
}
