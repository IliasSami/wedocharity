import type { Metadata } from "next";
import { ZakatView, getZakatMetadata } from "@/components/views/ActionViews";

export const metadata: Metadata = getZakatMetadata("en");

export default function Page() {
  return <ZakatView locale="en" />;
}
