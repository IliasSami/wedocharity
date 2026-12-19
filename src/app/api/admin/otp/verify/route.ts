import { NextResponse } from "next/server";
import {
  ADMIN_EMAIL,
  attachSessionCookie,
  createSession,
  hashBackupKey,
  verifyOTP,
} from "@/lib/sessionDb";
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

    const emailClean = String(email).trim().toLowerCase();
    if (emailClean !== ADMIN_EMAIL) {
      return NextResponse.json({ error: "Access denied." }, { status: 403 });
    }

    const codeClean = String(code).trim();
    const candidateHash = hashBackupKey(codeClean);

    // 1. Check optional environment-configured backup key hashes (comma-separated SHA-256 hex)
    const envHashes = (process.env.ADMIN_BACKUP_KEY_HASHES || "")
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    if (envHashes.includes(candidateHash)) {
      const sessionToken = createSession(ADMIN_EMAIL);
      const res = NextResponse.json({ success: true, token: sessionToken });
      return attachSessionCookie(res, sessionToken);
    }

    // 2. Check hashed recovery entries in content/backup-keys.json
    const backupKeysPath = path.join(process.cwd(), "content", "backup-keys.json");
    const gitToken = process.env.GITHUB_CMS_PAT || githubToken;
    let backupKeysData: { keys?: Array<{ hash?: string; used?: boolean }> } | null = null;
    let loadedFromGit = false;

    if (gitToken) {
      try {
        const gitContent = await getFileFromGitHub("content/backup-keys.json", gitToken);
        if (gitContent) {
          backupKeysData = JSON.parse(gitContent);
          loadedFromGit = true;
        }
      } catch (err) {
        console.error("Failed reading backup-keys.json from GitHub:", err);
      }
    }

    if (!loadedFromGit && fs.existsSync(backupKeysPath)) {
      try {
        backupKeysData = JSON.parse(fs.readFileSync(backupKeysPath, "utf-8"));
      } catch {
        backupKeysData = null;
      }
    }

    if (backupKeysData && Array.isArray(backupKeysData.keys)) {
      const keyIndex = backupKeysData.keys.findIndex(
        (k) => typeof k.hash === "string" && k.hash.toLowerCase() === candidateHash && !k.used
      );
      if (keyIndex !== -1) {
        backupKeysData.keys[keyIndex].used = true;
        if (process.env.VERCEL !== "1") {
          try {
            fs.writeFileSync(backupKeysPath, JSON.stringify(backupKeysData, null, 2), "utf-8");
          } catch (err) {
            console.error("Local backup key write failed:", err);
          }
        }
        if (gitToken) {
          try {
            await createGitTransaction(
              [
                {
                  path: "content/backup-keys.json",
                  content: JSON.stringify(backupKeysData, null, 2),
                },
              ],
              "CMS: Mark hashed backup key used",
              gitToken
            );
          } catch (gitErr) {
            console.error("Failed committing backup-keys.json:", gitErr);
          }
        }

        const sessionToken = createSession(ADMIN_EMAIL);
        const res = NextResponse.json({ success: true, token: sessionToken });
        return attachSessionCookie(res, sessionToken);
      }
    }

    // 3. Standard HMAC OTP verification
    if (!signature) {
      return NextResponse.json({ error: "Missing OTP signature" }, { status: 400 });
    }

    const isValid = verifyOTP(emailClean, codeClean, String(signature));
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid or expired verification code." },
        { status: 400 }
      );
    }

    const token = createSession(emailClean);
    const res = NextResponse.json({ success: true, token });
    return attachSessionCookie(res, token);
  } catch (error) {
    console.error("OTP verification error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
