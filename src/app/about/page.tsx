import { siteData, projects } from "@/data/siteData";
import { schemaData } from "@/data/schemaData";
import { Users, Target, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "About Us | We Do Charity Foundation",
  description: "Learn about We Do Charity Foundation's mission, vision, and the dedicated team driving transparent philanthropy in Bangladesh.",
};

export default function AboutPage() {
  const totalRaised = projects.reduce((sum, p) => sum + (Number(p.raised_bdt) || 0), 0);
  const totalProjects = projects.length;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <div className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto max-w-6xl">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
              About We Do Charity
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl font-medium leading-relaxed">
              We Do Charity Foundation is a youth-led non-profit organization in Bangladesh pioneering transparent philanthropy since 2024. Guided by our tagline, "{siteData.tagline}," we channel 100% of donations directly to beneficiaries—zero overhead, complete transparency.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tighter uppercase mb-6 flex items-center">
                <Target className="mr-3 h-8 w-8" /> Our Mission & Vision
              </h2>
              <div className="prose prose-lg dark:prose-invert max-w-none text-gray-600 dark:text-gray-400">
                <p>
                  Operating through three pillars—<strong>Sharing Wealth</strong> (financial aid), <strong>Sharing Knowledge</strong> (education and skills), and <strong>Sharing Networks</strong> (community connections)—we foster ripple effects of generosity across Sirajganj, Moulvibazar, Kushtia, and Dhaka. 
                </p>
                <p>
                  <strong>Our vision:</strong> a thriving Bangladesh where acts of generosity reduce poverty and build resilient communities.
                </p>
              </div>

              <h2 className="text-3xl font-bold tracking-tighter uppercase mt-12 mb-6 flex items-center">
                <Heart className="mr-3 h-8 w-8" /> Impact & Projects
              </h2>
              <div className="prose prose-lg dark:prose-invert max-w-none text-gray-600 dark:text-gray-400">
                <p>
                  To date, we have completed <strong>{totalProjects} humanitarian projects</strong>, raising over <strong>{totalRaised.toLocaleString()} BDT</strong> and directly supporting <strong>200+ individuals</strong>—including orphans, widows, students, and refugees. From winter relief packages to education support, home repairs for vulnerable families, and emergency international aid, each initiative emphasizes hyper-local impact with full transparency (photos, videos, budget trackers).
                </p>
                <p>
                  Recent highlights include our Winter Campaign (200 family packages exceeding ৳90,000) and Project 11 (sanitation facilities for elderly widow Tara Banu).
                </p>
                <p className="mt-8">
                  <strong>Join us:</strong> Donate via bKash or Nagad (500–1,000 BDT recommended). Every contribution goes directly towards community welfare.
                </p>
                <Link
                  href="/donate"
                  className="inline-flex items-center mt-6 bg-black dark:bg-white text-white dark:text-black font-bold uppercase tracking-wider py-4 px-8 rounded-full hover:scale-105 transition-transform"
                >
                  Make a Donation <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-6 justify-center">
              <div className="relative aspect-video rounded-3xl overflow-hidden bg-black shadow-xl border border-gray-200 dark:border-gray-800">
                <video
                  src="/projects/project-12/1081258893908602.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  Fieldwork Video: Project Mira Rehabilitation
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
                  Fieldwork Video: Dukhuni Support Initiative
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 px-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-6 flex items-center">
              <Users className="mr-4 h-10 w-10" /> Our Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mb-16">
              Founded by four dedicated co-founders, we leverage digital networks and SEO expertise to amplify grassroots giving across Bangladesh.
            </p>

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
      </div>
    </>
  );
}
