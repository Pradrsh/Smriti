import { StatsCharts } from "@/components/stats/StatsCharts";
import { ExportButtons } from "@/components/explore/ExportButtons";
import { getAllAttacks, getArchiveStats, getTotalDeathsNumber } from "@/lib/data";
import { getDictionary, isValidLocale, pickText, type Locale } from "@/lib/i18n";

export default async function StatisticsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "en";
  const dict = getDictionary(lang);
  const attacks = getAllAttacks();
  const archiveStats = getArchiveStats();

  const decadeMap = new Map<string, { incidents: number; deaths: number }>();
  const stateMap = new Map<string, { incidents: number; deaths: number }>();
  const typeMap = new Map<string, { incidents: number; deaths: number }>();

  for (const a of attacks) {
    const deaths = getTotalDeathsNumber(a);
    const decade = `${a.date.slice(0, 3)}0s`;
    const state = pickText(a.location.state, lang);
    const type = a.type;

    const d = decadeMap.get(decade) ?? { incidents: 0, deaths: 0 };
    d.incidents += 1;
    d.deaths += deaths;
    decadeMap.set(decade, d);

    const s = stateMap.get(state) ?? { incidents: 0, deaths: 0 };
    s.incidents += 1;
    s.deaths += deaths;
    stateMap.set(state, s);

    const t = typeMap.get(type) ?? { incidents: 0, deaths: 0 };
    t.incidents += 1;
    t.deaths += deaths;
    typeMap.set(type, t);
  }

  const byDecade = Array.from(decadeMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([label, val]) => ({ label, ...val }));

  const byState = Array.from(stateMap.entries())
    .sort((a, b) => b[1].deaths - a[1].deaths)
    .map(([label, val]) => ({ label, ...val }));

  const byType = Array.from(typeMap.entries())
    .sort((a, b) => b[1].incidents - a[1].incidents)
    .map(([label, val]) => ({ label, ...val }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-3">
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text)]">
            {dict.nav.statistics}
          </h1>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {lang === "hi"
              ? "नोट: ये आँकड़े केवल इस अभिलेख में दर्ज प्रमुख घटनाओं पर आधारित हैं और भारत में हुई सभी घटनाओं का संपूर्ण योग नहीं हैं।"
              : "Note: These figures cover only the incidents currently documented in this archive and do not represent a complete national total."}
          </p>
        </div>
        <ExportButtons attacks={attacks} lang={lang} />
      </header>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-surface rounded-sm p-4">
          <span className="font-editorial text-2xl font-semibold text-[var(--accent)]">
            {archiveStats.totalIncidents}
          </span>
          <span className="mt-0.5 block text-xs text-[var(--muted)]">
            {dict.home.statsIncidents}
          </span>
        </div>
        <div className="card-crimson rounded-sm p-4">
          <span className="font-editorial text-2xl font-semibold text-[var(--danger)]">
            {archiveStats.totalDeaths.toLocaleString("en-IN")}+
          </span>
          <span className="mt-0.5 block text-xs text-[var(--muted)]">
            {dict.home.statsLivesLost}
          </span>
        </div>
        <div className="card-surface rounded-sm p-4">
          <span className="font-editorial text-2xl font-semibold text-[var(--text)]">
            {archiveStats.statesCount}
          </span>
          <span className="mt-0.5 block text-xs text-[var(--muted)]">
            {dict.home.statsStates}
          </span>
        </div>
        <div className="card-surface rounded-sm p-4">
          <span className="font-editorial text-2xl font-semibold text-[var(--text)]">
            {archiveStats.verifiedCount}/{archiveStats.totalIncidents}
          </span>
          <span className="mt-0.5 block text-xs text-[var(--muted)]">
            {dict.home.statsVerified}
          </span>
        </div>
      </section>

      <StatsCharts
        byDecade={byDecade}
        byState={byState}
        byType={byType}
        incidentsLabel={lang === "hi" ? "घटनाएँ" : "Incidents"}
        deathsLabel={dict.explore.deathsLabel}
        decadeTitle={lang === "hi" ? "दशक के अनुसार" : "By Decade"}
        stateTitle={lang === "hi" ? "राज्य / केंद्र शासित प्रदेश के अनुसार" : "By State / UT"}
        typeTitle={lang === "hi" ? "हमले के प्रकार के अनुसार" : "By Attack Type"}
      />
    </div>
  );
}
