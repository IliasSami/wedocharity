import { NextResponse } from "next/server";
import crypto from "crypto";
import { getDonations, saveDonations } from "@/lib/donationsDb";

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get("x-piprapay-signature")?.trim();
    const secret = process.env.PIPRAPAY_WEBHOOK_SECRET;

    if (!secret) {
      return NextResponse.json(
        { error: "Webhook verification secret is not configured" },
        { status: 503 }
      );
    }

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 401 });
    }

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(body)
      .digest("hex");

    const sigBuf = Buffer.from(signature, "hex");
    const expBuf = Buffer.from(expectedSignature, "hex");

    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
    }

    const payload = JSON.parse(body);

    if (payload.status === "completed" && payload.transaction_id) {
      const donations = getDonations();
      const exists = donations.some((d) => d.transactionId === String(payload.transaction_id));
      if (!exists) {
        donations.push({
          id: "DON-" + crypto.randomBytes(4).toString("hex").toUpperCase(),
          name: String(payload.full_name || "PipraPay Donor"),
          email: String(payload.email_mobile || "donor@wedocharity.com"),
          phone: String(payload.phone || "N/A"),
          amount: Number(payload.amount) || 0,
          projectId: String(payload.metadata?.projectId || "general"),
          projectName: String(payload.metadata?.projectName || "General Support Fund"),
          paymentMethod: "piprapay",
          transactionId: String(payload.transaction_id),
          status: "approved",
          timestamp: new Date().toISOString(),
        });
        saveDonations(donations);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
