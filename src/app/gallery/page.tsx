import { projects } from "@/data/siteData";
import { getGallerySchema } from "@/lib/schemaGenerator";
import GalleryClient from "./GalleryClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Media Gallery & Fieldwork Photos",
  description: "Explore the visual transparency of We Do Charity. View our comprehensive media gallery, impact photos, and fieldwork videos from across Bangladesh.",
  alternates: {
    canonical: "https://wedocharity.com/gallery"
  },
  openGraph: {
    title: "Media Gallery & Fieldwork Photos",
    description: "Explore the visual transparency of We Do Charity. View our comprehensive media gallery, impact photos, and fieldwork videos from across Bangladesh.",
    url: "https://wedocharity.com/gallery",
    images: [{ url: "/wedocharity_og_cover_branded.jpg", width: 1200, height: 630, alt: "We Do Charity Impact" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Media Gallery & Fieldwork Photos",
    description: "Explore the visual transparency of We Do Charity. View our comprehensive media gallery, impact photos, and fieldwork videos from across Bangladesh.",
    images: ["/wedocharity_og_cover_branded.jpg"]
  }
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
