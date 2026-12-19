"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const TRACKS = [
  "Safe Housing & Roof Repair",
  "Sanitary Latrine & Safe Water",
  "Student Enrollment & Academic Grant",
  "Madrasa Classroom & Library Micro-Grant",
  "Seasonal Food / Winter Mutual Aid",
] as const;

const ROLES = [
  "Community Referrer",
  "Beneficiary Family",
  "Madrasa / School",
  "Alumni / Batch Group",
] as const;

export default function ApplyNominationForm({
  defaultTrack = "Safe Housing & Roof Repair",
}: {
  defaultTrack?: (typeof TRACKS)[number];
}) {
  const [form, setForm] = useState({
    applicantName: "",
    applicantRole: ROLES[0] as string,
    phone: "",
    email: "",
    district: "",
    villageOrUnion: "",
    track: defaultTrack as string,
    estimatedNeedBdt: 15000,
    householdSummary: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refId, setRefId] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          data.error ||
            "Please complete all required fields with at least 20 characters describing the need."
        );
      } else {
        setRefId(data.referenceId || "AID-SUBMITTED");
      }
    } catch {
      setError("Network error submitting referral. Please email ilias@wedocharity.com directly.");
    } finally {
      setLoading(false);
    }
  };

  if (refId) {
    return (
      <div className="p-8 rounded-3xl bg-[var(--accent-emerald-soft)] border border-emerald-500/20 text-center space-y-4">
        <CheckCircle2 className="h-10 w-10 text-[var(--accent-emerald)] mx-auto" />
        <h3 className="heading-5 text-[var(--ink-primary)]">
          Nomination logged ({refId})
        </h3>
        <p className="body-6 text-[var(--ink-secondary)] max-w-md mx-auto">
          Our regional coordinator for {form.district || "your district"} will review eligibility and conduct a discreet local check before scheduling funds.
        </p>
        <button
          type="button"
          onClick={() => setRefId(null)}
          className="button-sm px-5 py-2.5 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)]"
        >
          Submit Another Referral
        </button>
      </div>
    );
  }

  return (
    <form
      id="wdc-apply-form"
      toolname="nominate_household_for_aid"
      tooldescription="Submit a community mutual aid or micro-grant referral for field verification in Bangladesh after user review."
      onSubmit={onSubmit}
      className="space-y-5"
    >
      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 caption-1 text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aid-name" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            Your Name
          </label>
          <input
            id="aid-name"
            name="applicantName"
            toolparamdescription="Full name of referrer or applicant"
            type="text"
            required
            minLength={2}
            value={form.applicantName}
            onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
            placeholder="Md. Mahmudul Hasan"
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          />
        </div>
        <div>
          <label htmlFor="aid-role" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            Submitting As
          </label>
          <select
            id="aid-role"
            name="applicantRole"
            toolparamdescription="Role of person submitting referral"
            value={form.applicantRole}
            onChange={(e) => setForm({ ...form, applicantRole: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aid-phone" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            Mobile Number (Bangladesh)
          </label>
          <input
            id="aid-phone"
            name="phone"
            toolparamdescription="11-digit Bangladeshi mobile number"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="017XXXXXXXX"
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm font-mono text-[var(--ink-primary)]"
          />
        </div>
        <div>
          <label htmlFor="aid-email" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            Email (Optional)
          </label>
          <input
            id="aid-email"
            name="email"
            toolparamdescription="Optional contact email address"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="referrer@example.com"
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aid-district" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            District
          </label>
          <input
            id="aid-district"
            name="district"
            toolparamdescription="Bangladesh district name (e.g. Sirajganj, Moulvibazar)"
            type="text"
            required
            value={form.district}
            onChange={(e) => setForm({ ...form, district: e.target.value })}
            placeholder="Sirajganj / Moulvibazar / Kushtia"
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          />
        </div>
        <div>
          <label htmlFor="aid-union" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            Village &amp; Union
          </label>
          <input
            id="aid-union"
            name="villageOrUnion"
            toolparamdescription="Village and Union name for field verification"
            type="text"
            required
            value={form.villageOrUnion}
            onChange={(e) => setForm({ ...form, villageOrUnion: e.target.value })}
            placeholder="Olidah Village, Ramkrishnapur Union"
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aid-track" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            Micro-Grant Track
          </label>
          <select
            id="aid-track"
            name="track"
            toolparamdescription="Non-clinical micro-grant intervention track"
            value={form.track}
            onChange={(e) => setForm({ ...form, track: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          >
            {TRACKS.map((tr) => (
              <option key={tr} value={tr}>
                {tr}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="aid-bdt" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            Estimated Material Cost (BDT)
          </label>
          <input
            id="aid-bdt"
            name="estimatedNeedBdt"
            toolparamdescription="Estimated material cost in BDT"
            type="number"
            min={500}
            max={500000}
            required
            value={form.estimatedNeedBdt}
            onChange={(e) => setForm({ ...form, estimatedNeedBdt: Number(e.target.value) })}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm font-mono text-[var(--ink-primary)]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="aid-summary" className="caption-3 text-[var(--ink-secondary)] block mb-2">
          Household or Institution Situation (No sensitive IDs needed yet)
        </label>
        <textarea
          id="aid-summary"
          name="householdSummary"
          toolparamdescription="Household or school need description (at least 20 characters)"
          rows={5}
          required
          minLength={20}
          value={form.householdSummary}
          onChange={(e) => setForm({ ...form, householdSummary: e.target.value })}
          placeholder="Describe roof condition, latrine need, university admission deadline, or study hall requirement..."
          className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full button-md py-3.5 rounded-xl bg-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-hover)] text-white transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
      >
        <Send className="h-4 w-4" />
        <span>{loading ? "Submitting Referral..." : "Submit Community Aid Referral"}</span>
      </button>
    </form>
  );
}
