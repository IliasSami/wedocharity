import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { amount, projectId } = await req.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    // Hybrid Mode: If API key is present, process live payment
    if (process.env.PIPRAPAY_API_KEY) {
      const pipraUrl = process.env.PIPRAPAY_URL || "https://api.piprapay.com/v1/charge/create";
      try {
        const response = await fetch(pipraUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.PIPRAPAY_API_KEY}`
          },
          body: JSON.stringify({
            amount: Number(amount),
            currency: "BDT",
            order_id: `WDC_${Date.now()}`,
            customer_name: "We Do Charity Donor",
            customer_email: "donor@wedocharity.com",
            redirect_url: `https://wedocharity.com/donate/success?amount=${amount}&projectId=${projectId || "general"}`,
            webhook_url: `https://wedocharity.com/api/piprapay/webhook`,
            metadata: {
              projectId: projectId || "general"
            }
          })
        });

        if (response.ok) {
          const data = await response.json();
          const livePaymentUrl = data.payment_url || data.checkOutUrl || data.paymentUrl;
          if (livePaymentUrl) {
            return NextResponse.json({ paymentUrl: livePaymentUrl });
          }
        }
        console.error("PipraPay API responded with error, falling back to simulator");
      } catch (err) {
        console.error("Failed connecting to PipraPay Live Gateway, falling back to simulator", err);
      }
    }

    // Sandbox / Simulator Mode fallback
    await new Promise((resolve) => setTimeout(resolve, 600));
    const mockPaymentUrl = `/donate/mock-checkout?amount=${amount}&projectId=${projectId || "general"}`;

    return NextResponse.json({ paymentUrl: mockPaymentUrl });
  } catch (error) {
    console.error("Error creating charge:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
