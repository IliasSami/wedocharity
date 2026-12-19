import { NextResponse } from "next/server";
import { createGitTransaction, FileMutation } from "@/lib/cmsDb";
import { ProjectSchema } from "@/lib/schemaValidator";
import { calculateGlobalStats } from "@/lib/eventLedger";
import { requireAdminSession } from "@/lib/sessionDb";
import { getProjectById, invalidateContentCache } from "@/lib/contentParser";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, projectData, token: sessionToken } = body;

    const auth = requireAdminSession(request, sessionToken);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;
    if (!token || !projectData) {
      return NextResponse.json(
        { error: "Missing GitHub Token or projectData" },
        { status: 400 }
      );
    }

    const cleanId = path.basename(String(projectData.id || "")).replace(/[^a-zA-Z0-9_-]/g, "");
    if (!cleanId) {
      return NextResponse.json({ error: "Invalid project ID" }, { status: 400 });
    }

    // Merge onto existing project JSON so rich bilingual / story / breakdown fields are preserved
    const existing = getProjectById(cleanId) || {};
    const mergedProject = {
      ...existing,
      ...projectData,
      id: cleanId,
      url: `/projects/${cleanId}`,
    };

    const parsed = ProjectSchema.safeParse(mergedProject);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Schema validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const newGlobalStats = calculateGlobalStats(parsed.data);
    const mutations: FileMutation[] = [
      {
        path: `content/projects/project-${cleanId}.json`,
        content: JSON.stringify(parsed.data, null, 2),
      },
      {
        path: `content/global-stats.json`,
        content: newGlobalStats,
      },
    ];

    await createGitTransaction(
      mutations,
      `CMS: Edit Project ${cleanId} and update global ledger`,
      token
    );
    invalidateContentCache();

    return NextResponse.json({
      success: true,
      message: "Project and ledger updated successfully",
    });
  } catch (error: any) {
    console.error("Error saving project:", error);
    return NextResponse.json(
      { error: error.message || "Failed to save project" },
      { status: 500 }
    );
  }
}
