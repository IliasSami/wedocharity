import { NextResponse } from "next/server";
import { generateRegistrationOptions } from "@simplewebauthn/server";
import { checkSessionError } from "@/lib/sessionDb";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const token = url.searchParams.get("token");

    if (!token || checkSessionError(token) !== null) {
      return NextResponse.json({ error: "Unauthorized session" }, { status: 401 });
    }

    const host = req.headers.get("host") || "localhost:3000";
    const rpID = host.split(":")[0];

    const options = await generateRegistrationOptions({
      rpName: "We Do Charity",
      rpID,
      userID: new TextEncoder().encode("ilias@wedocharity.com"),
      userName: "ilias@wedocharity.com",
      userDisplayName: "Ilias Ahmed",
      attestationType: "none",
      authenticatorSelection: {
        residentKey: "required",
        userVerification: "preferred",
      },
    });

    const response = NextResponse.json(options);
    
    // Save challenge in a cookie
    response.cookies.set("wdc_reg_challenge", options.challenge, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 300, // 5 mins
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Passkey registration options error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate registration options" }, { status: 500 });
  }
}
