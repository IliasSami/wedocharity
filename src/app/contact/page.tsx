import { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact We Do Charity | Get in Touch",
  description: "Contact the founders of We Do Charity directly. Inquire about our transparency reports, audit trails, or how to get involved as a fieldwork volunteer in Bangladesh.",
};

export default function ContactPage() {
  return <ContactClient />;
}
