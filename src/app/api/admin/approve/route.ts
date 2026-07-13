import { NextResponse } from "next/server";
import { getDonations, saveDonations } from "@/lib/donationsDb";
import { Resend } from "resend";
import { checkSessionError } from "@/lib/sessionDb";

export async function POST(req: Request) {
  try {
    const { id, action, token } = await req.json();

    if (!token) {
      return NextResponse.json({ error: "Session token is missing" }, { status: 401 });
    }

    const errReason = checkSessionError(token);
    if (errReason !== null) {
      return NextResponse.json({ error: `Unauthorized: ${errReason}` }, { status: 401 });
    }

    if (!id || !action || !["approve", "reject"].includes(action)) {
      return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
    }

    const donations = getDonations();
    const index = donations.findIndex(d => d.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Donation record not found" }, { status: 404 });
    }

    const donation = donations[index];
    donation.status = action === "approve" ? "approved" : "rejected";
    donations[index] = donation;

    const saved = saveDonations(donations);
    if (!saved) {
      return NextResponse.json({ error: "Failed to write updates to database" }, { status: 500 });
    }

    // Trigger Email Notification via Resend if API Key is set
    let emailSent = false;
    if (process.env.RESEND_API_KEY) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const { data, error } = await resend.emails.send({
          from: "We Do Charity <no-reply@wedocharity.com>",
          to: [donation.email],
          subject: `Contribution Verified & Approved | We Do Charity`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; rounded-corners: 12px;">
              <h2 style="color: #2e7d32; text-align: center; border-bottom: 2px solid #eaeaea; padding-bottom: 15px;">We Do Charity Ledger Receipt</h2>
              <p>Dear <strong>${donation.name}</strong>,</p>
              <p>We are pleased to inform you that your contribution of <strong>৳${donation.amount.toLocaleString()} BDT</strong> has been successfully verified and approved.</p>
              
              <div style="background-color: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0; font-family: monospace; font-size: 13px;">
                <p style="margin: 5px 0;"><strong>Receipt ID:</strong> ${donation.id}</p>
                <p style="margin: 5px 0;"><strong>Transaction Ref:</strong> ${donation.transactionId}</p>
                <p style="margin: 5px 0;"><strong>Method:</strong> ${donation.paymentMethod.toUpperCase()}</p>
                <p style="margin: 5px 0;"><strong>Fund allocation:</strong> ${donation.projectName}</p>
                <p style="margin: 5px 0;"><strong>Status:</strong> Approved & Logged</p>
              </div>

              <p>In accordance with our <strong>100% donation policy</strong>, zero administrative fees have been deducted. The complete amount has been routed directly to support local supplies and beneficiary materials.</p>
              
              <p>You can inspect this transaction live on our public audit log: <a href="https://wedocharity.com/dashboard" style="color: #2e7d32; text-decoration: underline;">Transparency Ledger Dashboard</a>.</p>
              
              <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 30px 0;" />
              <p style="font-size: 11px; color: #777; text-align: center;">This is a system generated transaction confirmation email. Please do not reply directly to this message.</p>
            </div>
          `,
        });

        if (error) {
          console.error("Resend API failed:", error);
        } else {
          emailSent = true;
          console.log("Approval email dispatched successfully:", data);
        }
      } catch (err) {
        console.error("Email notification execution failed:", err);
      }
    } else {
      console.warn("Resend API key missing. Skipping notification dispatch.");
    }

    return NextResponse.json({ success: true, status: donation.status, emailSent });
  } catch (error) {
    console.error("Approval transaction failed:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
