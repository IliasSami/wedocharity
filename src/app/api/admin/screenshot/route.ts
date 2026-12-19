import { NextResponse } from "next/server";
import { getScreenshot, getDonations } from "@/lib/donationsDb";
import { requireAdminSession } from "@/lib/sessionDb";

export async function GET(req: Request) {
  try {
    const auth = requireAdminSession(req);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing receipt ID" }, { status: 400 });
    }

    const donations = getDonations();
    const donation = donations.find((d) => d.id === id);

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
