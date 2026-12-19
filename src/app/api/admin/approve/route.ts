import { NextResponse } from "next/server";
import { getDonations, saveDonations, deleteScreenshot } from "@/lib/donationsDb";
import { Resend } from "resend";
import { escapeHtml, requireAdminSession } from "@/lib/sessionDb";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id, action, token } = body;

    const auth = requireAdminSession(req, token);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    if (!id || !action || !["approve", "reject"].includes(action)) {
      return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
    }

    const donations = getDonations();
    const index = donations.findIndex((d) => d.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Donation record not found" }, { status: 404 });
    }

    const donation = donations[index];
    donation.status = action === "approve" ? "approved" : "rejected";
    donations[index] = donation;

    if (donation.screenshotFile) {
      deleteScreenshot(donation.screenshotFile);
      donation.screenshotFile = undefined;
    }

    const saved = saveDonations(donations);
    if (!saved) {
      return NextResponse.json({ error: "Failed to write updates to database" }, { status: 500 });
    }

    let emailSent = false;
    const resendKey = process.env.RESEND_API_KEY;

    if (resendKey) {
      try {
        const resend = new Resend(resendKey);
        const safeName = escapeHtml(donation.name);
        const safeId = escapeHtml(donation.id);
        const safeTrx = escapeHtml(donation.transactionId);
        const safeMethod = escapeHtml(donation.paymentMethod.toUpperCase());
        const safeProject = escapeHtml(donation.projectName);
        const formattedAmount = Number(donation.amount).toLocaleString();

        const isApproved = action === "approve";
        const emailSubject = isApproved
          ? `Contribution Verified & Approved | We Do Charity`
          : `Contribution Verification Update | We Do Charity`;

        const emailHtml = isApproved
          ? `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 28px; border: 1px solid #e5e7eb; border-radius: 16px;">
              <h2 style="color: #059669; margin-top: 0;">We Do Charity Ledger Receipt</h2>
              <p>Dear <strong>${safeName}</strong>,</p>
              <p>Your contribution of <strong>৳${formattedAmount} BDT</strong> has been verified against our statements and logged to the public ledger.</p>
              <div style="background-color: #f8fafc; padding: 16px; border-radius: 12px; margin: 20px 0; font-family: ui-monospace, monospace; font-size: 13px;">
                <p style="margin: 4px 0;"><strong>Receipt ID:</strong> ${safeId}</p>
                <p style="margin: 4px 0;"><strong>Transaction Ref:</strong> ${safeTrx}</p>
                <p style="margin: 4px 0;"><strong>Method:</strong> ${safeMethod}</p>
                <p style="margin: 4px 0;"><strong>Fund allocation:</strong> ${safeProject}</p>
                <p style="margin: 4px 0;"><strong>Status:</strong> Approved &amp; Logged</p>
              </div>
              <p>Under our <strong>100% donation policy</strong>, zero administrative or gateway fees are deducted from your contribution.</p>
              <p>Inspect the live public ledger at <a href="https://wedocharity.com/dashboard" style="color: #059669;">wedocharity.com/dashboard</a>.</p>
            </div>
          `
          : `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 28px; border: 1px solid #e5e7eb; border-radius: 16px;">
              <h2 style="color: #dc2626; margin-top: 0;">We Do Charity Verification Update</h2>
              <p>Dear <strong>${safeName}</strong>,</p>
              <p>We could not match your contribution submission of <strong>৳${formattedAmount} BDT</strong> against the transaction reference provided.</p>
              <div style="background-color: #f8fafc; padding: 16px; border-radius: 12px; margin: 20px 0; font-family: ui-monospace, monospace; font-size: 13px;">
                <p style="margin: 4px 0;"><strong>Receipt ID:</strong> ${safeId}</p>
                <p style="margin: 4px 0;"><strong>Transaction Ref:</strong> ${safeTrx}</p>
                <p style="margin: 4px 0;"><strong>Method:</strong> ${safeMethod}</p>
                <p style="margin: 4px 0;"><strong>Fund allocation:</strong> ${safeProject}</p>
              </div>
              <p>If there was a typo in your transaction ID, please contact us at <strong>ilias@wedocharity.com</strong> with your payment confirmation screenshot.</p>
            </div>
          `;

        const { error } = await resend.emails.send({
          from: "We Do Charity <no-reply@wedocharity.com>",
          to: [donation.email],
          subject: emailSubject,
          html: emailHtml,
        });

        if (!error) {
          emailSent = true;
        } else {
          console.error("Resend approval email error:", error);
        }
      } catch (err) {
        console.error("Email notification execution failed:", err);
      }
    }

    return NextResponse.json({ success: true, status: donation.status, emailSent });
  } catch (error) {
    console.error("Approval transaction failed:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
