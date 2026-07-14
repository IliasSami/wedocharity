import { NextResponse } from "next/server";
import { verifyOTP, createSession } from "@/lib/sessionDb";
import { createGitTransaction, getFileFromGitHub } from "@/lib/cmsDb";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, code, signature, githubToken } = body;

    if (!email || !code) {
      return NextResponse.json({ error: "Missing email or code" }, { status: 400 });
    }

    const emailClean = email.trim().toLowerCase();
    if (emailClean !== "ilias@wedocharity.com") {
      return NextResponse.json({ error: "Access denied." }, { status: 403 });
    }

    // Check backup keys first
    const codeClean = code.trim().toUpperCase();
    const backupKeysPath = path.join(process.cwd(), "content", "backup-keys.json");
    const gitToken = process.env.GITHUB_CMS_PAT || githubToken;
    let isBackupKeyValid = false;
    let backupKeysData: any = null;
    let loadedFromGit = false;

    if (gitToken) {
      try {
        const gitContent = await getFileFromGitHub("content/backup-keys.json", gitToken);
        if (gitContent) {
          backupKeysData = JSON.parse(gitContent);
          loadedFromGit = true;
        }
      } catch (err) {
        console.error("Failed to load backup keys from GitHub:", err);
      }
    }

    if (!loadedFromGit && fs.existsSync(backupKeysPath)) {
      try {
        backupKeysData = JSON.parse(fs.readFileSync(backupKeysPath, "utf-8"));
      } catch (e) {
        console.error("Error reading or parsing backup keys:", e);
      }
    }

    if (backupKeysData && Array.isArray(backupKeysData.keys)) {
      const keyIndex = backupKeysData.keys.findIndex(
        (k: any) => k.key.trim().toUpperCase() === codeClean && !k.used
      );
      if (keyIndex !== -1) {
        backupKeysData.keys[keyIndex].used = true;
        isBackupKeyValid = true;
      }
    }

    if (isBackupKeyValid) {
      if (process.env.VERCEL !== "1") {
        try {
          fs.writeFileSync(backupKeysPath, JSON.stringify(backupKeysData, null, 2), "utf-8");
        } catch (err) {
          console.error("Local write failed:", err);
        }
      }

      if (gitToken) {
        try {
          const mutations = [
            {
              path: "content/backup-keys.json",
              content: JSON.stringify(backupKeysData, null, 2),
            },
          ];
          await createGitTransaction(mutations, "CMS: Use backup key", gitToken);
        } catch (gitErr) {
          console.error("Failed to commit backup-keys.json to GitHub:", gitErr);
        }
      }

      const sessionToken = createSession("ilias@wedocharity.com");
      return NextResponse.json({ success: true, token: sessionToken });
    }

    // Fallback to OTP verification
    if (!signature) {
      return NextResponse.json({ error: "Missing signature or invalid backup key" }, { status: 400 });
    }

    const isValid = verifyOTP(emailClean, code.trim(), signature);

    if (!isValid) {
      return NextResponse.json({ error: "Invalid or expired verification code." }, { status: 400 });
    }

    const token = createSession(emailClean);

    return NextResponse.json({ success: true, token });
  } catch (error) {
    console.error("OTP verification error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
