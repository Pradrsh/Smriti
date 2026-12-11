import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ExploreClient } from "@/components/explore/ExploreClient";
import { ExportButtons } from "@/components/explore/ExportButtons";
import { getAllAttacks } from "@/lib/data";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "en";
  const dict = getDictionary(lang);
  return {
    title: dict.explore.title,
    description: dict.explore.subtitle,
  };
}

export default async function ExplorePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "en";
  const dict = getDictionary(lang);
  const attacks = getAllAttacks();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-3">
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text)]">
            {dict.explore.title}
          </h1>
          <p className="text-base text-[var(--muted)] leading-relaxed">
            {dict.explore.subtitle}
          </p>
        </div>
        <ExportButtons attacks={attacks} lang={lang} />
      </header>

      <Suspense
        fallback={
          <div className="card-surface rounded-sm p-8 text-sm text-[var(--muted)]">
            Loading archive...
          </div>
        }
      >
        <ExploreClient attacks={attacks} lang={lang} dict={dict} />
      </Suspense>
    </div>
  );
}
