import { NextResponse } from "next/server";
import { getDonations, saveDonations, deleteScreenshot } from "@/lib/donationsDb";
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

    // Auto-delete the screenshot to free up server space
    if (donation.screenshotFile) {
      deleteScreenshot(donation.screenshotFile);
      // Optional: remove the reference from the donation object
      donation.screenshotFile = undefined;
      saveDonations(donations); // Re-save to clear the reference
    }

    // Trigger Email Notification via Resend
    let emailSent = false;
    const resendKey = process.env.RESEND_API_KEY || "re_AQ36i5vi_C5yrUEU5R5Ug1RnCb9ohquBj";
    
    if (resendKey) {
      try {
        const resend = new Resend(resendKey);
        
        const isApproved = action === "approve";
        const emailSubject = isApproved 
          ? `Contribution Verified & Approved | We Do Charity`
          : `Contribution Verification Declined | We Do Charity`;
          
        const emailHtml = isApproved 
          ? `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 12px;">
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
              
              <p>You can inspect this transaction live on our public audit log: <a href="https://wedocharity.vercel.app/dashboard" style="color: #2e7d32; text-decoration: underline;">Transparency Ledger Dashboard</a>.</p>
              
              <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 30px 0;" />
              <p style="font-size: 11px; color: #777; text-align: center;">This is a system generated transaction confirmation email. Please do not reply directly to this message.</p>
            </div>
          `
          : `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 12px;">
              <h2 style="color: #c62828; text-align: center; border-bottom: 2px solid #eaeaea; padding-bottom: 15px;">We Do Charity Verification Update</h2>
              <p>Dear <strong>${donation.name}</strong>,</p>
              <p>We regret to inform you that we could not verify your recent contribution request of <strong>৳${donation.amount.toLocaleString()} BDT</strong> using the transaction reference ID you provided.</p>
              
              <div style="background-color: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0; font-family: monospace; font-size: 13px;">
                <p style="margin: 5px 0;"><strong>Receipt ID:</strong> ${donation.id}</p>
                <p style="margin: 5px 0;"><strong>Transaction Ref:</strong> ${donation.transactionId}</p>
                <p style="margin: 5px 0;"><strong>Method:</strong> ${donation.paymentMethod.toUpperCase()}</p>
                <p style="margin: 5px 0;"><strong>Fund allocation:</strong> ${donation.projectName}</p>
                <p style="margin: 5px 0;"><strong>Status:</strong> Declined / Unverified</p>
              </div>

              <p>If you believe this is an error, or if you typed the transaction ID incorrectly, please reply directly to this email or contact us at <strong>ilias@wedocharity.com</strong> with your payment confirmation screenshot. We are happy to help sort this out!</p>
              
              <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 30px 0;" />
              <p style="font-size: 11px; color: #777; text-align: center;">This is a security check email. You can reply directly to this inbox to resolve query claims.</p>
            </div>
          `;

        const { data, error } = await resend.emails.send({
          from: "We Do Charity <no-reply@wedocharity.com>",
          to: [donation.email],
          subject: emailSubject,
          html: emailHtml,
        });

        if (error) {
          console.error("Resend API failed:", error);
        } else {
          emailSent = true;
          console.log("Status email dispatched successfully:", data);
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
