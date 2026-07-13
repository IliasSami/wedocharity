"use client";

import { useState } from "react";
import { 
  Phone, Mail, MapPin, Send, CheckCircle, 
  MessageSquare, HelpCircle 
} from "lucide-react";
import Link from "next/link";
import { getContactSchema } from "@/lib/schemaGenerator";

export default function ContactPage() {
  const contactSchema = getContactSchema();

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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <div className="flex flex-col min-h-screen bg-white dark:bg-black font-sans">
      {/* Hero Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 flex items-center">
            <MessageSquare className="mr-4 h-10 w-10 md:h-14 md:w-14" /> Contact Us
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl font-medium leading-relaxed">
            Have questions about our transparency report, project audit trails, or how to get involved? Get in touch with our co-founders directly.
          </p>
        </div>
      </section>

      {/* Main Grid Content */}
      <section className="py-24 px-4 bg-white dark:bg-black">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Form Card */}
            <div className="lg:w-2/3">
              <div className="bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 md:p-12 shadow-xl">
                <h2 className="text-2xl font-extrabold uppercase tracking-tight mb-8">Send a Message</h2>
                
                {success ? (
                  <div className="p-8 bg-green-50/50 dark:bg-green-950/10 border border-green-200 dark:border-green-800/20 rounded-2xl text-center space-y-4">
                    <CheckCircle className="h-16 w-16 text-green-600 mx-auto animate-bounce" />
                    <h3 className="text-xl font-bold">Message Sent Successfully!</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm max-w-md mx-auto">
                      Thank you for reaching out. A co-founder from We Do Charity will review your request and get back to you shortly.
                    </p>
                    <button 
                      onClick={() => setSuccess(false)}
                      className="mt-4 bg-black text-white dark:bg-white dark:text-black py-2.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Your Name</label>
                        <input 
                          type="text" 
                          required 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="Anisur Rahman"
                          className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Email Address</label>
                        <input 
                          type="email" 
                          required 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="anis@example.com"
                          className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Subject</label>
                      <input 
                        type="text" 
                        required 
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        placeholder="Inquiry about Project 12 / Transparency details"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Message</label>
                      <textarea 
                        rows={6}
                        required 
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Please write details about your query or feedback..."
                        className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all"
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={loading}
                      className="w-full bg-black text-white dark:bg-white dark:text-black py-4 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {loading ? "Sending Message..." : <><Send className="h-4 w-4" /> Send Message</>}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar info */}
            <div className="lg:w-1/3 space-y-8">
              <div className="bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 p-8 rounded-3xl shadow-sm">
                <h3 className="text-lg font-bold uppercase tracking-wide mb-6 border-b pb-4 border-gray-200 dark:border-gray-800">
                  Co-Founder Desk
                </h3>
                
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <Phone className="h-5 w-5 mr-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Contact Number</p>
                      <p className="text-md font-semibold text-gray-800 dark:text-gray-200">+880 1726-021267</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Mail className="h-5 w-5 mr-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Email Address</p>
                      <p className="text-md font-semibold text-gray-800 dark:text-gray-200">ilias@wedocharity.com</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <MapPin className="h-5 w-5 mr-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Office Location</p>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-relaxed">
                        West Shewrapara, Mirpur 271,<br />
                        Dhaka 1216, Bangladesh
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* FAQ box */}
              <div className="bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 p-8 rounded-3xl shadow-sm">
                <h3 className="text-md font-bold uppercase tracking-wide mb-4 flex items-center gap-2">
                  <HelpCircle className="h-4 w-4 text-black dark:text-white" /> Quick Questions
                </h3>
                <div className="space-y-4 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                  <div>
                    <h5 className="font-bold text-gray-800 dark:text-gray-200 mb-1">Q: How can I verify transaction reports?</h5>
                    <p>A: Go to our transparent <Link href="/dashboard" className="underline font-semibold hover:text-black dark:hover:text-white">Ledger Dashboard</Link> which outlines raised and spent budgets for all campaigns.</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 dark:text-gray-200 mb-1">Q: Can I join as a fieldwork volunteer?</h5>
                    <p>A: Yes! Send us a message with your geography details and we will connect you to our district lead coordinator.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Location Map */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold uppercase tracking-tight">Our Physical Desk Location</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Mirpur, Dhaka - Physical Verification Hub & Operations Center</p>
            </div>
            <a 
              href="https://www.google.com/maps/place/We+Do+Charity/@23.506657,90.3443647,7z/data=!3m1!4b1!4m6!3m5!1s0x87ab067ecba0839b:0x804a050c7fccc3!8m2!3d23.506657!4d90.3443647!16s%2Fg%2F11wmj3wrvh?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase border border-black dark:border-white rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
              View on Google Maps
            </a>
          </div>
          <div className="relative w-full h-[450px] rounded-3xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-950">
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
    </div>
    </>
  );
}
