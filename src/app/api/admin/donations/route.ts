import { NextResponse } from "next/server";
import { getDonations } from "@/lib/donationsDb";

export async function GET(req: Request) {
  try {
    // Authenticate admin requests via basic passphrase comparison
    const url = new URL(req.url);
    const pass = url.searchParams.get("passphrase");
    const expected = process.env.ADMIN_PASSPHRASE || "admin123";

    if (!pass || pass !== expected) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const donations = getDonations();
    // Sort transactions by newest first
    const sorted = [...donations].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return NextResponse.json({ donations: sorted });
  } catch (error) {
    console.error("Admin ledger retrieval error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
