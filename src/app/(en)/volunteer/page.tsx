import type { Metadata } from "next";
import { VolunteerView, getVolunteerMetadata } from "@/components/views/ActionViews";

export const metadata: Metadata = getVolunteerMetadata("en");

export default function Page() {
  return <VolunteerView locale="en" />;
}
