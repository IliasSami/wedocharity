"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import type { LocaleCode } from "@/lib/i18n/config";
import { getApplyFormStrings } from "@/lib/i18n/formsStrings";

export default function ApplyNominationForm({
  defaultTrackIndex = 0,
  locale = "en",
}: {
  defaultTrackIndex?: number;
  locale?: LocaleCode;
}) {
  const s = getApplyFormStrings(locale);
  const [form, setForm] = useState({
    applicantName: "",
    applicantRoleIdx: 0,
    phone: "",
    email: "",
    district: "",
    villageOrUnion: "",
    trackIdx: defaultTrackIndex,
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

    const payload = {
      applicantName: form.applicantName,
      applicantRole: s.roles[form.applicantRoleIdx] || s.roles[0],
      phone: form.phone,
      email: form.email,
      district: form.district,
      villageOrUnion: form.villageOrUnion,
      track: s.tracks[form.trackIdx] || s.tracks[0],
      estimatedNeedBdt: form.estimatedNeedBdt,
      householdSummary: form.householdSummary,
    };

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || s.errDefault);
      } else {
        setRefId(data.referenceId || "AID-SUBMITTED");
      }
    } catch {
      setError(s.errNetwork);
    } finally {
      setLoading(false);
    }
  };

  if (refId) {
    return (
      <div className="p-8 rounded-3xl bg-[var(--accent-emerald-soft)] border border-emerald-500/20 text-center space-y-4">
        <CheckCircle2 className="h-10 w-10 text-[var(--accent-emerald)] mx-auto" />
        <h3 className="heading-5 text-[var(--ink-primary)]">
          {s.successTitle.replace("{refId}", refId)}
        </h3>
        <p className="body-6 text-[var(--ink-secondary)] max-w-md mx-auto">
          {s.successBody.replace("{district}", form.district || "your district")}
        </p>
        <button
          type="button"
          onClick={() => setRefId(null)}
          className="button-sm px-5 py-2.5 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)] cursor-pointer"
        >
          {s.submitAnother}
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
            {s.labelName}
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
            placeholder={s.placeholderName}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          />
        </div>
        <div>
          <label htmlFor="aid-role" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            {s.labelRole}
          </label>
          <select
            id="aid-role"
            name="applicantRole"
            toolparamdescription="Role of person submitting referral"
            value={form.applicantRoleIdx}
            onChange={(e) => setForm({ ...form, applicantRoleIdx: Number(e.target.value) })}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          >
            {s.roles.map((r, idx) => (
              <option key={r} value={idx}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aid-phone" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            {s.labelPhone}
          </label>
          <input
            id="aid-phone"
            name="phone"
            toolparamdescription="11-digit Bangladeshi mobile number"
            type="tel"
            required
            dir="ltr"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder={s.placeholderPhone}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm font-mono text-[var(--ink-primary)]"
          />
        </div>
        <div>
          <label htmlFor="aid-email" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            {s.labelEmail}
          </label>
          <input
            id="aid-email"
            name="email"
            toolparamdescription="Optional contact email address"
            type="email"
            dir="ltr"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={s.placeholderEmail}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aid-district" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            {s.labelDistrict}
          </label>
          <input
            id="aid-district"
            name="district"
            toolparamdescription="Bangladesh district name (e.g. Sirajganj, Moulvibazar)"
            type="text"
            required
            value={form.district}
            onChange={(e) => setForm({ ...form, district: e.target.value })}
            placeholder={s.placeholderDistrict}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          />
        </div>
        <div>
          <label htmlFor="aid-union" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            {s.labelUnion}
          </label>
          <input
            id="aid-union"
            name="villageOrUnion"
            toolparamdescription="Village and Union name for field verification"
            type="text"
            required
            value={form.villageOrUnion}
            onChange={(e) => setForm({ ...form, villageOrUnion: e.target.value })}
            placeholder={s.placeholderUnion}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aid-track" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            {s.labelTrack}
          </label>
          <select
            id="aid-track"
            name="track"
            toolparamdescription="Non-clinical micro-grant intervention track"
            value={form.trackIdx}
            onChange={(e) => setForm({ ...form, trackIdx: Number(e.target.value) })}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
          >
            {s.tracks.map((tr, idx) => (
              <option key={tr} value={idx}>
                {tr}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="aid-bdt" className="caption-3 text-[var(--ink-secondary)] block mb-2">
            {s.labelNeedBdt}
          </label>
          <input
            id="aid-bdt"
            name="estimatedNeedBdt"
            toolparamdescription="Estimated material cost in BDT"
            type="number"
            min={500}
            max={500000}
            required
            dir="ltr"
            value={form.estimatedNeedBdt}
            onChange={(e) => setForm({ ...form, estimatedNeedBdt: Number(e.target.value) })}
            className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm font-mono text-[var(--ink-primary)]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="aid-summary" className="caption-3 text-[var(--ink-secondary)] block mb-2">
          {s.labelSummary}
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
          placeholder={s.placeholderSummary}
          className="w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full button-md py-3.5 rounded-xl cta-emerald transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
      >
        <Send className="h-4 w-4" />
        <span>{loading ? s.submittingBtn : s.submitBtn}</span>
      </button>
    </form>
  );
}
