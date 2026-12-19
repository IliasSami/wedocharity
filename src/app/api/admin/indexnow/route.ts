import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/sessionDb";
import {
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  getAllCanonicalSiteUrls,
  submitUrlsToIndexNow,
} from "@/lib/indexNow";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const auth = requireAdminSession(req, body?.token);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const validBodyUrls = Array.isArray(body?.urls)
      ? body.urls.filter((u: unknown): u is string => typeof u === "string")
      : [];
    const requestedUrls: string[] =
      validBodyUrls.length > 0 ? validBodyUrls : getAllCanonicalSiteUrls();

    const results = await submitUrlsToIndexNow(requestedUrls);
    return NextResponse.json({
      success: results.some((r) => r.ok),
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      submittedCount: results[0]?.submittedCount ?? 0,
      results,
    });
  } catch (err) {
    console.error("IndexNow submission failed:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
