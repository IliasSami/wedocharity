import { projects } from "@/data/siteData";
import { getGallerySchema } from "@/lib/schemaGenerator";
import GalleryClient from "./GalleryClient";

export const metadata = {
  title: "Media Gallery | We Do Charity",
  description: "View the media gallery and impact photos from our projects across Bangladesh.",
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
