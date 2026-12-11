import Link from "next/link";
import { StatusBadge } from "@/components/attack/StatusBadge";
import { getAllAttacks, getTotalDeathsDisplay } from "@/lib/data";
import { getDictionary, isValidLocale, pickText, type Locale } from "@/lib/i18n";

export default async function TimelinePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "en";
  const dict = getDictionary(lang);
  const attacks = [...getAllAttacks()].sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  // Group by decade -> year
  const byDecade = new Map<string, Map<string, typeof attacks>>();
  for (const attack of attacks) {
    const year = attack.date.slice(0, 4);
    const decade = `${year.slice(0, 3)}0s`;
    if (!byDecade.has(decade)) byDecade.set(decade, new Map());
    const yearMap = byDecade.get(decade)!;
    if (!yearMap.has(year)) yearMap.set(year, []);
    yearMap.get(year)!.push(attack);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 space-y-12">
      <header className="max-w-2xl space-y-2">
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text)]">
          {dict.nav.timeline}
        </h1>
        <p className="text-sm text-[var(--muted)]">
          {lang === "hi"
            ? "दशक और वर्ष के अनुसार व्यवस्थित कालानुक्रमिक अभिलेख।"
            : "Chronological archive grouped by decade and year."}
        </p>
      </header>

      <div className="space-y-16">
        {Array.from(byDecade.entries()).map(([decade, yearMap]) => (
          <section key={decade} className="space-y-8">
            <h2 className="font-editorial text-2xl font-semibold text-[var(--accent)] border-b border-[var(--border)] pb-2">
              {decade}
            </h2>

            <div className="space-y-10">
              {Array.from(yearMap.entries()).map(([year, items]) => (
                <div key={year} className="grid gap-6 md:grid-cols-[120px_1fr] items-start">
                  <div className="md:sticky md:top-20">
                    <span className="font-editorial text-3xl font-semibold text-[var(--text)]">
                      {year}
                    </span>
                  </div>

                  <div className="space-y-4 border-l border-[var(--border)] pl-6">
                    {items.map((attack) => (
                      <article
                        key={attack.id}
                        className="card-surface rounded-sm p-5 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
                          <time dateTime={attack.date}>{attack.date}</time>
                          <StatusBadge status={attack.responsibility.status} dict={dict} />
                        </div>
                        <h3 className="font-editorial text-xl font-semibold text-[var(--text)]">
                          <Link
                            href={`/${lang}/attacks/${attack.slug}`}
                            className="hover:text-[var(--accent)] transition-colors"
                          >
                            {pickText(attack.title, lang)}
                          </Link>
                        </h3>
                        <p className="text-xs text-[var(--muted)]">
                          {pickText(attack.location.city, lang)},{" "}
                          {pickText(attack.location.state, lang)} •{" "}
                          <span className="font-semibold text-[var(--danger)]">
                            {getTotalDeathsDisplay(attack)} {dict.explore.deathsLabel}
                          </span>
                        </p>
                        <p className="text-sm text-[var(--muted)]">
                          {pickText(attack.summary, lang)}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
