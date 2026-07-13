"use client";

import { motion, Variants } from "framer-motion";
import { Users, Target, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import LazyVideo from "@/components/ui/LazyVideo";
import { useLanguage } from "@/context/LanguageContext";

const localTexts = {
  en: {
    established: "Established 2024",
    aboutTitle: "About We Do Charity",
    aboutDesc: "We Do Charity is a youth-led non-profit organization in Bangladesh pioneering transparent philanthropy since 2024. Guided by our tagline, \"{tagline}\", we channel 100% of donations directly to beneficiaries—zero overhead, complete transparency.",
    missionTitle: "Our Mission & Vision",
    missionDesc1: "Operating through three pillars—Sharing Wealth (financial aid), Sharing Knowledge (education and skills), and Sharing Networks (community connections)—we foster ripple effects of generosity across Sirajganj, Moulvibazar, Kushtia, and Dhaka.",
    missionDesc2: "Our vision: a thriving Bangladesh where acts of generosity reduce poverty and build resilient communities.",
    impactTitle: "Impact & Projects",
    impactDesc1: "To date, we have completed {totalProjects} humanitarian projects, raising over ৳{totalRaised} BDT and directly supporting 200+ individuals—including orphans, widows, students, and refugees.",
    impactDesc2: "From winter relief packages to education support, home repairs for vulnerable families, and emergency international aid, each initiative emphasizes hyper-local impact with full transparency (photos, videos, budget trackers).",
    joinUs: "Join us: Donate via bKash or Nagad (500–1,000 BDT recommended). Every contribution goes directly towards community welfare.",
    btnDonate: "Make a Donation",
    miraVideo: "Fieldwork: Project Mira Rehabilitation",
    dukhuniVideo: "Fieldwork: Dukhuni Support Initiative",
    teamTitle: "Our Team",
    teamDesc: "Founded by four dedicated co-founders, we leverage digital networks and SEO expertise to amplify grassroots giving across Bangladesh."
  },
  bn: {
    established: "প্রতিষ্ঠিত ২০২৪",
    aboutTitle: "উই ডু চ্যারিটি সম্পর্কে",
    aboutDesc: "উই ডু চ্যারিটি বাংলাদেশে একটি তরুণ-নেতৃত্বাধীন অলাভজনক সংস্থা যা ২০২৪ সাল থেকে স্বচ্ছ সমাজসেবায় অগ্রণী ভূমিকা পালন করছে। আমাদের স্লোগান, \"{tagline}\" দ্বারা পরিচালিত হয়ে আমরা অনুদানের ১০০% সরাসরি সুবিধাভোগীদের কাছে পৌঁছে দিই—কোনো প্রশাসনিক খরচ ছাড়াই সম্পূর্ণ স্বচ্ছতা।",
    missionTitle: "আমাদের লক্ষ্য ও উদ্দেশ্য",
    missionDesc1: "সম্পদ ভাগাভাগি (আর্থিক সহায়তা), জ্ঞান ভাগাভাগি (শিক্ষা ও দক্ষতা), এবং নেটওয়ার্ক ভাগাভাগি (সামাজিক যোগাযোগ)—এই তিনটি স্তম্ভের মাধ্যমে কাজ করে আমরা সিরাজগঞ্জ, মৌলভীবাজার, কুষ্টিয়া এবং ঢাকায় উদারতার তরঙ্গ ছড়িয়ে দিচ্ছি।",
    missionDesc2: "আমাদের স্বপ্ন: একটি সমৃদ্ধ বাংলাদেশ যেখানে মানুষের উদারতা দারিদ্র্য দূর করবে এবং স্থিতিস্থাপক সমাজ গড়ে তুলবে।",
    impactTitle: "কার্যক্রম ও প্রভাব",
    impactDesc1: "এখন পর্যন্ত আমরা {totalProjects}টি মানবিক প্রকল্প সফলভাবে সম্পন্ন করেছি, যেখানে {totalRaised} টাকার বেশি অনুদান সংগৃহীত ও ব্যয় করা হয়েছে এবং ২০০ জনেরও বেশি মানুষকে (এতিম, বিধবা, শিক্ষার্থী এবং শরণার্থী সহ) সরাসরি সহায়তা করা হয়েছে।",
    impactDesc2: "শীতবস্ত্র বিতরণ থেকে শুরু করে শিক্ষা সহায়তা, অভাবী পরিবারের ঘর মেরামত এবং আন্তর্জাতিক জরুরি সাহায্য—প্রতিটি কার্যক্রম মাঠ পর্যায়ে সম্পূর্ণ স্বচ্ছতার সাথে (ছবি, ভিডিও, বাজেট ট্র্যাকার সহ) বাস্তবায়িত হয়।",
    joinUs: "আমাদের সাথে যুক্ত হোন: বিকাশ বা নগদের মাধ্যমে অনুদান দিন (৫০০-১,০০০ টাকা অনুদান দেওয়ার অনুরোধ রইল)। আপনার প্রতিটি অনুদান সরাসরি সুবিধাবঞ্চিত মানুষের কল্যাণে ব্যয় হবে।",
    btnDonate: "অনুদানে পাশে দাঁড়ান",
    miraVideo: "মাঠ পর্যায়ের কাজ: প্রজেক্ট মিরা পুনর্বাসন",
    dukhuniVideo: "মাঠ পর্যায়ের কাজ: দুখুনি সহায়তা উদ্যোগ",
    teamTitle: "আমাদের দল",
    teamDesc: "চারজন নিবেদিতপ্রাণ সহ-প্রতিষ্ঠাতা দ্বারা গঠিত, আমরা বাংলাদেশে তৃণমূল পর্যায়ে অনুদানের প্রভাবকে আরও বাড়াতে ডিজিটাল নেটওয়ার্ক এবং এসইও (SEO) দক্ষতা ব্যবহার করি।"
  }
};

export default function AboutClient({ 
  totalRaised, 
  totalProjects, 
  siteData, 
  founders 
}: { 
  totalRaised: number, 
  totalProjects: number, 
  siteData: any, 
  founders: any[] 
}) {
  const { language, translateObject } = useLanguage();
  const t = localTexts[language];

  const data = translateObject(siteData);
  const translatedFounders = translateObject(founders);

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col min-h-screen overflow-hidden font-sans">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 relative">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-blue-500/10 dark:bg-blue-900/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto max-w-6xl relative z-10"
        >
          <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-black/5 dark:bg-white/10 rounded-2xl mb-6 backdrop-blur-md border border-black/10 dark:border-white/10">
            <span className="font-bold text-xs uppercase tracking-widest px-2">{t.established}</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6 text-gray-900 dark:text-white">
            {t.aboutTitle}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl font-medium leading-relaxed">
            {t.aboutDesc.replace("{tagline}", data.tagline)}
          </p>
        </motion.div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-4 relative">
        <div className="absolute left-0 top-1/4 w-96 h-96 bg-green-500/10 dark:bg-green-900/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2" />
        
        <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative z-10">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-16"
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase mb-6 flex items-center text-gray-900 dark:text-white">
                <div className="bg-black text-white dark:bg-white dark:text-black p-2 rounded-xl mr-4 shadow-lg">
                  <Target className="h-6 w-6" />
                </div>
                {t.missionTitle}
              </h2>
              <div className="prose prose-lg dark:prose-invert max-w-none text-gray-600 dark:text-gray-400">
                <p>
                  {t.missionDesc1}
                </p>
                <p>
                  {t.missionDesc2}
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase mb-6 flex items-center text-gray-900 dark:text-white">
                <div className="bg-red-500 text-white p-2 rounded-xl mr-4 shadow-lg shadow-red-500/20">
                  <Heart className="h-6 w-6" />
                </div>
                {t.impactTitle}
              </h2>
              <div className="prose prose-lg dark:prose-invert max-w-none text-gray-600 dark:text-gray-400">
                <p>
                  {t.impactDesc1
                    .replace("{totalProjects}", totalProjects.toString())
                    .replace("{totalRaised}", totalRaised.toLocaleString())}
                </p>
                <p>
                  {t.impactDesc2}
                </p>
                <p className="mt-8 text-base bg-gray-100 dark:bg-zinc-800 p-6 rounded-2xl border border-gray-200 dark:border-zinc-700 shadow-inner">
                  {t.joinUs}
                </p>
                <Link
                  href="/donate"
                  className="inline-flex items-center mt-8 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-wider py-4 px-8 rounded-2xl hover:scale-[1.03] transition-transform shadow-xl hover:shadow-2xl"
                >
                  {t.btnDonate} <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-8 justify-center"
          >
            <div className="group relative aspect-video rounded-[2rem] overflow-hidden bg-black shadow-2xl border border-gray-200 dark:border-zinc-800">
              <LazyVideo
                src="/projects/project-12/1081258893908602.mp4"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-xl border border-white/30 shadow-lg">
                  {t.miraVideo}
                </span>
              </div>
            </div>
            
            <div className="group relative aspect-video rounded-[2rem] overflow-hidden bg-black shadow-2xl border border-gray-200 dark:border-zinc-800">
              <LazyVideo
                src="/projects/project-3/1245509093244578.mp4"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-xl border border-white/30 shadow-lg">
                  {t.dukhuniVideo}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-4 bg-white dark:bg-black border-t border-gray-100 dark:border-zinc-900 relative">
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-6 flex items-center text-gray-900 dark:text-white">
              <div className="bg-gray-100 dark:bg-zinc-800 p-3 rounded-2xl mr-4">
                <Users className="h-8 w-8 text-gray-900 dark:text-white" />
              </div>
              {t.teamTitle}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl">
              {t.teamDesc}
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {translatedFounders.map((founder) => (
              <motion.div variants={fadeUp} key={founder.id} className="group relative">
                <div className="relative aspect-square rounded-[2rem] overflow-hidden mb-6 bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-md">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={75}
                    className="object-cover grayscale group-hover:scale-110 group-hover:grayscale-0 transition-all duration-700 ease-out"
                  />
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-black tracking-tight mb-1 text-gray-900 dark:text-white">{founder.name}</h3>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3 bg-blue-50 dark:bg-blue-900/20 inline-block px-3 py-1 rounded-lg">
                  {founder.title}
                </p>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-5 leading-relaxed">
                  {founder.description}
                </p>
                <div className="flex gap-4">
                  {founder.socials.linkedin && (
                    <a href={founder.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-wider">
                      LinkedIn
                    </a>
                  )}
                  {founder.socials.facebook && (
                    <a href={founder.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-wider">
                      Facebook
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
