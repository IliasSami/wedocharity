import crypto from "crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { getDonations, saveDonations, Donation, saveScreenshot } from "@/lib/donationsDb";
import { ADMIN_EMAIL, escapeHtml } from "@/lib/sessionDb";

const ManualDonationSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().regex(/^01[3-9]\d{8}$/, "Invalid Bangladeshi mobile number"),
  amount: z.coerce.number().finite().min(10).max(10_000_000),
  projectId: z.string().trim().min(1).max(120).optional().default("general"),
  projectName: z.string().trim().max(200).optional(),
  paymentMethod: z.enum(["bkash", "nagad", "upay", "bank"]),
  transactionId: z.string().trim().min(4).max(80),
  screenshot: z
    .string()
    .max(7_500_000, "Screenshot exceeds maximum 5MB limit")
    .regex(
      /^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+/=\r\n]+$/,
      "Screenshot must be a valid PNG, JPEG, or WebP base64 image"
    ),
});

function maskTransactionRef(ref: string | undefined): string {
  const clean = (ref || "").trim();
  if (clean.length <= 4) return "VERIFIED";
  return `${clean.slice(0, 2)}***${clean.slice(-3)}`;
}

export async function POST(req: Request) {
  try {
    const rawBody = await req.json();
    const parsed = ManualDonationSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid payment parameters" },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      phone,
      amount,
      projectId,
      projectName: reqProjectName,
      paymentMethod,
      transactionId,
      screenshot,
    } = parsed.data;

    const donations = getDonations();

    const duplicate = donations.some(
      (d) => d.transactionId.trim().toLowerCase() === transactionId.toLowerCase()
    );
    if (duplicate) {
      return NextResponse.json(
        { error: "This transaction ID has already been submitted." },
        { status: 400 }
      );
    }

    const projectName =
      reqProjectName || (projectId !== "general" ? `Project: ${projectId}` : "General Support Fund");

    const newDonation: Donation = {
      id: "DON-" + crypto.randomBytes(4).toString("hex").toUpperCase(),
      name,
      email,
      phone,
      amount,
      projectId,
      projectName,
      paymentMethod,
      transactionId,
      status: "pending",
      timestamp: new Date().toISOString(),
    };

    const savedFile = saveScreenshot(newDonation.id, screenshot);
    if (savedFile) {
      newDonation.screenshotFile = savedFile;
    }

    donations.push(newDonation);
    const saved = saveDonations(donations);

    if (!saved) {
      return NextResponse.json({ error: "Database write failure" }, { status: 500 });
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        const resend = new Resend(resendKey);
        const mimeMatch = screenshot.match(/^data:image\/(png|jpe?g|webp);base64,/);
        const ext = mimeMatch?.[1] === "jpeg" ? "jpg" : mimeMatch?.[1] || "png";
        const base64Body = screenshot.split(",")[1] || "";

        await resend.emails.send({
          from: "We Do Charity Ledger <no-reply@wedocharity.com>",
          to: [ADMIN_EMAIL],
          replyTo: newDonation.email,
          subject: `[WDC Contribution ${newDonation.id}] ৳${newDonation.amount.toLocaleString()} via ${newDonation.paymentMethod.toUpperCase()}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; padding: 24px;">
              <h2 style="margin: 0 0 12px;">New Manual Contribution Submitted (${escapeHtml(newDonation.id)})</h2>
              <p><strong>Donor:</strong> ${escapeHtml(newDonation.name)} (${escapeHtml(newDonation.email)} • ${escapeHtml(newDonation.phone)})</p>
              <p><strong>Amount:</strong> ৳${newDonation.amount.toLocaleString()} BDT</p>
              <p><strong>Method:</strong> ${escapeHtml(newDonation.paymentMethod.toUpperCase())}</p>
              <p><strong>Transaction ID:</strong> <code>${escapeHtml(newDonation.transactionId)}</code></p>
              <p><strong>Allocation:</strong> ${escapeHtml(newDonation.projectName)}</p>
              <p style="color: #64748b; font-size: 13px; margin-top: 16px;">Payment confirmation screenshot is attached to this dispatch.</p>
            </div>
          `,
          attachments: base64Body
            ? [
                {
                  filename: `${newDonation.id}-proof.${ext}`,
                  content: Buffer.from(base64Body, "base64"),
                },
              ]
            : undefined,
        });
      } catch (emailErr) {
        console.error("Manual donation admin email notification error:", emailErr);
      }
    }

    return NextResponse.json({
      success: true,
      donation: {
        id: newDonation.id,
        name: newDonation.name,
        email: newDonation.email,
        phone: newDonation.phone,
        amount: newDonation.amount,
        projectId: newDonation.projectId,
        projectName: newDonation.projectName,
        paymentMethod: newDonation.paymentMethod,
        transactionId: newDonation.transactionId,
      },
    });
  } catch (error) {
    console.error("Error submitting manual donation:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET() {
  const donations = getDonations();
  const approvedPublic = donations
    .filter((d) => d.status === "approved")
    .map((d) => ({
      id: d.id,
      amount: Number(d.amount) || 0,
      projectId: d.projectId,
      projectName: d.projectName,
      timestamp: d.timestamp,
      transactionId: maskTransactionRef(d.transactionId),
    }));

  return NextResponse.json(
    { donations: approvedPublic },
    {
      headers: {
        "Cache-Control": "public, max-age=10, s-maxage=60, stale-while-revalidate=60",
      },
    }
  );
}
