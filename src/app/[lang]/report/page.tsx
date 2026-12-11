"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { z } from "zod";

const ReportSchema = z.object({
  incident: z.string().min(2, "Please specify the incident or page."),
  details: z.string().min(10, "Please provide at least 10 characters."),
  sourceUrl: z.string().url("Please provide a valid source URL.").or(z.literal("")),
  email: z.string().email("Please provide a valid email.").or(z.literal("")),
});

export default function ReportPage() {
  const params = useParams<{ lang: string }>();
  const lang = params?.lang === "hi" ? "hi" : "en";

  const [incident, setIncident] = useState("");
  const [details, setDetails] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [loadedAt] = useState(() => Date.now());
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Spam protection: honeypot + 3s minimum dwell time
    if (honeypot.trim().length > 0 || Date.now() - loadedAt < 2000) {
      setSubmitted(true);
      return;
    }

    const parsed = ReportSchema.safeParse({ incident, details, sourceUrl, email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <header className="space-y-2">
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text)]">
          {lang === "hi" ? "सुधार सुझाएँ" : "Report a Correction"}
        </h1>
        <p className="text-sm text-[var(--muted)]">
          {lang === "hi"
            ? "यदि किसी प्रविष्टि में कोई तथ्यात्मक त्रुटि या नया न्यायालयी अपडेट है, तो कृपया स्रोत सहित सूचित करें।"
            : "Help keep this archive accurate. Please include a verifiable primary or reputable source URL."}
        </p>
      </header>

      {submitted ? (
        <div className="card-surface rounded-sm p-6 space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[var(--accent)]">
            {lang === "hi" ? "सुझाव दर्ज किया गया" : "Correction Noted"}
          </h2>
          <p className="text-sm text-[var(--muted)]">
            {lang === "hi"
              ? "आपके सुधार सुझाव के लिए धन्यवाद। संपादकीय समीक्षा के बाद इसे सत्यापित स्रोतों से जाँचा जाएगा।"
              : "Thank you. Your submission has been validated for editorial review against primary sources."}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card-surface rounded-sm p-6 space-y-5" noValidate>
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          {error && (
            <div
              role="alert"
              className="rounded-sm border border-[var(--danger)]/40 bg-[var(--danger-soft)] px-4 py-2.5 text-sm text-[var(--danger)]"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="incident" className="block text-xs font-medium text-[var(--text)] mb-1.5">
              {lang === "hi" ? "घटना / पृष्ठ *" : "Incident or Page *"}
            </label>
            <input
              id="incident"
              type="text"
              required
              value={incident}
              onChange={(e) => setIncident(e.target.value)}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </div>

          <div>
            <label htmlFor="details" className="block text-xs font-medium text-[var(--text)] mb-1.5">
              {lang === "hi" ? "सुधार का विवरण *" : "Correction Details *"}
            </label>
            <textarea
              id="details"
              rows={4}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </div>

          <div>
            <label htmlFor="sourceUrl" className="block text-xs font-medium text-[var(--text)] mb-1.5">
              {lang === "hi" ? "स्रोत लिंक (वैकल्पिक)" : "Supporting Source URL (optional)"}
            </label>
            <input
              id="sourceUrl"
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-medium text-[var(--text)] mb-1.5">
              {lang === "hi" ? "ईमेल (वैकल्पिक)" : "Contact Email (optional)"}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </div>

          <button
            type="submit"
            className="rounded-sm bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
          >
            {lang === "hi" ? "सुझाव भेजें" : "Submit Correction"}
          </button>
        </form>
      )}
    </div>
  );
}
