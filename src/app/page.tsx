import Link from "next/link";
import { ArrowRight, Globe, Users, Heart } from "lucide-react";
import * as motion from "framer-motion/client";
import { siteData } from "@/data/siteData";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center bg-black text-white overflow-hidden">
        {/* Placeholder for video/image background with overlay */}
        <div className="absolute inset-0 z-0 opacity-40 bg-[url('https://wedocharity.com/wp-content/uploads/2025/09/Project-6-FI.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="relative z-20 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">
            {siteData.tagline}
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10">
            Pioneering Islamic-inspired philanthropy in Bangladesh. Zero overhead. 100% impact.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/donate"
              className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-colors flex items-center justify-center"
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
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
          >
            <div>
              <p className="text-6xl font-extrabold tracking-tighter mb-4">15+</p>
              <h3 className="text-xl font-semibold uppercase tracking-widest text-gray-500">Projects Completed</h3>
            </div>
            <div>
              <p className="text-6xl font-extrabold tracking-tighter mb-4">100%</p>
              <h3 className="text-xl font-semibold uppercase tracking-widest text-gray-500">Donation Policy</h3>
            </div>
            <div>
              <p className="text-6xl font-extrabold tracking-tighter mb-4">Zero</p>
              <h3 className="text-xl font-semibold uppercase tracking-widest text-gray-500">Overhead Costs</h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Pillars */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Our Core Pillars</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We operate through three strategic pillars to maximize our community impact across Bangladesh.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-black p-8 border border-gray-200 dark:border-gray-800 rounded-3xl hover:shadow-xl transition-shadow">
              <Heart className="h-12 w-12 mb-6 text-black dark:text-white" />
              <h3 className="text-2xl font-bold mb-4">Sharing Wealth</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Direct financial aid, winter relief, and medical support for those in immediate need.
              </p>
            </div>
            <div className="bg-white dark:bg-black p-8 border border-gray-200 dark:border-gray-800 rounded-3xl hover:shadow-xl transition-shadow">
              <Users className="h-12 w-12 mb-6 text-black dark:text-white" />
              <h3 className="text-2xl font-bold mb-4">Sharing Knowledge</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Empowering the youth through education, skills training, and Madrasa support.
              </p>
            </div>
            <div className="bg-white dark:bg-black p-8 border border-gray-200 dark:border-gray-800 rounded-3xl hover:shadow-xl transition-shadow">
              <Globe className="h-12 w-12 mb-6 text-black dark:text-white" />
              <h3 className="text-2xl font-bold mb-4">Sharing Networks</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Building resilient community connections and amplifying impact through digital platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-black text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8">Ready to multiply your blessings?</h2>
          <Link
            href="/donate"
            className="inline-block bg-white text-black px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform"
          >
            Make a Donation
          </Link>
        </div>
      </section>
    </div>
  );
}
