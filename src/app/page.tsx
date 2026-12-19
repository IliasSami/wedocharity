import { Metadata } from "next";
import HomeClient from "./HomeClient";
import { getHomeSchema } from "@/lib/schemaGenerator";
import {
  getBlogs,
  getConfig,
  getGlobalStats,
  getNews,
  getPillars,
  getProjects,
} from "@/lib/contentParser";

import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "We Do Charity Foundation | 100% Direct Mutual Aid in Bangladesh",
  absoluteTitle: true,
  description:
    "Audited 100% direct-donation mutual aid collective in Bangladesh. Explore 19 verified campaigns, 6 impact focus areas, 3D spatial operations, Zakat food rations, and rural infrastructure.",
  path: "/",
  keywords: [
    "we do charity bangladesh",
    "100 percent direct donation charity",
    "zero overhead ngo bangladesh",
    "zakat and mutual aid sirajganj moulvibazar",
  ],
});

export default function Home() {
  const homeSchema = getHomeSchema();
  const config = getConfig();
  const stats = getGlobalStats();
  const projects = getProjects();
  const pillars = getPillars();
  const latestBlogs = getBlogs().slice(0, 6);
  const latestNews = getNews().slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <HomeClient
        config={config}
        stats={stats}
        projects={projects}
        pillars={pillars}
        latestBlogs={latestBlogs}
        latestNews={latestNews}
      />
    </>
  );
}
