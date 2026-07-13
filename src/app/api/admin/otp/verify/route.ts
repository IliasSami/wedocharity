import { NextResponse } from "next/server";
import { verifyOTP, createSession } from "@/lib/sessionDb";

export async function POST(req: Request) {
  try {
    const { email, code, signature } = await req.json();

    if (!email || !code || !signature) {
      return NextResponse.json({ error: "Missing verification parameters" }, { status: 400 });
    }

    const emailClean = email.trim().toLowerCase();
    if (emailClean !== "ilias@wedocharity.com") {
      return NextResponse.json({ error: "Access denied." }, { status: 403 });
    }

    const isValid = verifyOTP(emailClean, code.trim(), signature);

    if (!isValid) {
      return NextResponse.json({ error: "Invalid or expired verification code." }, { status: 400 });
    }

    // Generate secure session token
    const token = createSession(emailClean);

    return NextResponse.json({ success: true, token });
  } catch (error) {
    console.error("OTP verification error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
