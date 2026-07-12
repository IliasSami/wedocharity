import { siteData } from "@/data/siteData";
import { Users } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Our Team | We Do Charity Foundation",
  description: "Meet the founders and team members driving impact and transparency at We Do Charity Foundation.",
};

export default function TeamPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 flex items-center">
            <Users className="mr-4 h-10 w-10 md:h-14 md:w-14" /> Our Team
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl font-medium leading-relaxed">
            Founded by four dedicated co-founders, we leverage digital networks and SEO expertise to amplify grassroots giving across Bangladesh. Zero overhead. Complete transparency.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 bg-white dark:bg-black">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteData.founders.map((founder) => (
              <div key={founder.id} className="group">
                <div className="relative aspect-square rounded-3xl overflow-hidden mb-6 bg-gray-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-800">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover grayscale transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-1">{founder.name}</h3>
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">
                  {founder.title}
                </p>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {founder.description}
                </p>
                <div className="flex gap-3">
                  {founder.socials.linkedin && (
                    <a href={founder.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                      LinkedIn
                    </a>
                  )}
                  {founder.socials.facebook && (
                    <a href={founder.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                      Facebook
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold uppercase tracking-tight mb-8">Our Team in the Field</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-black shadow-xl border border-gray-200 dark:border-gray-800">
              <video
                src="/projects/project-15/1904179383745649.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                Active Project: Madrasa Loudspeaker Install
              </div>
            </div>
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-black shadow-xl border border-gray-200 dark:border-gray-800">
              <video
                src="/projects/project-3/1245509093244578.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                Active Project: Dukhuni Family Support Visit
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
