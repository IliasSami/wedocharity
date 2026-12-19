import { NextResponse } from "next/server";
import { buildKnowledgeGraphPayload } from "@/lib/knowledgeGraph";

export const dynamic = "force-static";

export async function GET() {
  const payload = buildKnowledgeGraphPayload();
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
