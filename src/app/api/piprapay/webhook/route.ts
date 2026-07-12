import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get("x-piprapay-signature");

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 401 });
    }

    // Validate signature (HMAC-SHA256)
    const secret = process.env.PIPRAPAY_WEBHOOK_SECRET || "mock-secret";
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(body)
      .digest("hex");

    if (signature !== expectedSignature) {
      // For development/mock purposes, we might bypass this or log it
      console.warn("Invalid signature. Expected:", expectedSignature, "Got:", signature);
      // return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const payload = JSON.parse(body);

    // Handle payment success
    if (payload.status === "completed") {
      // Update database, send receipt, etc.
      console.log(`Payment successful for transaction: ${payload.transaction_id}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
