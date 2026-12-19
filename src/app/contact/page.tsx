import { Metadata } from "next";
import ContactClient from "./ContactClient";
import { getConfig } from "@/lib/contentParser";
import { getContactSchema } from "@/lib/schemaGenerator";

import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Co-Founder Operations Desk",
  description:
    "Contact the co-founders of We Do Charity directly at our Mirpur, Dhaka headquarters regarding audit trails, Zakat verification, batch partnerships, or volunteering.",
  path: "/contact",
  keywords: [
    "contact we do charity dhaka",
    "mirpur charity office bangladesh",
    "ilias@wedocharity.com",
  ],
});

export default function ContactPage() {
  const config = getConfig();
  const contactSchema = getContactSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <ContactClient config={config} />
    </>
  );
}
