import { NextResponse } from "next/server";
import { generateOTP } from "@/lib/sessionDb";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || email.trim().toLowerCase() !== "ilias@wedocharity.com") {
      return NextResponse.json({ error: "Access denied. Only the master admin can log in." }, { status: 403 });
    }

    const { code, signature } = generateOTP(email.trim().toLowerCase());

    const resendKey = process.env.RESEND_API_KEY || "re_AQ36i5vi_C5yrUEU5R5Ug1RnCb9ohquBj";
    const resend = new Resend(resendKey);

    const { error } = await resend.emails.send({
      from: "We Do Charity Security <security@wedocharity.com>",
      to: [email.trim().toLowerCase()],
      subject: `Admin Login Verification Code: ${code}`,
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 30px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #ffffff;">
          <div style="text-align: center; margin-bottom: 20px;">
            <span style="font-weight: 900; font-size: 20px; letter-spacing: -0.5px;">We Do Charity</span>
          </div>
          <h2 style="color: #111111; font-size: 20px; font-weight: bold; margin-bottom: 10px; text-align: center;">Verification Code</h2>
          <p style="color: #666666; font-size: 14px; text-align: center; margin-bottom: 24px;">Use the following One-Time Password (OTP) to log into the Admin Desk. This code expires in 5 minutes.</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 24px;">
            <span style="font-family: monospace; font-size: 32px; font-weight: 950; letter-spacing: 6px; color: #111111;">${code}</span>
          </div>

          <p style="color: #999999; font-size: 11px; text-align: center; line-height: 1.5;">If you did not attempt to access the We Do Charity Admin Panel, please ignore this email or contact support if you suspect unauthorized access.</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API code send error:", error);
      return NextResponse.json({ 
        error: `Failed to dispatch code: ${error.message} (Code: ${error.name})` 
      }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "Verification code sent to registered inbox.", signature });
  } catch (error: any) {
    console.error("OTP send error:", error);
    return NextResponse.json({ error: `Internal Server Error: ${error.message || error}` }, { status: 500 });
  }
}
