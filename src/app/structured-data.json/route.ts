import { NextResponse } from "next/server";
import { getStructuredDataSchema } from "@/lib/schemaGenerator";

export const dynamic = "force-static";

export async function GET() {
  const schema = getStructuredDataSchema();
  return NextResponse.json(schema, {
    headers: {
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
