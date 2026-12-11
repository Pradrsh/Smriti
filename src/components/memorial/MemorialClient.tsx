"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { DiyaMotif } from "@/components/ui/DiyaMotif";
import { pickText, type Dictionary, type Locale } from "@/lib/i18n";
import type { HeroSchema } from "@/lib/schema";
import type { z } from "zod";

export interface MemorialEntry {
  hero: z.infer<typeof HeroSchema>;
  attackTitle: string;
  attackSlug: string;
  date: string;
}

interface MemorialClientProps {
  entries: MemorialEntry[];
  lang: Locale;
  dict: Dictionary;
}

export function MemorialClient({ entries, lang, dict }: MemorialClientProps) {
  const [query, setQuery] = useState("");
  const [incidentFilter, setIncidentFilter] = useState("");
  const [honourOnly, setHonourOnly] = useState(false);

  const incidents = useMemo(() => {
    return Array.from(new Set(entries.map((e) => e.attackTitle))).sort();
  }, [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      if (incidentFilter && item.attackTitle !== incidentFilter) return false;
      if (honourOnly && !item.hero.honour) return false;
      if (!q) return true;
      const name = pickText(item.hero.name, lang).toLowerCase();
      const role = pickText(item.hero.role, lang).toLowerCase();
      const honour = pickText(item.hero.honour, lang).toLowerCase();
      return (
        name.includes(q) ||
        role.includes(q) ||
        honour.includes(q) ||
        item.attackTitle.toLowerCase().includes(q)
      );
    });
  }, [entries, query, incidentFilter, honourOnly, lang]);

  return (
    <div className="space-y-8">
      {/* Search & Filters */}
      <section className="card-surface rounded-sm p-5 flex flex-col md:flex-row gap-4 items-stretch md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "hi"
                ? "नाम, बल या सम्मान खोजें..."
                : "Search by name, service, or gallantry award..."
            }
            aria-label={lang === "hi" ? "श्रद्धांजलि खोजें" : "Search memorial roll"}
            className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] pl-10 pr-4 py-2 text-sm text-[var(--text)]"
          />
        </div>

        <select
          value={incidentFilter}
          onChange={(e) => setIncidentFilter(e.target.value)}
          aria-label={lang === "hi" ? "घटना चुनें" : "Filter by incident"}
          className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
        >
          <option value="">
            {lang === "hi" ? "सभी घटनाएँ" : "All incidents"}
          </option>
          {incidents.map((inc) => (
            <option key={inc} value={inc}>
              {inc}
            </option>
          ))}
        </select>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text)] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={honourOnly}
            onChange={(e) => setHonourOnly(e.target.checked)}
            className="accent-[var(--blood)]"
          />
          {lang === "hi" ? "केवल वीरता पुरस्कार" : "Gallantry awards only"}
        </label>
      </section>

      <p className="text-xs text-[var(--muted)]" aria-live="polite">
        {lang === "hi"
          ? `${entries.length} में से ${filtered.length} नाम दिख रहे हैं`
          : `Showing ${filtered.length} of ${entries.length} remembered individuals`}
      </p>

      {/* Cards Grid */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => {
          const heroName = pickText(item.hero.name, lang);
          const photo = item.hero.photo;

          return (
            <article
              key={idx}
              className="card-crimson rounded-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                {photo?.src ? (
                  <div className="relative h-52 w-full bg-[var(--surface-elevated)] border-b border-[var(--border)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.src}
                      alt={heroName}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute bottom-1.5 right-2 rounded-sm bg-[var(--bg)]/90 px-2 py-0.5 text-[10px] text-[var(--muted)]">
                      {photo.credit} ({photo.licence})
                    </span>
                  </div>
                ) : (
                  <div className="h-52 w-full bg-[var(--surface-elevated)] border-b border-[var(--border)] flex flex-col items-center justify-center gap-2 px-4 text-center">
                    <DiyaMotif size={28} />
                    <span className="font-editorial text-lg font-medium text-[var(--text)]">
                      {heroName}
                    </span>
                    <span className="text-[11px] text-[var(--muted)]">
                      {dict.detail.photoNotAvailable}
                    </span>
                  </div>
                )}

                <div className="p-5 space-y-2.5">
                  <h2 className="font-editorial text-lg font-semibold text-[var(--text)]">
                    {heroName}
                  </h2>
                  <p className="text-xs text-[var(--muted)]">
                    {pickText(item.hero.role, lang)}
                  </p>
                  {item.hero.honour && (
                    <Badge variant="accent">
                      {pickText(item.hero.honour, lang)}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="px-5 pb-4 pt-2 border-t border-[var(--border)] text-xs">
                <Link
                  href={`/${lang}/attacks/${item.attackSlug}`}
                  className="text-[var(--blood)] font-medium hover:underline"
                >
                  {item.attackTitle} ({item.date.slice(0, 4)}) →
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
