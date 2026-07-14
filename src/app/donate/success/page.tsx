import { Metadata } from "next";
import { getProjects } from "@/lib/contentParser";
import SuccessClient from "./SuccessClient";

export const metadata: Metadata = {
  title: "Donation Successful | We Do Charity",
  description: "Thank you for your generous donation to We Do Charity.",
  robots: {
    index: false,
    follow: false
  }
};

export default function SuccessPage() {
  const projects = getProjects();
  return <SuccessClient projects={projects} />;
}
