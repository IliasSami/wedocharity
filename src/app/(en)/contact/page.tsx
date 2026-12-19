import type { Metadata } from "next";
import { ContactView, getContactMetadata } from "@/components/views/ActionViews";

export const metadata: Metadata = getContactMetadata("en");

export default function Page() {
  return <ContactView locale="en" />;
}
