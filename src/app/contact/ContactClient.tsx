"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { 
  Phone, Mail, MapPin, Send, CheckCircle, 
  MessageSquare, HelpCircle 
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactClient() {
  const { t, language } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate contact form submission
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const slideIn: Variants = {
    hidden: { opacity: 0, x: 40 },
    show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const isBn = language === "bn";

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Hero Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto max-w-6xl relative z-10"
        >
          <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-white dark:bg-zinc-800 rounded-2xl mb-6 shadow-sm border border-gray-100 dark:border-zinc-700">
            <MessageSquare className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6 text-gray-900 dark:text-white">
            {t("pages.contact.title", "Contact Us")}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl font-medium leading-relaxed">
            {t("pages.contact.description", "Have questions about our transparency report, project audit trails, or how to get involved? Get in touch with our co-founders directly.")}
          </p>
        </motion.div>
      </section>

      {/* Main Grid Content */}
      <section className="py-24 px-4 bg-white dark:bg-black relative">
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none -translate-x-1/2" />
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Contact Form Card */}
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="lg:w-2/3 w-full"
            >
              <div className="bg-white/70 dark:bg-zinc-900/50 backdrop-blur-xl border border-gray-200 dark:border-zinc-800 rounded-[2rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                <h2 className="text-3xl font-black uppercase tracking-tight mb-8 text-gray-900 dark:text-white">
                  {t("pages.contact.sendMsgTitle", "Send a Message")}
                </h2>
                
                <AnimatePresence mode="wait">
                  {success ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="p-10 bg-green-50/50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/30 rounded-[2rem] text-center space-y-5"
                    >
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      >
                        <CheckCircle className="h-20 w-20 text-green-500 mx-auto" />
                      </motion.div>
                      <h3 className="text-2xl font-black text-gray-900 dark:text-white">
                        {t("pages.contact.successTitle", "Message Sent Successfully!")}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm max-w-md mx-auto leading-relaxed">
                        {t("pages.contact.successDesc", "Thank you for reaching out. A co-founder from We Do Charity will review your request and get back to you shortly.")}
                      </p>
                      <button 
                        onClick={() => setSuccess(false)}
                        className="mt-6 bg-black text-white dark:bg-white dark:text-black py-4 px-8 rounded-2xl text-xs font-bold uppercase tracking-wider hover:scale-[1.02] transition-transform shadow-lg"
                      >
                        {t("pages.contact.anotherMsgBtn", "Send Another Message")}
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form 
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit} 
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                            {t("pages.contact.yourName", "Your Name")}
                          </label>
                          <input 
                            type="text" 
                            required 
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            placeholder={isBn ? "আনিসুর রহমান" : "Anisur Rahman"}
                            className="w-full px-5 py-4 text-sm rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors shadow-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                            {t("pages.contact.emailAddr", "Email Address")}
                          </label>
                          <input 
                            type="email" 
                            required 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            placeholder="anis@example.com"
                            className="w-full px-5 py-4 text-sm rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors shadow-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                          {t("pages.contact.subject", "Subject")}
                        </label>
                        <input 
                          type="text" 
                          required 
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                          placeholder={isBn ? "প্রজেক্ট ১২ / স্বচ্ছতার বিবরণ সম্পর্কে জিজ্ঞাসা" : "Inquiry about Project 12 / Transparency details"}
                          className="w-full px-5 py-4 text-sm rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors shadow-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                          {t("pages.contact.message", "Message")}
                        </label>
                        <textarea 
                          rows={6}
                          required 
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          placeholder={isBn ? "আপনার প্রশ্ন বা ফিডব্যাক বিস্তারিতভাবে লিখুন..." : "Please write details about your query or feedback..."}
                          className="w-full px-5 py-4 text-sm rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white/50 dark:bg-black/50 focus:outline-none focus:border-black dark:focus:border-white transition-colors shadow-sm resize-none"
                        />
                      </div>

                      <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black text-white dark:bg-white dark:text-black py-4.5 rounded-2xl font-bold text-xs uppercase tracking-wider hover:scale-[1.02] transition-transform disabled:opacity-50 flex items-center justify-center gap-2 shadow-xl mt-4"
                      >
                        {loading ? t("pages.contact.sendingBtn", "Sending Message...") : <><Send className="h-4 w-4" /> {t("pages.contact.sendBtn", "Send Message")}</>}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Sidebar info */}
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={slideIn}
              className="lg:w-1/3 w-full space-y-8"
            >
              <div className="bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md border border-gray-200 dark:border-zinc-800 p-8 rounded-[2rem] shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[40px] pointer-events-none" />
                
                <h3 className="text-xl font-black uppercase tracking-wide mb-8 border-b pb-4 border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white">
                  {t("pages.contact.founderDesk", "Co-Founder Desk")}
                </h3>
                
                <ul className="space-y-8">
                  <li className="flex items-start group">
                    <div className="bg-gray-100 dark:bg-zinc-800 p-3 rounded-xl mr-4 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                      <Phone className="h-5 w-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                        {t("pages.contact.phoneNum", "Contact Number")}
                      </p>
                      <p className="text-base font-bold text-gray-900 dark:text-gray-100">+880 1726-021267</p>
                    </div>
                  </li>
                  <li className="flex items-start group">
                    <div className="bg-gray-100 dark:bg-zinc-800 p-3 rounded-xl mr-4 group-hover:bg-green-50 dark:group-hover:bg-green-900/20 transition-colors">
                      <Mail className="h-5 w-5 text-gray-600 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                        {t("footer.quickLinks", "Email Address")}
                      </p>
                      <p className="text-base font-bold text-gray-900 dark:text-gray-100">ilias@wedocharity.com</p>
                    </div>
                  </li>
                  <li className="flex items-start group">
                    <div className="bg-gray-100 dark:bg-zinc-800 p-3 rounded-xl mr-4 group-hover:bg-purple-50 dark:group-hover:bg-purple-900/20 transition-colors">
                      <MapPin className="h-5 w-5 text-gray-600 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                        {t("pages.contact.officeLoc", "Office Location")}
                      </p>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 leading-relaxed">
                        West Shewrapara, Mirpur 271,<br />
                        Dhaka 1216, Bangladesh
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* FAQ box */}
              <div className="bg-gray-50 dark:bg-zinc-900/30 border border-gray-200 dark:border-zinc-800/80 p-8 rounded-[2rem] shadow-sm">
                <h3 className="text-lg font-black uppercase tracking-wide mb-6 flex items-center gap-3 text-gray-900 dark:text-white">
                  <div className="bg-white dark:bg-black p-2 rounded-lg shadow-sm border border-gray-100 dark:border-zinc-800">
                    <HelpCircle className="h-5 w-5 text-gray-900 dark:text-white" />
                  </div>
                  {t("pages.contact.faqTitle", "Quick Questions")}
                </h3>
                <div className="space-y-6 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  <div>
                    <h5 className="font-bold text-gray-900 dark:text-gray-100 mb-1.5">
                      {t("pages.contact.faq1Q", "Q: How can I verify transaction reports?")}
                    </h5>
                    <p>
                      {isBn ? "উত্তরে: আমাদের স্বচ্ছ " : "A: Go to our transparent "}
                      <Link href="/dashboard" className="underline font-bold text-black dark:text-white hover:opacity-70 transition-opacity">
                        {isBn ? "লেজার ড্যাশবোর্ডে" : "Ledger Dashboard"}
                      </Link>
                      {isBn ? " যান যা সব ক্যাম্পেইনের সংগৃহীত ও ব্যয়িত বাজেট ট্র্যাকার প্রদর্শন করে।" : " which outlines raised and spent budgets for all campaigns."}
                    </p>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 dark:text-gray-100 mb-1.5">
                      {t("pages.contact.faq2Q", "Q: Can I join as a fieldwork volunteer?")}
                    </h5>
                    <p>
                      {t("pages.contact.faq2A", "A: Yes! Send us a message with your geography details and we will connect you to our district lead coordinator.")}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Interactive Location Map */}
      <section className="py-24 px-4 bg-gray-50 dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          >
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-gray-900 dark:text-white">
                {isBn ? "আমাদের কার্যালয়ের অবস্থান" : "Our Physical Desk Location"}
              </h3>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-2">
                {isBn ? "মিরপুর, ঢাকা - ভেরিফিকেশন হাব ও কার্যক্রম পরিচালনা কেন্দ্র" : "Mirpur, Dhaka - Physical Verification Hub & Operations Center"}
              </p>
            </div>
            <a 
              href="https://www.google.com/maps/place/We+Do+Charity/@23.506657,90.3443647,7z/data=!3m1!4b1!4m6!3m5!1s0x87ab067ecba0839b:0x804a050c7fccc3!8m2!3d23.506657!4d90.3443647!16s%2Fg%2F11wmj3wrvh?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase border-2 border-black dark:border-white rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all shadow-sm hover:shadow-lg"
            >
              <MapPin className="h-4 w-4" /> {isBn ? "গুগল ম্যাপে দেখুন" : "View on Google Maps"}
            </a>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-full h-[500px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white dark:border-zinc-800 bg-gray-100 dark:bg-gray-950"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3747160.1251429403!2d87.70380692293791!3d23.484402043545963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87ab067ecba0839b%3A0x804a050c7fccc3!2sWe%20Do%20Charity!5e0!3m2!1sen!2sbd!4v1783933512255!5m2!1sen!2sbd" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true}
              loading="lazy" 
              referrerPolicy="strict-origin-when-cross-origin"
              className="grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
