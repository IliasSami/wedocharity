"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

export default function ContactClient({
  config,
  locale = "en",
  h1 = "Contact Our Co-Founding Desk",
  lead = "Questions regarding campaign receipts, Zakat allocation, batch partnerships, or field volunteering go directly to our co-founders with zero intermediary support desk.",
}: {
  config: any;
  locale?: LocaleCode;
  h1?: string;
  lead?: string;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Unable to submit message. Please verify your email and message length.");
      } else {
        setReferenceId(data.referenceId || "INQ-VERIFIED");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      setError("Network error reaching the foundation desk. You can also email ilias@wedocharity.com directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 sm:pt-36 pb-20 px-6">
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
              Direct Co-Founder Desk • Mirpur, Dhaka
            </span>
            <h1 className="heading-1 text-[var(--ink-primary)]">{h1}</h1>
            <p className="body-3 text-[var(--ink-secondary)]">{lead}</p>
          </div>
          <div className="lg:col-span-5 surface-card rounded-3xl p-2">
            <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
              <Image
                src="/projects/project-16/122226802352572098.webp"
                alt="We Do Charity field coordinators across Bangladesh"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-10">
            <h2 className="heading-5 text-[var(--ink-primary)] mb-6">Send a verified inquiry</h2>

            {error && (
              <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 caption-1 text-red-600 dark:text-red-400">
                {error}
              </div>
            )}

            {referenceId ? (
              <div className="p-8 rounded-2xl bg-[var(--accent-emerald-soft)] border border-emerald-500/20 text-center space-y-4">
                <CheckCircle2 className="h-10 w-10 text-[var(--accent-emerald)] mx-auto" />
                <h3 className="title-1 text-[var(--ink-primary)]">Inquiry logged ({referenceId})</h3>
                <p className="body-6 text-[var(--ink-secondary)] max-w-md mx-auto">
                  Your message has been routed to the co-founder desk at ilias@wedocharity.com. Expect a direct response within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setReferenceId(null)}
                  className="button-sm px-5 py-2.5 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                id="wdc-contact-form"
                toolname="submit_founder_inquiry"
                tooldescription="Draft and submit a verified inquiry to the We Do Charity co-founder desk after user review."
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="caption-3 text-[var(--ink-secondary)] block mb-2">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      toolparamdescription="Full name of the person inquiring"
                      type="text"
                      required
                      minLength={2}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Anisur Rahman"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="caption-3 text-[var(--ink-secondary)] block mb-2">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      toolparamdescription="Reply email address"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="anis@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="caption-3 text-[var(--ink-secondary)] block mb-2">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    toolparamdescription="Inquiry topic (audit, Zakat, partnership, volunteering)"
                    type="text"
                    required
                    minLength={2}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Audit question, Zakat inquiry, or alumni collaboration"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="caption-3 text-[var(--ink-secondary)] block mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    toolparamdescription="Detailed inquiry message (minimum 10 characters)"
                    rows={5}
                    required
                    minLength={10}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share full context so our regional or operations lead can assist promptly..."
                    className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full button-md py-3.5 rounded-xl bg-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-hover)] text-white transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  <span>{loading ? "Submitting Inquiry..." : "Send to Co-Founder Desk"}</span>
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
              <h2 className="heading-6 text-[var(--ink-primary)]">Operations Coordinates</h2>
              <ul className="space-y-5">
                <li className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                  <div>
                    <span className="caption-4 text-[var(--ink-tertiary)] block">Executive Email</span>
                    <a
                      href="mailto:ilias@wedocharity.com"
                      className="body-4 font-mono text-[var(--ink-primary)] hover:text-[var(--accent-emerald)]"
                    >
                      ilias@wedocharity.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                  <div>
                    <span className="caption-4 text-[var(--ink-tertiary)] block">Verification Line</span>
                    <p className="body-4 font-mono text-[var(--ink-primary)]">
                      {config?.contact?.phone || "+880 1726-021267"}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                  <div>
                    <span className="caption-4 text-[var(--ink-tertiary)] block">Central Hub</span>
                    <p className="body-5 text-[var(--ink-primary)]">
                      West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="title-2 text-[var(--ink-primary)]">Need to nominate a family for aid?</h3>
              <p className="body-6 text-[var(--ink-secondary)]">
                For rural housing repairs, sanitary latrines, or emergency university enrollment bridges, use our structured community referral form.
              </p>
              <Link
                href={localizeHref("/apply", locale)}
                className="button-sm text-[var(--accent-emerald)] hover:underline inline-flex items-center gap-1"
              >
                Open Aid Nomination Form <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="surface-card rounded-3xl p-2 overflow-hidden">
          <div className="relative w-full h-[380px] rounded-2xl overflow-hidden bg-[var(--surface-subtle)]">
            <iframe
              title="We Do Charity Mirpur Dhaka Operations Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3747160.1251429403!2d87.70380692293791!3d23.484402043545963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87ab067ecba0839b%3A0x804a050c7fccc3!2sWe%20Do%20Charity!5e0!3m2!1sen!2sbd!4v1783933512255!5m2!1sen!2sbd"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
