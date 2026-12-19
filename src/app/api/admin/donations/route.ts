import { NextResponse } from "next/server";
import { getDonations } from "@/lib/donationsDb";
import { requireAdminSession } from "@/lib/sessionDb";

export async function GET(req: Request) {
  try {
    const auth = requireAdminSession(req);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const donations = getDonations();
    const sorted = [...donations].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return NextResponse.json({ donations: sorted });
  } catch (error) {
    console.error("Admin ledger retrieval error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
