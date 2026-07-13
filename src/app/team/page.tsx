import { siteData } from "@/data/siteData";
import { Users } from "lucide-react";
import Image from "next/image";
import LazyVideo from "@/components/ui/LazyVideo";
import { getTeamSchema } from "@/lib/schemaGenerator";

export const metadata = {
  title: "Our Team | We Do Charity",
  description: "Meet the founders and team members driving impact and transparency at We Do Charity.",
};

export default function TeamPage() {
  const teamSchema = getTeamSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }}
      />
      <div className="flex flex-col min-h-screen">
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 flex items-center">
            <Users className="mr-4 h-10 w-10 md:h-14 md:w-14" /> Co-Founders & Team
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl font-medium leading-relaxed">
            We Do Charity is powered by a dedicated team of student organizers, volunteers, and advisors committing their time and personal budgets to build a transparent future for philanthropy.
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteData.founders.map((founder) => (
              <div 
                key={founder.id} 
                className="group border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden bg-white dark:bg-black hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-64 w-full bg-gray-100 dark:bg-gray-900 overflow-hidden">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{founder.name}</h3>
                    <p className="text-sm font-semibold uppercase tracking-wider text-green-600 dark:text-green-400 mb-4">
                      {founder.title}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 font-medium">
                      {founder.description}
                    </p>
                  </div>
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
              <LazyVideo
                src="/projects/project-15/1904179383745649.mp4"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                Active Project: Madrasa Loudspeaker Install
              </div>
            </div>
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-black shadow-xl border border-gray-200 dark:border-gray-800">
              <LazyVideo
                src="/projects/project-3/1245509093244578.mp4"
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
    </>
  );
}
