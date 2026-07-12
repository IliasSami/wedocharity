import Link from "next/link";
import { ArrowRight, Globe, Users, Heart, Bot, Code, Terminal, CheckCircle2 } from "lucide-react";
import { siteData, projects } from "@/data/siteData";
import { schemaData } from "@/data/schemaData";
import TransparencyCalculator from "@/components/ui/TransparencyCalculator";

export default function Home() {
  const totalRaised = projects.reduce((sum, p) => sum + (Number(p.raised_bdt) || 0), 0);
  
  // Extract only WebSite and WebPage schema for Home
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": schemaData["@graph"].filter((g: any) => g["@type"] === "WebSite" || g["@type"] === "Organization")
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <div className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center bg-black text-white overflow-hidden">
          {/* Video Background */}
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-40 grayscale"
            >
              <source src="/projects/project-12/1627674621284387.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/60 to-black/20" />
        
        <div className="relative z-20 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">
            {siteData.tagline}
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            A transparent, youth-led mutual aid collective in Bangladesh providing zero-overhead winter relief, local education grants, and home rehabilitation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/donate"
              className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-colors flex items-center justify-center animate-pulse"
            >
              Donate Now <Heart className="ml-2 h-5 w-5 fill-black" />
            </Link>
            <Link
              href="/projects"
              className="bg-transparent border border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors flex items-center justify-center"
            >
              See Our Impact <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Impact in Numbers */}
      <section className="py-24 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-8 border border-gray-100 dark:border-gray-900 rounded-3xl shadow-sm hover:shadow-lg transition-all">
              <p className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-4">{projects.length}</p>
              <h3 className="text-sm md:text-base font-semibold uppercase tracking-widest text-gray-500">Completed Projects</h3>
            </div>
            <div className="p-8 border border-gray-100 dark:border-gray-900 rounded-3xl shadow-sm hover:shadow-lg transition-all">
              <p className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-4">{(totalRaised / 1000).toFixed(0)}K+</p>
              <h3 className="text-sm md:text-base font-semibold uppercase tracking-widest text-gray-500">BDT Raised & Spent</h3>
            </div>
            <div className="p-8 border border-gray-100 dark:border-gray-900 rounded-3xl shadow-sm hover:shadow-lg transition-all">
              <p className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-4">200+</p>
              <h3 className="text-sm md:text-base font-semibold uppercase tracking-widest text-gray-500">Lives Impacted</h3>
            </div>
            <div className="p-8 border border-gray-100 dark:border-gray-900 rounded-3xl shadow-sm hover:shadow-lg transition-all bg-black text-white dark:bg-white dark:text-black">
              <p className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-4">100%</p>
              <h3 className="text-sm md:text-base font-semibold uppercase tracking-widest opacity-80">Donation Policy</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Recent Impact</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Explore our latest humanitarian and educational initiatives across Bangladesh and beyond.
              </p>
            </div>
            <Link href="/projects" className="mt-6 md:mt-0 font-bold hover:underline flex items-center">
              View All Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.projects.slice().reverse().slice(0, 3).map((project, index) => (
              <div
                key={project.id}
                className="group bg-white dark:bg-black rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-2xl transition-all flex flex-col"
              >
                <div className="h-64 bg-gray-200 dark:bg-gray-800 relative overflow-hidden">
                  {project.images && project.images.length > 0 ? (
                    project.images[0].match(/\.(mp4|mov)$/i) ? (
                      <video
                        src={project.images[0]}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <img 
                        src={project.images[0]} 
                        alt={project.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">No Image</div>
                  )}
                  <div className="absolute top-4 left-4 bg-black text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider max-w-[80%] truncate">
                    {project.geography}
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-3 line-clamp-2">{project.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 flex-1 line-clamp-3">
                    {project.outcome || project.need || "Providing vital community aid in Bangladesh."}
                  </p>
                  <Link 
                    href={`/projects/${project.id}`} 
                    className="mt-auto border border-black dark:border-white rounded-full py-3 text-center font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                  >
                    Read the Story
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Calculator & Interactive Widget */}
      <section className="py-24 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6">
              100% Transparent. Zero Deductions.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              Every single Taka you donate is spent directly on purchasing raw materials, food packages, school tuition, or construction supplies. We do not use donation money to pay for web servers, bank transfer cashout fees, or travel expenses. All operating costs are covered personally by our founders.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Use the dynamic calculator to see exactly how your donation is allocated and the direct real-world impact it creates on the ground in Bangladesh.
            </p>
            <Link 
              href="/dashboard" 
              className="inline-flex items-center font-bold text-black dark:text-white hover:underline gap-1"
            >
              Verify our complete dynamic ledger <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <TransparencyCalculator />
          </div>
        </div>
      </section>

      {/* AI Agent Discovery Compliance Dashboard */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300 text-xs font-bold uppercase tracking-wider mb-6">
            <Bot className="h-4 w-4" /> 100% Agent-Ready Compliance
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tighter mb-6">
            Optimized for AI Search & Agentic Audits
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            This website is fully compatible with emerging web standards for AI agents. Autonomous LLMs can scan, read, and audit our transparency ledger using native machine protocols.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white dark:bg-black p-6 rounded-2xl border border-gray-200 dark:border-gray-800 flex gap-4 items-start">
              <Code className="h-8 w-8 text-blue-500 shrink-0" />
              <div>
                <h4 className="font-bold text-sm mb-1">Markdown Negotiation</h4>
                <p className="text-xs text-gray-500">Supports Accept: text/markdown header negotiation for clean crawler reading.</p>
                <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-green-600 dark:text-green-400">
                  <CheckCircle2 className="h-3 w-3" /> Active RFC
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-2xl border border-gray-200 dark:border-gray-800 flex gap-4 items-start">
              <Terminal className="h-8 w-8 text-purple-500 shrink-0" />
              <div>
                <h4 className="font-bold text-sm mb-1">API Catalog Discovery</h4>
                <p className="text-xs text-gray-500">Lists RFC 9727 /.well-known/api-catalog endpoint for API structure indexing.</p>
                <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-green-600 dark:text-green-400">
                  <CheckCircle2 className="h-3 w-3" /> Published
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-2xl border border-gray-200 dark:border-gray-800 flex gap-4 items-start">
              <Bot className="h-8 w-8 text-green-500 shrink-0" />
              <div>
                <h4 className="font-bold text-sm mb-1">Agent Skills Index</h4>
                <p className="text-xs text-gray-500">Publishes skills card for autonomous agent action mapping.</p>
                <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-green-600 dark:text-green-400">
                  <CheckCircle2 className="h-3 w-3" /> Live card
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Pillars */}
      <section className="py-24 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Our Core Pillars</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We operate through three strategic pillars to maximize our community impact across Bangladesh.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 dark:bg-gray-900/40 p-8 border border-gray-200 dark:border-gray-800 rounded-3xl hover:shadow-xl transition-shadow">
              <Heart className="h-12 w-12 mb-6 text-black dark:text-white" />
              <h3 className="text-2xl font-bold mb-4">Sharing Wealth</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Direct financial aid, winter relief, and emergency support for those in immediate need.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900/40 p-8 border border-gray-200 dark:border-gray-800 rounded-3xl hover:shadow-xl transition-shadow">
              <Users className="h-12 w-12 mb-6 text-black dark:text-white" />
              <h3 className="text-2xl font-bold mb-4">Sharing Knowledge</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Empowering communities through education support, study books, and Madrasa development.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900/40 p-8 border border-gray-200 dark:border-gray-800 rounded-3xl hover:shadow-xl transition-shadow">
              <Globe className="h-12 w-12 mb-6 text-black dark:text-white" />
              <h3 className="text-2xl font-bold mb-4">Sharing Networks</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Building resilient community connections and amplifying impact through digital networks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-black text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8">Ready to make an impact?</h2>
          <Link
            href="/donate"
            className="inline-block bg-white text-black px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform"
          >
            Make a Donation
          </Link>
        </div>
      </section>
    </div>
    </>
  );
}
