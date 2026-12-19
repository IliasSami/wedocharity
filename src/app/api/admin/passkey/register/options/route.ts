import { NextResponse } from "next/server";
import { generateRegistrationOptions } from "@simplewebauthn/server";
import { ADMIN_EMAIL, requireAdminSession } from "@/lib/sessionDb";

export async function GET(req: Request) {
  try {
    const auth = requireAdminSession(req);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const host = req.headers.get("host") || "localhost:3000";
    const rpID = host.split(":")[0];

    const options = await generateRegistrationOptions({
      rpName: "We Do Charity",
      rpID,
      userID: new TextEncoder().encode(ADMIN_EMAIL),
      userName: ADMIN_EMAIL,
      userDisplayName: "Ilias Ahmed",
      attestationType: "none",
      authenticatorSelection: {
        residentKey: "required",
        userVerification: "preferred",
      },
    });

    const response = NextResponse.json(options);
    response.cookies.set("wdc_reg_challenge", options.challenge, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 300,
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Passkey registration options error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate registration options" },
      { status: 500 }
    );
  }
}
