import { Metadata } from "next";
import { getProjects } from "@/lib/contentParser";
import SuccessClient from "./SuccessClient";

export const metadata: Metadata = {
  title: "Donation Submitted",
  description: "Thank you for your 100% direct contribution to We Do Charity Foundation.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SuccessPage() {
  const projects = getProjects();
  return <SuccessClient projects={projects} />;
}
