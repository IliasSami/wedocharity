import { NextResponse } from "next/server";
import { verifyRegistrationResponse } from "@simplewebauthn/server";
import { requireAdminSession } from "@/lib/sessionDb";
import { createGitTransaction, FileMutation, getFileFromGitHub } from "@/lib/cmsDb";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { credential, token: sessionToken, githubToken } = body;

    const auth = requireAdminSession(req, sessionToken);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    if (!credential) {
      return NextResponse.json({ error: "Missing credential" }, { status: 400 });
    }

    const host = req.headers.get("host") || "localhost:3000";
    const rpID = host.split(":")[0];
    const origin = host.includes("localhost") ? `http://${host}` : `https://${host}`;

    const cookieHeader = req.headers.get("cookie") || "";
    const challenge = cookieHeader
      .split(";")
      .find((c: string) => c.trim().startsWith("wdc_reg_challenge="))
      ?.split("=")[1];

    if (!challenge) {
      return NextResponse.json(
        { error: "Registration challenge not found or expired" },
        { status: 400 }
      );
    }

    const verification = await verifyRegistrationResponse({
      response: credential,
      expectedChallenge: challenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      requireUserVerification: false,
    });

    if (!verification.verified || !verification.registrationInfo) {
      return NextResponse.json({ error: "Verification failed" }, { status: 400 });
    }

    const regCred = verification.registrationInfo.credential;
    const credentialID =
      typeof regCred.id === "string"
        ? regCred.id
        : Buffer.from(regCred.id as any).toString("base64url");
    const credentialPublicKey = Buffer.from(regCred.publicKey).toString("base64url");
    const counter = regCred.counter;

    const passkeyDbPath = path.join(process.cwd(), "content", "passkeys.json");
    const gitToken = process.env.GITHUB_CMS_PAT || githubToken;

    let passkeys: any[] = [];
    let loadedFromGit = false;

    if (gitToken) {
      try {
        const gitContent = await getFileFromGitHub("content/passkeys.json", gitToken);
        if (gitContent) {
          passkeys = JSON.parse(gitContent);
          loadedFromGit = true;
        }
      } catch (err) {
        console.error("Failed to load passkeys from GitHub:", err);
      }
    }

    if (!loadedFromGit && fs.existsSync(passkeyDbPath)) {
      try {
        passkeys = JSON.parse(fs.readFileSync(passkeyDbPath, "utf-8"));
      } catch {
        passkeys = [];
      }
    }

    passkeys.push({
      credentialID,
      credentialPublicKey,
      counter,
      transports: regCred.transports || [],
      registeredAt: new Date().toISOString(),
    });

    if (process.env.VERCEL !== "1") {
      try {
        fs.writeFileSync(passkeyDbPath, JSON.stringify(passkeys, null, 2), "utf-8");
      } catch (err) {
        console.error("Local write failed:", err);
      }
    }

    if (gitToken) {
      const mutations: FileMutation[] = [
        {
          path: "content/passkeys.json",
          content: JSON.stringify(passkeys, null, 2),
        },
      ];
      try {
        await createGitTransaction(mutations, "CMS: Add Passkey", gitToken);
      } catch (err) {
        console.error("Git error saving passkey:", err);
      }
    }

    const response = NextResponse.json({ success: true });
    response.cookies.set("wdc_reg_challenge", "", { maxAge: 0, path: "/" });
    return response;
  } catch (error: any) {
    console.error("Passkey registration verification error:", error);
    return NextResponse.json(
      { error: error.message || "Verification failed" },
      { status: 500 }
    );
  }
}
