import { NextResponse } from "next/server";
import { getDonations } from "@/lib/donationsDb";
import { checkSessionError } from "@/lib/sessionDb";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const token = url.searchParams.get("token");

    if (!token) {
      return NextResponse.json({ error: "Session token is missing" }, { status: 401 });
    }

    const errReason = checkSessionError(token);
    if (errReason !== null) {
      return NextResponse.json({ error: `Unauthorized: ${errReason}` }, { status: 401 });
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
