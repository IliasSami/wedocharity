import { projects } from "@/data/siteData";
import { Camera } from "lucide-react";
import Image from "next/image";
import LazyVideo from "@/components/ui/LazyVideo";
import { getGallerySchema } from "@/lib/schemaGenerator";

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
      <div className="flex flex-col min-h-screen">
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 flex items-center">
            <Camera className="mr-4 h-10 w-10 md:h-14 md:w-14" /> Media Gallery
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl font-medium leading-relaxed">
            Visual transparency is at the core of our operations. Explore thousands of photos and videos from our grassroots efforts.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 bg-white dark:bg-black">
        <div className="container mx-auto max-w-6xl">
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {allMedia.map((media, idx) => (
              <div key={idx} className="break-inside-avoid relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 group">
                {media.src.match(/\.(mp4|mov)$/i) ? (
                  <LazyVideo src={media.src} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <Image 
                    src={media.src} 
                    alt={media.projectName} 
                    width={500} 
                    height={380}
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                  <span className="text-white font-bold text-sm">{media.projectName}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
