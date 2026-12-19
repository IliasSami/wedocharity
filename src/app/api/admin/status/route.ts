import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/sessionDb";
import { getFileFromGitHub } from "@/lib/cmsDb";
import fs from "fs";
import path from "path";

export async function GET(request: Request) {
  try {
    const auth = requireAdminSession(request);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    let passkeysEnrolled = false;
    const gitToken = process.env.GITHUB_CMS_PAT;
    let loadedFromGit = false;

    if (gitToken) {
      try {
        const gitContent = await getFileFromGitHub("content/passkeys.json", gitToken);
        if (gitContent) {
          const data = JSON.parse(gitContent);
          const list = Array.isArray(data)
            ? data
            : data && Array.isArray(data.passkeys)
              ? data.passkeys
              : [];
          passkeysEnrolled = list.length > 0;
          loadedFromGit = true;
        }
      } catch (err) {
        console.error("Failed to load passkeys from GitHub for status check:", err);
      }
    }

    if (!loadedFromGit) {
      try {
        const passkeysPath = path.join(process.cwd(), "content", "passkeys.json");
        if (fs.existsSync(passkeysPath)) {
          const data = JSON.parse(fs.readFileSync(passkeysPath, "utf8"));
          const list = Array.isArray(data)
            ? data
            : data && Array.isArray(data.passkeys)
              ? data.passkeys
              : [];
          passkeysEnrolled = list.length > 0;
        }
      } catch {
        // ignore
      }
    }

    return NextResponse.json({
      isGitTokenConfigured: Boolean(process.env.GITHUB_CMS_PAT),
      passkeysEnrolled,
      githubConfigured: Boolean(process.env.GITHUB_CMS_PAT),
      resendConfigured: Boolean(process.env.RESEND_API_KEY),
      sessionSecretConfigured: Boolean(
        process.env.ADMIN_SESSION_SECRET || process.env.SESSION_SECRET
      ),
      vercelConfigured: Boolean(process.env.VERCEL),
      vercelStatus: process.env.VERCEL ? "Active (Production/Preview)" : "Local Development",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to retrieve status" },
      { status: 500 }
    );
  }
}
