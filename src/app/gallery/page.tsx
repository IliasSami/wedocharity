import { getProjects } from "@/lib/contentParser";
import { getGallerySchema } from "@/lib/schemaGenerator";
import GalleryClient from "./GalleryClient";
import { Metadata } from "next";

import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Field Media Archive (320+ Photos & Videos)",
  description:
    "Explore authentic field photography and Cloudflare R2 video dispatches across 19 audited We Do Charity campaigns in Bangladesh. Zero AI-generated imagery.",
  path: "/gallery",
  keywords: [
    "we do charity media gallery",
    "bangladesh fieldwork photos videos",
    "dignity first charity photography",
  ],
});

export default function GalleryPage() {
  const projects = getProjects();
  const allMedia = projects.flatMap((project: any) => 
    project.images.map((img: string) => ({
      src: img,
      projectName: project.name,
      projectId: project.id
    }))
  );

  const gallerySchema = getGallerySchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <GalleryClient allMedia={allMedia} />
    </>
  );
}
