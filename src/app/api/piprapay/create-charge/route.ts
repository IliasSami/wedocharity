import { NextResponse } from "next/server";
import { z } from "zod";

const ChargeSchema = z.object({
  amount: z.coerce.number().finite().min(10).max(10_000_000),
  projectId: z.string().trim().min(1).max(120).optional().default("general"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ChargeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid donation amount or campaign" }, { status: 400 });
    }

    const { amount, projectId } = parsed.data;
    const apiKey = process.env.PIPRAPAY_API_KEY?.trim();

    if (!apiKey) {
      if (process.env.NODE_ENV === "production") {
        return NextResponse.json(
          { error: "Automated payment gateway is currently disabled. Please use manual mobile banking transfer." },
          { status: 503 }
        );
      }
      const mockUrl = `/donate/mock-checkout?amount=${encodeURIComponent(String(amount))}&projectId=${encodeURIComponent(projectId)}`;
      return NextResponse.json({ paymentUrl: mockUrl });
    }

    const pipraBaseUrl = process.env.PIPRAPAY_URL || "https://sandbox.piprapay.com";
    const chargeUrl = `${pipraBaseUrl}/api/create-charge`;
    const siteBase = process.env.NEXT_PUBLIC_SITE_URL || "https://wedocharity.com";

    const successUrl = `${siteBase}/donate/success?amount=${encodeURIComponent(String(amount))}&projectId=${encodeURIComponent(projectId)}`;
    const cancelUrl = `${siteBase}/donate`;
    const webhookUrl = `${siteBase}/api/piprapay/webhook`;

    try {
      const response = await fetch(chargeUrl, {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          "mh-piprapay-api-key": apiKey,
        },
        body: JSON.stringify({
          full_name: "We Do Charity Donor",
          email_mobile: "ilias@wedocharity.com",
          amount: String(amount),
          currency: "BDT",
          redirect_url: successUrl,
          cancel_url: cancelUrl,
          webhook_url: webhookUrl,
          metadata: { projectId },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const paymentUrl =
          data.payment_url || data.checkout_url || data.checkOutUrl || data.url;
        if (paymentUrl) {
          return NextResponse.json({ paymentUrl });
        }
      }
      console.error(`PipraPay Gateway returned status ${response.status}`);
    } catch (err) {
      console.error("Failed connecting to PipraPay API endpoint:", err);
    }

    if (process.env.NODE_ENV !== "production") {
      const mockPaymentUrl = `/donate/mock-checkout?amount=${encodeURIComponent(String(amount))}&projectId=${encodeURIComponent(projectId)}`;
      return NextResponse.json({ paymentUrl: mockPaymentUrl });
    }

    return NextResponse.json(
      { error: "Unable to initialize gateway session. Please use direct mobile banking transfer." },
      { status: 502 }
    );
  } catch (error) {
    console.error("Error creating charge:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
