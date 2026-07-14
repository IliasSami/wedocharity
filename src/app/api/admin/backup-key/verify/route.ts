import { NextResponse } from "next/server";
import { createSession } from "@/lib/sessionDb";
import { createGitTransaction, FileMutation, getFileFromGitHub } from "@/lib/cmsDb";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const { key, githubToken } = await req.json();

    if (!key) {
      return NextResponse.json({ error: "Missing backup key" }, { status: 400 });
    }

    const token = process.env.GITHUB_CMS_PAT || githubToken;

    const backupKeysPath = path.join(process.cwd(), "content", "backup-keys.json");
    let data: any = null;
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
      } catch (e) {
        console.error("Failed to read backup keys locally:", e);
      }
    }

    if (!data || !Array.isArray(data.keys)) {
      return NextResponse.json({ error: "Backup keys store not found or corrupted" }, { status: 500 });
    }

    const keyIndex = data.keys.findIndex((k: any) => k.key === key.trim());

    if (keyIndex === -1) {
      return NextResponse.json({ error: "Invalid backup key" }, { status: 400 });
    }

    const keyData = data.keys[keyIndex];
    if (keyData.used) {
      return NextResponse.json({ error: "Backup key has already been used" }, { status: 400 });
    }

    // Mark key as used
    data.keys[keyIndex].used = true;

    // Save locally only if not on Vercel
    if (process.env.VERCEL !== "1") {
      try {
        fs.writeFileSync(backupKeysPath, JSON.stringify(data, null, 2), "utf-8");
      } catch (err) {
        console.error("Local write failed:", err);
      }
    }

    // Commit to GitHub if token available
    if (token) {
      const mutations: FileMutation[] = [
        {
          path: "content/backup-keys.json",
          content: JSON.stringify(data, null, 2)
        }
      ];
      try {
        await createGitTransaction(mutations, `CMS: Consume Backup Key ${key}`, token);
      } catch (gitErr) {
        console.error("Git backup key update error:", gitErr);
      }
    }

    // Generate secure session token
    const sessionToken = createSession("ilias@wedocharity.com");

    return NextResponse.json({ success: true, token: sessionToken });
  } catch (error: any) {
    console.error("Backup key verify error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
