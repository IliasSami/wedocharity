import { NextResponse } from "next/server";
import {
  ADMIN_EMAIL,
  attachSessionCookie,
  createSession,
  hashBackupKey,
} from "@/lib/sessionDb";
import { createGitTransaction, FileMutation, getFileFromGitHub } from "@/lib/cmsDb";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const { key, githubToken } = await req.json();

    if (!key || typeof key !== "string") {
      return NextResponse.json({ error: "Missing backup key" }, { status: 400 });
    }

    const candidateHash = hashBackupKey(key);

    // Check server environment variable hashes first
    const envHashes = (process.env.ADMIN_BACKUP_KEY_HASHES || "")
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    if (envHashes.includes(candidateHash)) {
      const sessionToken = createSession(ADMIN_EMAIL);
      const res = NextResponse.json({ success: true, token: sessionToken });
      return attachSessionCookie(res, sessionToken);
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;
    const backupKeysPath = path.join(process.cwd(), "content", "backup-keys.json");
    let data: { keys?: Array<{ hash?: string; used?: boolean }> } | null = null;
    let loadedFromGit = false;

    if (token) {
      try {
        const gitContent = await getFileFromGitHub("content/backup-keys.json", token);
        if (gitContent) {
          data = JSON.parse(gitContent);
          loadedFromGit = true;
        }
      } catch (err) {
        console.error("Failed to load backup keys from GitHub:", err);
      }
    }

    if (!loadedFromGit && fs.existsSync(backupKeysPath)) {
      try {
        data = JSON.parse(fs.readFileSync(backupKeysPath, "utf-8"));
      } catch {
        data = null;
      }
    }

    if (!data || !Array.isArray(data.keys)) {
      return NextResponse.json(
        { error: "No hashed backup keys are enrolled on this server." },
        { status: 400 }
      );
    }

    const keyIndex = data.keys.findIndex(
      (k) => typeof k.hash === "string" && k.hash.toLowerCase() === candidateHash
    );

    if (keyIndex === -1) {
      return NextResponse.json({ error: "Invalid backup key" }, { status: 400 });
    }

    if (data.keys[keyIndex].used) {
      return NextResponse.json({ error: "Backup key has already been used" }, { status: 400 });
    }

    data.keys[keyIndex].used = true;

    if (process.env.VERCEL !== "1") {
      try {
        fs.writeFileSync(backupKeysPath, JSON.stringify(data, null, 2), "utf-8");
      } catch (err) {
        console.error("Local write failed:", err);
      }
    }

    if (token) {
      const mutations: FileMutation[] = [
        {
          path: "content/backup-keys.json",
          content: JSON.stringify(data, null, 2),
        },
      ];
      try {
        await createGitTransaction(mutations, "CMS: Consume hashed backup key", token);
      } catch (gitErr) {
        console.error("Git backup key update error:", gitErr);
      }
    }

    const sessionToken = createSession(ADMIN_EMAIL);
    const res = NextResponse.json({ success: true, token: sessionToken });
    return attachSessionCookie(res, sessionToken);
  } catch (error: unknown) {
    console.error("Backup key verify error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
