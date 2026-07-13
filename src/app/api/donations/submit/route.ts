import { NextResponse } from "next/server";
import { getDonations, saveDonations, Donation, saveScreenshot } from "@/lib/donationsDb";
import { projects } from "@/data/siteData";

export async function POST(req: Request) {
  try {
    const { name, email, phone, amount, projectId, paymentMethod, transactionId, screenshot } = await req.json();

    if (!name || !email || !phone || !amount || amount <= 0 || !paymentMethod || !transactionId || !screenshot) {
      return NextResponse.json({ error: "Missing or invalid payment parameters, screenshot required" }, { status: 400 });
    }

    const donations = getDonations();

    // Verify if this transaction ID is already registered to avoid duplication
    const duplicate = donations.some(d => d.transactionId.trim() === transactionId.trim());
    if (duplicate) {
      return NextResponse.json({ error: "This transaction ID has already been submitted." }, { status: 400 });
    }

    const matchProject = projects.find(p => p.id === projectId);
    const projectName = matchProject ? matchProject.name : "General Support Fund";

    const newDonation: Donation = {
      id: "DON-" + Math.random().toString(36).substring(2, 10).toUpperCase(),
      name,
      email,
      phone,
      amount: Number(amount),
      projectId: projectId || "general",
      projectName,
      paymentMethod,
      transactionId: transactionId.trim(),
      status: "pending",
      timestamp: new Date().toISOString()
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

    return NextResponse.json({ success: true, donation: newDonation });
  } catch (error) {
    console.error("Error submitting manual donation:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
export async function GET() {
  // Let public client read aggregate dynamic donations
  const donations = getDonations();
  const approvedOnly = donations.filter(d => d.status === "approved");
  return NextResponse.json(
    { donations: approvedOnly },
    {
      headers: {
        "Cache-Control": "public, max-age=10, s-maxage=60, stale-while-revalidate=60"
      }
    }
  );
}
