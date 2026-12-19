import { NextResponse } from "next/server";
import crypto from "crypto";
import { AidApplicationSchema } from "@/lib/schemaValidator";
import { saveAidNomination } from "@/lib/submissionsDb";
import { ADMIN_EMAIL, escapeHtml } from "@/lib/sessionDb";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = AidApplicationSchema.safeParse({
      ...body,
      estimatedNeedBdt: Number(body?.estimatedNeedBdt || 0),
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            "Please provide valid applicant details, location, micro-grant track, and a household summary of at least 20 characters.",
        },
        { status: 400 }
      );
    }

    const nomination = {
      id: "AID-" + crypto.randomBytes(4).toString("hex").toUpperCase(),
      applicantName: parsed.data.applicantName.trim(),
      applicantRole: parsed.data.applicantRole,
      phone: parsed.data.phone.trim(),
      email: parsed.data.email ? parsed.data.email.trim().toLowerCase() : undefined,
      district: parsed.data.district.trim(),
      villageOrUnion: parsed.data.villageOrUnion.trim(),
      track: parsed.data.track,
      estimatedNeedBdt: parsed.data.estimatedNeedBdt,
      householdSummary: parsed.data.householdSummary.trim(),
      status: "submitted" as const,
      createdAt: new Date().toISOString(),
    };

    saveAidNomination(nomination);

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        const resend = new Resend(resendKey);
        await resend.emails.send({
          from: "We Do Charity Field Desk <no-reply@wedocharity.com>",
          to: [ADMIN_EMAIL],
          subject: `[WDC Aid Nomination ${nomination.id}] ${nomination.track} (${nomination.district})`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 620px; padding: 24px;">
              <h2 style="margin: 0 0 12px;">Community Aid / Micro-Grant Nomination (${escapeHtml(nomination.id)})</h2>
              <p><strong>Track:</strong> ${escapeHtml(nomination.track)}</p>
              <p><strong>Applicant:</strong> ${escapeHtml(nomination.applicantName)} (${escapeHtml(nomination.applicantRole)})</p>
              <p><strong>Contact:</strong> ${escapeHtml(nomination.phone)} ${nomination.email ? `• ${escapeHtml(nomination.email)}` : ""}</p>
              <p><strong>Location:</strong> ${escapeHtml(nomination.villageOrUnion)}, ${escapeHtml(nomination.district)}</p>
              <p><strong>Estimated Need:</strong> ৳${nomination.estimatedNeedBdt.toLocaleString()} BDT</p>
              <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
              <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(nomination.householdSummary)}</p>
            </div>
          `,
        });
      } catch (err) {
        console.error("Aid nomination email error:", err);
      }
    }

    return NextResponse.json({
      success: true,
      referenceId: nomination.id,
    });
  } catch (err) {
    console.error("Apply API error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
