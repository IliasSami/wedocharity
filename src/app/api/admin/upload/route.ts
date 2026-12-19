import { NextResponse } from "next/server";
import { uploadImageToGitHub } from "@/lib/cmsDb";
import { requireAdminSession } from "@/lib/sessionDb";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { githubToken, base64Data, filename, folder, token: sessionToken } = body;

    const auth = requireAdminSession(request, sessionToken);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const gitToken = process.env.GITHUB_CMS_PAT || githubToken;
    if (!gitToken || !base64Data || !filename || !folder) {
      return NextResponse.json(
        { error: "Missing GitHub token, base64Data, filename, or folder" },
        { status: 400 }
      );
    }

    const safeFilename = path.basename(String(filename)).replace(/[^a-zA-Z0-9._-]/g, "_");
    const safeFolder = String(folder)
      .split("/")
      .map((seg) => seg.replace(/[^a-zA-Z0-9_-]/g, ""))
      .filter(Boolean)
      .join("/");

    if (!safeFilename || !safeFolder) {
      return NextResponse.json({ error: "Invalid filename or folder" }, { status: 400 });
    }

    const publicUrl = await uploadImageToGitHub(base64Data, safeFilename, safeFolder, gitToken);
    return NextResponse.json({ success: true, url: publicUrl });
  } catch (error: any) {
    console.error("Error uploading image:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload image" },
      { status: 500 }
    );
  }
}
