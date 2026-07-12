import { notFound } from "next/navigation";
import { siteData } from "@/data/siteData";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Users, Heart, Target } from "lucide-react";
import * as motion from "framer-motion/client";

export async function generateStaticParams() {
  return siteData.projects.map((p) => ({ id: p.id }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = siteData.projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const heroImage = project.images && project.images.length > 0 ? project.images[0] : null;

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero Header */}
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-end pb-12 bg-black text-white">
        {heroImage && (
          <div 
            className="absolute inset-0 z-0 opacity-50 bg-cover bg-center"
            style={{ backgroundImage: `url('${heroImage}')` }}
          />
        )}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/60 to-transparent" />
        
        <div className="relative z-20 container mx-auto px-4">
          <Link href="/projects" className="inline-flex items-center text-gray-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Link>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tighter max-w-4xl"
          >
            {project.name}
          </motion.h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Main Content */}
            <div className="lg:w-2/3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-3xl font-bold tracking-tighter mb-6 border-b pb-4 border-gray-200 dark:border-gray-800">
                  The Story
                </h2>
                <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed font-serif">
                  <p>{project.fullDescription}</p>
                </div>
              </motion.div>

              {/* Image Gallery */}
              {project.images && project.images.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="mt-16"
                >
                  <h3 className="text-2xl font-bold tracking-tighter mb-8">Project Gallery</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.images.map((img, idx) => (
                      <div key={idx} className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                        {img.match(/\.(mp4|mov)$/i) ? (
                          <video src={img} autoPlay muted loop playsInline controls className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <img src={img} alt={`${project.name} - Gallery Media ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Facts Sidebar */}
            <div className="lg:w-1/3">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 sticky top-24"
              >
                <h3 className="text-xl font-bold mb-6 border-b pb-4 border-gray-200 dark:border-gray-800">
                  Quick Facts
                </h3>
                
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <Target className="h-6 w-6 mr-4 text-black dark:text-white opacity-70 mt-1" />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Purpose</p>
                      <p className="text-lg font-medium">{project.purpose}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Heart className="h-6 w-6 mr-4 text-black dark:text-white opacity-70 mt-1" />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Funds Raised</p>
                      <p className="text-lg font-medium">{project.raisedAmount}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Users className="h-6 w-6 mr-4 text-black dark:text-white opacity-70 mt-1" />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Beneficiaries</p>
                      <p className="text-lg font-medium">{project.beneficiaries}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <MapPin className="h-6 w-6 mr-4 text-black dark:text-white opacity-70 mt-1" />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Location</p>
                      <p className="text-lg font-medium">{project.location}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Calendar className="h-6 w-6 mr-4 text-black dark:text-white opacity-70 mt-1" />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Date</p>
                      <p className="text-lg font-medium">{project.startDate}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
                  <Link 
                    href="/donate"
                    className="block w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-full text-center font-bold hover:scale-105 transition-transform"
                  >
                    Support Next Project
                  </Link>
                </div>
              </motion.div>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}
