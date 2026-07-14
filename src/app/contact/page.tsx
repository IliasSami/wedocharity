import { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the founders of We Do Charity directly. Inquire about our transparency reports, audit trails, or how to get involved as a fieldwork volunteer in Bangladesh.",
  alternates: {
    canonical: "https://wedocharity.com/contact"
  },
  openGraph: {
    title: "Contact",
    description: "Contact the founders of We Do Charity directly. Inquire about our transparency reports, audit trails, or how to get involved as a fieldwork volunteer in Bangladesh.",
    url: "https://wedocharity.com/contact",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact",
    description: "Contact the founders of We Do Charity directly. Inquire about our transparency reports, audit trails, or how to get involved as a fieldwork volunteer in Bangladesh.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
};

export default function ContactPage() {
  return <ContactClient />;
}
