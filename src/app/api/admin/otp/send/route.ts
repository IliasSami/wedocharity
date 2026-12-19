import { NextResponse } from "next/server";
import { ADMIN_EMAIL, generateOTP } from "@/lib/sessionDb";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    const normalized = String(email || "").trim().toLowerCase();

    if (normalized !== ADMIN_EMAIL) {
      return NextResponse.json(
        { error: "Access denied. Only the registered foundation administrator can sign in." },
        { status: 403 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return NextResponse.json(
        {
          error:
            "Email OTP service is not configured on this environment (missing RESEND_API_KEY). Sign in with your enrolled Passkey or configure RESEND_API_KEY in Vercel.",
        },
        { status: 503 }
      );
    }

    const { code, signature } = generateOTP(normalized);
    const resend = new Resend(resendKey);

    const { error } = await resend.emails.send({
      from: "We Do Charity Security <security@wedocharity.com>",
      to: [normalized],
      subject: `We Do Charity Admin Verification Code: ${code}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; border: 1px solid #e5e7eb; border-radius: 16px; background-color: #ffffff;">
          <p style="font-weight: 600; font-size: 16px; color: #0f172a; margin: 0 0 8px;">We Do Charity Foundation</p>
          <h2 style="color: #0f172a; font-size: 20px; font-weight: 600; margin: 0 0 12px;">Admin verification code</h2>
          <p style="color: #475569; font-size: 14px; line-height: 1.6; margin: 0 0 24px;">Enter this one time verification code in the Admin Desk. It expires in 5 minutes.</p>
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; text-align: center; margin-bottom: 24px;">
            <span style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 30px; font-weight: 700; letter-spacing: 6px; color: #0f172a;">${code}</span>
          </div>
          <p style="color: #94a3b8; font-size: 12px; line-height: 1.5; margin: 0;">If you did not request this login, no action is needed.</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend OTP error:", error);
      return NextResponse.json(
        { error: `Failed dispatching verification email: ${error.message}` },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Verification code sent to your registered inbox.",
      signature,
    });
  } catch (error: unknown) {
    console.error("OTP send error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
