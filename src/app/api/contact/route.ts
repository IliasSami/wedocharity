import { NextResponse } from "next/server";
import crypto from "crypto";
import { ContactSubmissionSchema } from "@/lib/schemaValidator";
import { saveInquiry } from "@/lib/submissionsDb";
import { ADMIN_EMAIL, escapeHtml } from "@/lib/sessionDb";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ContactSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all fields with a valid email and message." },
        { status: 400 }
      );
    }

    const inquiry = {
      id: "INQ-" + crypto.randomBytes(4).toString("hex").toUpperCase(),
      name: parsed.data.name.trim(),
      email: parsed.data.email.trim().toLowerCase(),
      subject: parsed.data.subject.trim(),
      message: parsed.data.message.trim(),
      createdAt: new Date().toISOString(),
    };

    saveInquiry(inquiry);

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        const resend = new Resend(resendKey);
        await resend.emails.send({
          from: "We Do Charity Contact <no-reply@wedocharity.com>",
          to: [ADMIN_EMAIL],
          replyTo: inquiry.email,
          subject: `[WDC Inquiry ${inquiry.id}] ${inquiry.subject}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; padding: 24px;">
              <h2 style="margin: 0 0 12px;">New Contact Inquiry (${escapeHtml(inquiry.id)})</h2>
              <p><strong>From:</strong> ${escapeHtml(inquiry.name)} (${escapeHtml(inquiry.email)})</p>
              <p><strong>Subject:</strong> ${escapeHtml(inquiry.subject)}</p>
              <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
              <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(inquiry.message)}</p>
            </div>
          `,
        });
      } catch (err) {
        console.error("Contact notification email error:", err);
      }
    }

    return NextResponse.json({
      success: true,
      referenceId: inquiry.id,
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
