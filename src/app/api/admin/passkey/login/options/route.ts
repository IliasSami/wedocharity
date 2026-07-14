import { NextResponse } from "next/server";
import { generateAuthenticationOptions } from "@simplewebauthn/server";
import { getFileFromGitHub } from "@/lib/cmsDb";
import fs from "fs";
import path from "path";

export async function GET(req: Request) {
  try {
    const host = req.headers.get("host") || "localhost:3000";
    const rpID = host.split(":")[0];

    // Load passkeys to see if any are registered
    const passkeyDbPath = path.join(process.cwd(), "content", "passkeys.json");
    const gitToken = process.env.GITHUB_CMS_PAT;
    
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
      } catch (e) {}
    }

    let allowCredentials = undefined;
    if (passkeys.length > 0) {
      allowCredentials = passkeys.map((p: any) => ({
        id: p.credentialID,
        type: "public-key" as const,
        transports: p.transports,
      }));
    }

    const options = await generateAuthenticationOptions({
      rpID,
      allowCredentials,
      userVerification: "preferred",
    });

    const response = NextResponse.json(options);

    // Save auth challenge in a cookie
    response.cookies.set("wdc_auth_challenge", options.challenge, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 300, // 5 mins
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Passkey auth options error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate login options" }, { status: 500 });
  }
}
