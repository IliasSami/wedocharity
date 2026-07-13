import { projects } from "@/data/siteData";
import { getGallerySchema } from "@/lib/schemaGenerator";
import GalleryClient from "./GalleryClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Media Gallery & Fieldwork Photos | We Do Charity",
  description: "Explore the visual transparency of We Do Charity. View our comprehensive media gallery, impact photos, and fieldwork videos from across Bangladesh.",
};

export default function GalleryPage() {
  const allMedia = projects.flatMap((project) => 
    project.images.map((img) => ({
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
