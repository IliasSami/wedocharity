import { siteData } from "@/data/siteData";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us | We Do Charity",
  description: "Learn about We Do Charity Foundation, our core Islamic principles, and our team dedicated to zero-overhead philanthropy in Bangladesh.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      {/* Header */}
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6">
          Our Story
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
          {siteData.mission}
        </p>
      </div>

      {/* Islamic Principles */}
      <section className="mb-24 bg-gray-50 dark:bg-gray-900 p-8 md:p-12 rounded-3xl border border-gray-200 dark:border-gray-800">
        <h2 className="text-3xl font-bold mb-6">Guiding Islamic Principles</h2>
        <div className="prose dark:prose-invert max-w-none text-lg">
          <p>
            The We Do Charity Foundation operates on core Islamic principles that underscore the spiritual rewards of charitable giving, viewing it as a means to attain blessings and honor rather than a reduction in personal wealth. 
          </p>
          <p>
            This philosophy is rooted in the Islamic teaching that <strong>"{siteData.tagline}"</strong>, where acts of generosity are believed to multiply resources through divine favor and communal harmony.
          </p>
          <p>
            Central to our approach are the Islamic concepts of <strong>Zakat</strong> (obligatory almsgiving) and <strong>Sadaqah</strong> (voluntary charity), which guide all fundraising and distribution efforts toward ethical and transparent practices.
          </p>
        </div>
      </section>

      {/* Team */}
      <section>
        <h2 className="text-3xl font-bold mb-10 text-center">Meet the Co-Founders</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteData.founders.map((founder, index) => (
            <div key={index} className="text-center group">
              <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white dark:border-black shadow-xl">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">{founder.name}</h3>
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">
                {founder.title}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {founder.description}
              </p>
              <a
                href={founder.socials?.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm font-semibold"
              >
                Connect on LinkedIn
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
