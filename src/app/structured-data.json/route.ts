import { NextResponse } from 'next/server';
import { getStructuredDataSchema } from '@/lib/schemaGenerator';

export async function GET() {
  const schema = getStructuredDataSchema();
  return NextResponse.json(schema);
}
