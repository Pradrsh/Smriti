import React from "react";
import Link from "next/link";
import { DiyaMotif } from "@/components/ui/DiyaMotif";
import type { Dictionary, Locale } from "@/lib/i18n";

interface FooterProps {
  lang: Locale;
  dict: Dictionary;
}

export function Footer({ lang, dict }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--surface)]/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <DiyaMotif size={20} />
              <span className="font-editorial text-base font-semibold text-[var(--text)]">
                {dict.site.title} — {dict.site.subtitle}
              </span>
            </div>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {dict.footer.memorialNote}
            </p>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              {dict.footer.editorialPolicy}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)] mb-3">
              {dict.footer.archiveLinks}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${lang}/timeline`} className="text-[var(--text)] hover:text-[var(--accent)] transition-colors">
                  {dict.nav.timeline}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/explore`} className="text-[var(--text)] hover:text-[var(--accent)] transition-colors">
                  {dict.nav.explore}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/map`} className="text-[var(--text)] hover:text-[var(--accent)] transition-colors">
                  {dict.nav.map}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/statistics`} className="text-[var(--text)] hover:text-[var(--accent)] transition-colors">
                  {dict.nav.statistics}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)] mb-3">
              {dict.footer.governanceLinks}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${lang}/memorial`} className="text-[var(--text)] hover:text-[var(--accent)] transition-colors">
                  {dict.nav.memorial}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/about`} className="text-[var(--text)] hover:text-[var(--accent)] transition-colors">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/report`} className="text-[var(--text)] hover:text-[var(--accent)] transition-colors">
                  {dict.nav.report}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--muted)]">
          <span>{dict.footer.copyright}</span>
          <span>EN / हिन्दी</span>
        </div>
      </div>
    </footer>
  );
}
