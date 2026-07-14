import { NextResponse } from "next/server";
import { verifyAuthenticationResponse } from "@simplewebauthn/server";
import { createSession } from "@/lib/sessionDb";
import { createGitTransaction, FileMutation, getFileFromGitHub } from "@/lib/cmsDb";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { credential, githubToken } = body;

    if (!credential) {
      return NextResponse.json({ error: "Missing credential" }, { status: 400 });
    }

    const host = req.headers.get("host") || "localhost:3000";
    const rpID = host.split(":")[0];
    const origin = host.includes("localhost") ? `http://${host}` : `https://${host}`;

    // Get expected challenge from cookie
    const cookieHeader = req.headers.get("cookie") || "";
    const authChallengeCookie = cookieHeader
      .split(";")
      .find((c: string) => c.trim().startsWith("wdc_auth_challenge="))
      ?.split("=")[1];

    const challenge = authChallengeCookie;

    if (!challenge) {
      return NextResponse.json({ error: "Authentication challenge not found or expired" }, { status: 400 });
    }

    // Load passkeys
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
      } catch (e) {
        passkeys = [];
      }
    }

    if (passkeys.length === 0) {
      return NextResponse.json({ error: "No passkeys registered on the server" }, { status: 400 });
    }

    const passkeyIndex = passkeys.findIndex((p: any) => p.credentialID === credential.id);

    if (passkeyIndex === -1) {
      return NextResponse.json({ error: "Credential ID not recognized" }, { status: 400 });
    }

    const passkey = passkeys[passkeyIndex];

    const verification = await verifyAuthenticationResponse({
      response: credential,
      expectedChallenge: challenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      requireUserVerification: false,
      credential: {
        id: passkey.credentialID,
        publicKey: Buffer.from(passkey.credentialPublicKey, "base64url"),
        counter: passkey.counter,
        transports: passkey.transports,
      },
    });

    if (!verification.verified) {
      return NextResponse.json({ error: "Verification failed" }, { status: 400 });
    }

    // Update counter
    passkeys[passkeyIndex].counter = verification.authenticationInfo.newCounter;
    
    if (process.env.VERCEL !== "1") {
      try {
        fs.writeFileSync(passkeyDbPath, JSON.stringify(passkeys, null, 2), "utf-8");
      } catch (err) {
        console.error("Local write failed:", err);
      }
    }

    // Commit to GitHub if token available
    if (gitToken) {
      const mutations: FileMutation[] = [
        {
          path: "content/passkeys.json",
          content: JSON.stringify(passkeys, null, 2)
        }
      ];
      try {
        await createGitTransaction(mutations, "CMS: Update Passkey Counter", gitToken);
      } catch (err) {
        console.error("Git error updating passkey counter:", err);
      }
    }

    // Generate secure session token
    const sessionToken = createSession("ilias@wedocharity.com");

    const response = NextResponse.json({ success: true, token: sessionToken });
    // Clear challenge cookie
    response.cookies.set("wdc_auth_challenge", "", { maxAge: 0, path: "/" });

    return response;
  } catch (error: any) {
    console.error("Passkey login verification error:", error);
    return NextResponse.json({ error: error.message || "Verification failed" }, { status: 500 });
  }
}
