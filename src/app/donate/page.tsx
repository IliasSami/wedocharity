import { Metadata } from "next";
import DonateClient from "./DonateClient";

export const metadata: Metadata = {
  title: "Donate to We Do Charity | 100% Transparent Mutual Aid",
  description: "Make a zero-overhead donation to We Do Charity. Support winter relief, education, and community rehabilitation in Bangladesh with full transparent tracking.",
};

export default function DonatePage() {
  return <DonateClient />;
}
