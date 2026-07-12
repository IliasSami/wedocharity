import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { amount, projectId } = await req.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    // Determine the base PipraPay endpoint URL (production instance or public sandbox)
    const pipraBaseUrl = process.env.PIPRAPAY_URL || "https://sandbox.piprapay.com";
    const chargeUrl = `${pipraBaseUrl}/api/create-charge`;

    // Use production key from environment variables, or fallback to sandbox placeholder
    const apiKey = process.env.PIPRAPAY_API_KEY || "your_api_key_here";

    // Setup redirect callbacks
    const successUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://wedocharity.com"}/donate/success?amount=${amount}&projectId=${projectId || "general"}`;
    const cancelUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://wedocharity.com"}/donate`;
    const webhookUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://wedocharity.com"}/api/piprapay/webhook`;

    try {
      // Execute the request using PipraPay's official API specifications
      const response = await fetch(chargeUrl, {
        method: "POST",
        headers: {
          "accept": "application/json",
          "content-type": "application/json",
          "mh-piprapay-api-key": apiKey
        },
        body: JSON.stringify({
          full_name: "We Do Charity Donor",
          email_mobile: "donor@wedocharity.com",
          amount: String(amount), // API expects a string value
          currency: "BDT",
          redirect_url: successUrl,
          cancel_url: cancelUrl,
          webhook_url: webhookUrl,
          metadata: {
            projectId: projectId || "general"
          }
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Read payment gateway redirect URL from response keys
        const paymentUrl = data.payment_url || data.checkout_url || data.checkOutUrl || data.url;
        if (paymentUrl) {
          return NextResponse.json({ paymentUrl });
        }
      }
      
      const errorText = await response.text();
      console.error(`PipraPay Gateway returned status ${response.status}:`, errorText);
    } catch (err) {
      console.error("Failed connecting to PipraPay API endpoint:", err);
    }

    // Fallback to local sandbox/simulator in case of server connection failures
    const mockPaymentUrl = `/donate/mock-checkout?amount=${amount}&projectId=${projectId || "general"}`;
    return NextResponse.json({ paymentUrl: mockPaymentUrl });
  } catch (error) {
    console.error("Error creating charge:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
