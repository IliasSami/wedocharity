import { NextResponse } from "next/server";
import { getScreenshot, getDonations } from "@/lib/donationsDb";
import { checkSessionError } from "@/lib/sessionDb";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");
    const id = searchParams.get("id");

    if (!token || !id) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    const errReason = checkSessionError(token);
    if (errReason !== null) {
      return NextResponse.json({ error: `Unauthorized: ${errReason}` }, { status: 401 });
    }

    const donations = getDonations();
    const donation = donations.find(d => d.id === id);

    if (!donation || !donation.screenshotFile) {
      return NextResponse.json({ error: "Screenshot not found" }, { status: 404 });
    }

    const base64Data = getScreenshot(donation.screenshotFile);
    if (!base64Data) {
      return NextResponse.json({ error: "Screenshot file missing" }, { status: 404 });
    }

    return NextResponse.json({ success: true, image: base64Data });
  } catch (err) {
    console.error("Screenshot fetch error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
