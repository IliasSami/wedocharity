import { notFound } from "next/navigation";
import { siteData } from "@/data/siteData";
import { allProjects } from "@/data/projects";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Users, Heart, Target, CheckCircle, Quote } from "lucide-react";
import * as motion from "framer-motion/client";
import { Project } from "@/types/project";

export async function generateStaticParams() {
  return allProjects.map((p) => ({ id: p.id }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = allProjects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const heroImage = project.images && project.images.length > 0 ? project.images[0] : null;

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero Header */}
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-end pb-12 bg-black text-white">
        {heroImage && (
          heroImage.match(/\.(mp4|mov)$/i) ? (
            <video 
              autoPlay muted loop playsInline 
              src={heroImage}
              className="absolute inset-0 z-0 w-full h-full object-cover opacity-40 grayscale"
            />
          ) : (
            <div 
              className="absolute inset-0 z-0 opacity-50 bg-cover bg-center"
              style={{ backgroundImage: `url('${heroImage}')` }}
            />
          )
        )}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/80 to-transparent" />
        
        <div className="relative z-20 container mx-auto px-4">
          <Link href="/projects" className="inline-flex items-center text-gray-300 hover:text-white mb-6 transition-colors font-semibold tracking-wide">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full mb-4 ${
              project.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'
            }`}>
              {project.status}
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter max-w-4xl mb-4">
              {project.name}
            </h1>
            {project.alias && (
              <p className="text-xl text-gray-400 font-medium tracking-wide">Also known as: {project.alias}</p>
            )}
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Main Content */}
            <div className="lg:w-2/3">
              
              {/* Need & Outcome */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-16"
              >
                {project.need && (
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold tracking-tighter mb-4 text-red-600 dark:text-red-400 flex items-center">
                      <Target className="mr-2" /> The Need
                    </h2>
                    <p className="text-xl leading-relaxed text-gray-700 dark:text-gray-300 font-serif">
                      {project.need}
                    </p>
                  </div>
                )}
                
                {project.outcome && (
                  <div>
                    <h2 className="text-2xl font-bold tracking-tighter mb-4 text-green-600 dark:text-green-400 flex items-center">
                      <CheckCircle className="mr-2" /> The Impact
                    </h2>
                    <p className="text-xl leading-relaxed text-gray-700 dark:text-gray-300 font-serif">
                      {project.outcome}
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Stories / Beneficiary Spotlight */}
              {project.stories && project.stories.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mb-16 bg-gray-50 dark:bg-gray-900 p-8 md:p-12 rounded-3xl border border-gray-100 dark:border-gray-800"
                >
                  <h3 className="text-2xl font-bold tracking-tighter mb-8">Beneficiary Spotlight</h3>
                  {project.stories.map((story, idx) => (
                    <div key={idx} className="relative mb-8 last:mb-0">
                      <Quote className="absolute -left-4 -top-4 h-12 w-12 text-gray-200 dark:text-gray-800 rotate-180" />
                      <div className="relative z-10 pl-6 border-l-4 border-black dark:border-white">
                        <p className="text-lg md:text-xl font-medium leading-relaxed italic text-gray-700 dark:text-gray-300 mb-4">
                          "{story.story}"
                        </p>
                        <p className="font-bold uppercase tracking-widest text-sm">
                          — {story.name_alias} <span className="text-gray-400 font-normal normal-case">({story.type})</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Financial Transparency */}
              {project.expense_breakdown && Object.keys(project.expense_breakdown).length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mb-16"
                >
                  <h3 className="text-3xl font-bold tracking-tighter mb-8">Financial Transparency</h3>
                  <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                          <th className="p-4 font-bold uppercase tracking-wider text-sm text-gray-500">Expense Item</th>
                          <th className="p-4 font-bold uppercase tracking-wider text-sm text-gray-500 text-right">Cost (BDT)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(project.expense_breakdown).map(([item, cost], idx) => (
                          <tr key={idx} className="border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                            <td className="p-4 font-medium text-gray-700 dark:text-gray-300 capitalize">
                              {item.replace(/_/g, ' ')}
                            </td>
                            <td className="p-4 text-right font-mono font-bold text-gray-900 dark:text-gray-100">
                              {typeof cost === 'number' ? cost.toLocaleString() : cost}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      {project.spent_bdt && (
                        <tfoot className="bg-gray-50 dark:bg-gray-900 border-t-2 border-gray-200 dark:border-gray-800">
                          <tr>
                            <td className="p-4 font-black uppercase tracking-wider">Total Spent</td>
                            <td className="p-4 text-right font-mono font-black text-xl text-black dark:text-white">
                              {project.spent_bdt.toLocaleString()}
                            </td>
                          </tr>
                        </tfoot>
                      )}
                    </table>
                  </div>
                </motion.div>
              )}

              {/* Sub Projects (if any) */}
              {project.sub_projects && Object.keys(project.sub_projects).length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mb-16"
                >
                  <h3 className="text-3xl font-bold tracking-tighter mb-8">Sub-Initiatives</h3>
                  <div className="grid gap-6">
                    {Object.entries(project.sub_projects).map(([key, sub], idx) => (
                      <div key={idx} className="p-6 border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50 dark:bg-gray-900">
                        <h4 className="text-xl font-bold mb-4 capitalize">{key.replace(/_/g, ' ')}</h4>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm">
                          {sub.target_bdt && <div><span className="text-gray-500 block uppercase tracking-wider text-xs font-bold mb-1">Target</span><span className="font-mono text-lg">{sub.target_bdt.toLocaleString()} BDT</span></div>}
                          {sub.raised_bdt && <div><span className="text-gray-500 block uppercase tracking-wider text-xs font-bold mb-1">Raised</span><span className="font-mono text-lg font-bold">{sub.raised_bdt.toLocaleString()} BDT</span></div>}
                          {sub.families_served && <div><span className="text-gray-500 block uppercase tracking-wider text-xs font-bold mb-1">Families Served</span><span className="font-medium">{sub.families_served}</span></div>}
                          {sub.beneficiaries && <div><span className="text-gray-500 block uppercase tracking-wider text-xs font-bold mb-1">Beneficiaries</span><span className="font-medium">{sub.beneficiaries}</span></div>}
                        </div>
                        {sub.package_contents && sub.package_contents.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                            <span className="text-gray-500 block uppercase tracking-wider text-xs font-bold mb-2">Package Contents</span>
                            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
                              {sub.package_contents.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Notes */}
              {project.notes && (
                <div className="mb-16 p-6 bg-amber-50 dark:bg-amber-900/10 border-l-4 border-amber-500 rounded-r-2xl">
                  <h4 className="font-bold text-amber-800 dark:text-amber-500 mb-2">Project Notes</h4>
                  <p className="text-amber-900 dark:text-amber-400">{project.notes}</p>
                </div>
              )}

              {/* Image Gallery */}
              {project.images && project.images.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mt-16"
                >
                  <h3 className="text-3xl font-bold tracking-tighter mb-8">Media Gallery</h3>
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
                  Project Facts
                </h3>
                
                <ul className="space-y-6">
                  {project.target_bdt && (
                    <li className="flex items-start">
                      <Target className="h-6 w-6 mr-4 text-black dark:text-white opacity-70 mt-1" />
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Target Amount</p>
                        <p className="text-xl font-mono font-bold">{project.target_bdt.toLocaleString()} BDT</p>
                      </div>
                    </li>
                  )}
                  {project.raised_bdt && (
                    <li className="flex items-start">
                      <Heart className="h-6 w-6 mr-4 text-green-600 opacity-70 mt-1" />
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Funds Raised</p>
                        <p className="text-xl font-mono font-bold text-green-600 dark:text-green-400">{project.raised_bdt.toLocaleString()} BDT</p>
                      </div>
                    </li>
                  )}
                  {project.beneficiaries && (
                    <li className="flex items-start">
                      <Users className="h-6 w-6 mr-4 text-black dark:text-white opacity-70 mt-1" />
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Beneficiaries</p>
                        <p className="text-lg font-medium">{project.beneficiary_count ? `${project.beneficiary_count} — ` : ''}{project.beneficiaries}</p>
                      </div>
                    </li>
                  )}
                  {project.geography && (
                    <li className="flex items-start">
                      <MapPin className="h-6 w-6 mr-4 text-black dark:text-white opacity-70 mt-1" />
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Location</p>
                        <p className="text-lg font-medium">{project.geography}</p>
                      </div>
                    </li>
                  )}
                  {project.date_range && (
                    <li className="flex items-start">
                      <Calendar className="h-6 w-6 mr-4 text-black dark:text-white opacity-70 mt-1" />
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Timeline</p>
                        <p className="text-lg font-medium">{project.date_range}</p>
                      </div>
                    </li>
                  )}
                </ul>

                {project.status !== 'COMPLETED' && (
                  <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
                    <Link 
                      href="/donate"
                      className="block w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-full text-center font-bold hover:scale-105 transition-transform shadow-xl"
                    >
                      Donate to this Project
                    </Link>
                  </div>
                )}
              </motion.div>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}
