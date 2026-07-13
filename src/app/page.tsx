import { Metadata } from "next";
import HomeClient from "./HomeClient";
import { getHomeSchema } from "@/lib/schemaGenerator";

export const metadata: Metadata = {
  title: "We Do Charity | 100% Transparent Mutual Aid in Bangladesh",
  description: "A transparent, youth-led mutual aid collective in Bangladesh providing zero-overhead winter relief, local education grants, and home rehabilitation."
};

export default function Home() {
  const homeSchema = getHomeSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <HomeClient />
    </>
  );
}
