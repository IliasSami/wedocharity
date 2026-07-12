import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { amount } = await req.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    // Mocking PipraPay API call
    // In production, you would call your self-hosted PipraPay instance here
    // Example: await fetch(`${process.env.PIPRAPAY_URL}/api/charge/create`, ...)
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Return a mock checkout URL (this would come from PipraPay response)
    const mockPaymentUrl = `/donate/mock-checkout?amount=${amount}`;

    return NextResponse.json({ paymentUrl: mockPaymentUrl });
  } catch (error) {
    console.error("Error creating charge:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
