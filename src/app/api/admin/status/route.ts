import { NextResponse } from 'next/server';
import { checkSessionError } from '@/lib/sessionDb';
import { getFileFromGitHub } from '@/lib/cmsDb';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const token = url.searchParams.get("token");

    if (!token) {
      return NextResponse.json({ error: "Session token is missing" }, { status: 401 });
    }

    const errReason = checkSessionError(token);
    if (errReason !== null) {
      return NextResponse.json({ error: `Unauthorized: ${errReason}` }, { status: 401 });
    }

    let passkeysEnrolled = false;
    const gitToken = process.env.GITHUB_CMS_PAT;
    let loadedFromGit = false;

    if (gitToken) {
      try {
        const gitContent = await getFileFromGitHub("content/passkeys.json", gitToken);
        if (gitContent) {
          const data = JSON.parse(gitContent);
          const list = Array.isArray(data) ? data : (data && Array.isArray(data.passkeys) ? data.passkeys : []);
          if (list.length > 0) {
            passkeysEnrolled = true;
          }
          loadedFromGit = true;
        }
      } catch (err) {
        console.error("Failed to load passkeys from GitHub for status check:", err);
      }
    }

    if (!loadedFromGit) {
      try {
        const passkeysPath = path.join(process.cwd(), 'content', 'passkeys.json');
        if (fs.existsSync(passkeysPath)) {
          const data = JSON.parse(fs.readFileSync(passkeysPath, 'utf8'));
          const list = Array.isArray(data) ? data : (data && Array.isArray(data.passkeys) ? data.passkeys : []);
          if (list.length > 0) {
            passkeysEnrolled = true;
          }
        }
      } catch (e) {
        console.error("Error checking passkeys.json:", e);
      }
    }

    return NextResponse.json({
      isGitTokenConfigured: !!process.env.GITHUB_CMS_PAT,
      passkeysEnrolled,
      githubConfigured: !!process.env.GITHUB_CMS_PAT,
      vercelConfigured: !!process.env.VERCEL,
      vercelStatus: process.env.VERCEL ? "Active (Production/Preview)" : "Local Development",
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to retrieve status" }, { status: 500 });
  }
}
