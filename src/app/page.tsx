"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe, Users, Heart } from "lucide-react";
import { siteData, projects } from "@/data/siteData";
import TransparencyCalculator from "@/components/ui/TransparencyCalculator";
import LazyVideo from "@/components/ui/LazyVideo";
import { getHomeSchema } from "@/lib/schemaGenerator";
import InteractiveStats from "@/components/ui/InteractiveStats";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { t, translateObject } = useLanguage();
  const data = translateObject(siteData);
  const translatedProjects = translateObject(projects);

  const totalRaised = translatedProjects.reduce((sum, p) => sum + (Number(p.raised_bdt) || 0), 0);
  const homeSchema = getHomeSchema();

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
            <LazyVideo
              src="/projects/project-12/1627674621284387.mp4"
              className="w-full h-full object-cover opacity-40 grayscale"
            />
          </div>
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/60 to-black/20" />
        
          <div className="relative z-20 container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">
              {t("pages.home.tagline", data.tagline)}
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              {t("pages.home.description", "A transparent, youth-led mutual aid collective in Bangladesh providing zero-overhead winter relief, local education grants, and home rehabilitation.")}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/donate"
                className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-colors flex items-center justify-center animate-pulse"
              >
                {t("pages.home.ctaDonate", "Donate Now")} <Heart className="ml-2 h-5 w-5 fill-black" />
              </Link>
              <Link
                href="/projects"
                className="bg-transparent border border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors flex items-center justify-center"
              >
                {t("pages.home.ctaImpact", "See Our Impact")} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Impact in Numbers */}
        <section className="py-24 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="p-8 border border-gray-100 dark:border-gray-900 rounded-3xl shadow-sm hover:shadow-lg transition-all">
                <p className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-4">{translatedProjects.length}</p>
                <h3 className="text-sm md:text-base font-semibold uppercase tracking-widest text-gray-500">
                  {t("pages.home.statsCompleted", "Completed Projects")}
                </h3>
              </div>
              <div className="p-8 border border-gray-100 dark:border-gray-900 rounded-3xl shadow-sm hover:shadow-lg transition-all">
                <p className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-4">{(totalRaised / 1000).toFixed(0)}K+</p>
                <h3 className="text-sm md:text-base font-semibold uppercase tracking-widest text-gray-500">
                  {t("pages.home.statsRaisedSpent", "BDT Raised & Spent")}
                </h3>
              </div>
              <div className="p-8 border border-gray-100 dark:border-gray-900 rounded-3xl shadow-sm hover:shadow-lg transition-all">
                <p className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-4">200+</p>
                <h3 className="text-sm md:text-base font-semibold uppercase tracking-widest text-gray-500">
                  {t("pages.home.statsLives", "Lives Impacted")}
                </h3>
              </div>
              <div className="p-8 border border-gray-100 dark:border-gray-900 rounded-3xl shadow-sm hover:shadow-lg transition-all bg-black text-white dark:bg-white dark:text-black">
                <p className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-4">100%</p>
                <h3 className="text-sm md:text-base font-semibold uppercase tracking-widest opacity-80">
                  {t("pages.home.statsPolicy", "Donation Policy")}
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                  {t("pages.home.recentImpact", "Recent Impact")}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {t("pages.home.recentImpactDesc", "Explore our latest humanitarian and educational initiatives across Bangladesh and beyond.")}
                </p>
              </div>
              <Link href="/projects" className="mt-6 md:mt-0 font-bold hover:underline flex items-center">
                {t("pages.home.viewAll", "View All Projects")} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {translatedProjects.slice().reverse().slice(0, 3).map((project) => (
                <div
                  key={project.id}
                  className="group bg-white dark:bg-black rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-2xl transition-all flex flex-col"
                >
                  <div className="h-64 bg-gray-200 dark:bg-gray-800 relative overflow-hidden">
                    {project.images && project.images.length > 0 ? (
                      project.images[0].match(/\.(mp4|mov)$/i) ? (
                        <LazyVideo
                          src={project.images[0]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <Image 
                          src={project.images[0]} 
                          alt={project.name} 
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 30vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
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

        {/* Interactive Stats Dashboard Widget */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4">
            <InteractiveStats />
          </div>
        </section>

        {/* Donation Calculator & Interactive Widget */}
        <section className="py-24 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6">
                {t("pages.home.calcTitle", "100% Transparent. Zero Deductions.")}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {t("pages.home.calcDesc1", "Every single Taka you donate is spent directly on purchasing raw materials, food packages, school tuition, or construction supplies. We do not use donation money to pay for web servers, bank transfer cashout fees, or travel expenses. All operating costs are covered personally by our founders.")}
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                {t("pages.home.calcDesc2", "Use the dynamic calculator to see exactly how your donation is allocated and the direct real-world impact it creates on the ground in Bangladesh.")}
              </p>
              <Link 
                href="/dashboard" 
                className="inline-flex items-center font-bold text-black dark:text-white hover:underline gap-1"
              >
                {t("pages.home.calcVerifyLink", "Verify our complete dynamic ledger")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div>
              <TransparencyCalculator />
            </div>
          </div>
        </section>

        {/* Our Pillars */}
        <section className="py-24 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                {t("pages.home.pillarsTitle", "Our Core Pillars")}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                {t("pages.home.pillarsDesc", "We operate through three strategic pillars to maximize our community impact across Bangladesh.")}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-50 dark:bg-gray-900/40 p-8 border border-gray-200 dark:border-gray-800 rounded-3xl hover:shadow-xl transition-shadow">
                <Heart className="h-12 w-12 mb-6 text-black dark:text-white" />
                <h3 className="text-2xl font-bold mb-4">
                  {t("pages.home.pillar1Title", "Sharing Wealth")}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t("pages.home.pillar1Desc", "Direct financial aid, winter relief, and emergency support for those in immediate need.")}
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900/40 p-8 border border-gray-200 dark:border-gray-800 rounded-3xl hover:shadow-xl transition-shadow">
                <Users className="h-12 w-12 mb-6 text-black dark:text-white" />
                <h3 className="text-2xl font-bold mb-4">
                  {t("pages.home.pillar2Title", "Sharing Knowledge")}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t("pages.home.pillar2Desc", "Empowering communities through education support, study books, and Madrasa development.")}
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900/40 p-8 border border-gray-200 dark:border-gray-800 rounded-3xl hover:shadow-xl transition-shadow">
                <Globe className="h-12 w-12 mb-6 text-black dark:text-white" />
                <h3 className="text-2xl font-bold mb-4">
                  {t("pages.home.pillar3Title", "Sharing Networks")}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {t("pages.home.pillar3Desc", "Building resilient community connections and amplifying impact through digital networks.")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Location Map Widget */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">
                {t("pages.home.mapTitle", "Our Operations Headquarters")}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                {t("pages.home.mapDesc", "We operate from our central headquarters in Mirpur, Dhaka. Drop by or verify our physical operations center.")}
              </p>
            </div>
            <div className="relative w-full h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-950">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3747160.1251429403!2d87.70380692293791!3d23.484402043545963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87ab067ecba0839b%3A0x804a050c7fccc3!2sWe%20Do%20Charity!5e0!3m2!1sen!2sbd!4v1783933512255!5m2!1sen!2sbd" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-black text-white text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8">
              {t("pages.home.ctaTitle", "Ready to make an impact?")}
            </h2>
            <Link
              href="/donate"
              className="inline-block bg-white text-black px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform"
            >
              {t("pages.home.ctaButton", "Make a Donation")}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
