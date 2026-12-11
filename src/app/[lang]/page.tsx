import Link from "next/link";
import { Divider } from "@/components/ui/Divider";
import { DiyaMotif } from "@/components/ui/DiyaMotif";
import { MotionWrap } from "@/components/ui/MotionWrap";
import { StatusBadge } from "@/components/attack/StatusBadge";
import { getAllAttacks, getArchiveStats, getTotalDeathsDisplay } from "@/lib/data";
import { getDictionary, isValidLocale, pickText, type Locale } from "@/lib/i18n";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "en";
  const dict = getDictionary(lang);

  const attacks = getAllAttacks();
  const stats = getArchiveStats();
  const featured = attacks.slice(0, 3);
  const timelinePreview = [...attacks]
    .sort((a, b) => a.date.localeCompare(b.date))
    .filter((_, idx) => idx % 2 === 0)
    .slice(0, 5);
  const memorialHeroes = attacks
    .flatMap((a) =>
      a.heroes.map((h) => ({
        hero: h,
        attackTitle: pickText(a.title, lang),
        slug: a.slug,
        year: a.date.slice(0, 4),
      }))
    )
    .slice(0, 4);

  return (
    <div className="memorial-hero-wash">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 space-y-14">
        {/* Hero */}
        <MotionWrap>
          <section className="max-w-3xl space-y-6 border-l-4 border-[var(--blood)] pl-5 sm:pl-7">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[var(--blood)] font-semibold">
              <DiyaMotif size={18} />
              <span>{dict.home.eyebrow}</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.12] text-[var(--text)]">
              {dict.home.heroTitle}
            </h1>

            <p className="text-lg sm:text-xl text-[var(--muted)] leading-relaxed max-w-2xl">
              {dict.home.heroPurpose}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/${lang}/explore`}
                className="rounded-sm bg-[var(--blood)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--blood-deep)] transition-colors"
              >
                {dict.home.exploreArchive}
              </Link>
              <Link
                href={`/${lang}/timeline`}
                className="rounded-sm border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--blood)] transition-colors"
              >
                {dict.home.viewTimeline}
              </Link>
            </div>
          </section>
        </MotionWrap>

        {/* Key Stats Computed from Data */}
        <MotionWrap delay={0.05}>
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card-surface rounded-sm p-5">
              <span className="font-editorial text-3xl font-semibold text-[var(--accent)]">
                {stats.totalIncidents}
              </span>
              <span className="mt-1 block text-xs text-[var(--muted)]">
                {dict.home.statsIncidents}
              </span>
            </div>
            <div className="card-surface rounded-sm p-5">
              <span className="font-editorial text-3xl font-semibold text-[var(--text)]">
                {stats.verifiedCount}
              </span>
              <span className="mt-1 block text-xs text-[var(--muted)]">
                {dict.home.statsVerified}
              </span>
            </div>
            <div className="card-crimson rounded-sm p-5">
              <span className="font-editorial text-3xl font-semibold text-[var(--danger)]">
                {stats.totalDeaths.toLocaleString("en-IN")}+
              </span>
              <span className="mt-1 block text-xs text-[var(--muted)]">
                {dict.home.statsLivesLost}
              </span>
            </div>
            <div className="card-surface rounded-sm p-5">
              <span className="font-editorial text-3xl font-semibold text-[var(--text)]">
                {stats.statesCount}
              </span>
              <span className="mt-1 block text-xs text-[var(--muted)]">
                {dict.home.statsStates}
              </span>
            </div>
          </section>
        </MotionWrap>

      <Divider withDiya />

      {/* Featured Attacks */}
      <MotionWrap delay={0.1}>
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--text)]">
                {dict.home.featuredTitle}
              </h2>
              <p className="text-sm text-[var(--muted)]">
                {dict.home.featuredSubtitle}
              </p>
            </div>
            <Link
              href={`/${lang}/explore`}
              className="text-sm font-medium text-[var(--accent)] hover:underline"
            >
              {dict.home.viewAll} →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((attack) => (
              <article
                key={attack.id}
                className="card-crimson rounded-sm p-5 flex flex-col justify-between gap-4 hover:border-[var(--blood)] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                    <span className="font-editorial text-lg font-semibold text-[var(--accent)]">
                      {attack.date.slice(0, 4)}
                    </span>
                    <time dateTime={attack.date}>{attack.date}</time>
                  </div>
                  <h3 className="font-editorial text-lg font-semibold text-[var(--text)] leading-snug">
                    {pickText(attack.title, lang)}
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    {pickText(attack.location.city, lang)}, {pickText(attack.location.state, lang)} •{" "}
                    <span className="font-semibold text-[var(--danger)]">
                      {getTotalDeathsDisplay(attack)} {dict.explore.deathsLabel}
                    </span>
                  </p>
                  <StatusBadge status={attack.responsibility.status} dict={dict} />
                  <p className="text-sm text-[var(--muted)] line-clamp-3">
                    {pickText(attack.summary, lang)}
                  </p>
                </div>

                <Link
                  href={`/${lang}/attacks/${attack.slug}`}
                  className="text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  {dict.explore.viewDetails} →
                </Link>
              </article>
            ))}
          </div>
        </section>
      </MotionWrap>

      <Divider />

      {/* Timeline Preview */}
      <MotionWrap delay={0.12}>
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--text)]">
                {lang === "hi" ? "ऐतिहासिक समयरेखा" : "Chronological Milestones"}
              </h2>
              <p className="text-sm text-[var(--muted)]">
                {lang === "hi"
                  ? "1993 से 2025 तक दर्ज प्रमुख घटनाओं की झलक।"
                  : "Selected milestones across decades documented in the archive."}
              </p>
            </div>
            <Link
              href={`/${lang}/timeline`}
              className="text-sm font-medium text-[var(--blood)] hover:underline"
            >
              {dict.home.viewTimeline} →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {timelinePreview.map((item) => (
              <Link
                key={item.id}
                href={`/${lang}/attacks/${item.slug}`}
                className="card-surface rounded-sm p-4 space-y-2 hover:border-[var(--blood)] transition-colors"
              >
                <span className="font-editorial text-2xl font-semibold text-[var(--blood)]">
                  {item.date.slice(0, 4)}
                </span>
                <h3 className="font-editorial text-sm font-semibold text-[var(--text)] line-clamp-2">
                  {pickText(item.title, lang)}
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  {pickText(item.location.city, lang)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </MotionWrap>

      {/* Map & Statistics Exhibition Strip */}
      <MotionWrap delay={0.14}>
        <section className="grid gap-6 md:grid-cols-2">
          <div className="card-surface rounded-sm p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.16em] text-[var(--accent)] font-semibold">
                {dict.nav.map}
              </span>
              <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
                {lang === "hi"
                  ? "मानचित्र पर घटनाएँ देखें"
                  : "Geographic Archive Across India"}
              </h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {lang === "hi"
                  ? "प्रत्येक दर्ज घटना के स्थान, क्लस्टर मार्कर और सीधे गूगल मैप्स लिंक देखें।"
                  : "Explore clustered incident locations across states and union territories with direct Google Maps coordinates."}
              </p>
            </div>
            <Link
              href={`/${lang}/map`}
              className="inline-flex w-fit items-center rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--blood)] transition-colors"
            >
              {lang === "hi" ? "मानचित्र खोलें" : "Open Interactive Map"} →
            </Link>
          </div>

          <div className="card-surface rounded-sm p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.16em] text-[var(--blood)] font-semibold">
                {dict.nav.statistics}
              </span>
              <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
                {lang === "hi"
                  ? "दशक, राज्य और प्रकार के अनुसार आँकड़े"
                  : "Archive Data by Decade & State"}
              </h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {lang === "hi"
                  ? "अभिलेख में दर्ज घटनाओं और जनहानि का दृश्य विश्लेषण देखें।"
                  : "Visual breakdown of documented incidents and recorded fatalities by decade, state, and attack type."}
              </p>
            </div>
            <Link
              href={`/${lang}/statistics`}
              className="inline-flex w-fit items-center rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--blood)] transition-colors"
            >
              {lang === "hi" ? "आँकड़े देखें" : "View Statistics"} →
            </Link>
          </div>
        </section>
      </MotionWrap>

      <Divider withDiya />

      {/* Solemn Memorial Strip */}
      <MotionWrap delay={0.16}>
        <section className="card-crimson rounded-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <DiyaMotif size={24} />
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
                  {lang === "hi" ? "श्रद्धांजलि पटल" : "In Solemn Remembrance"}
                </h2>
                <p className="text-xs text-[var(--muted)]">
                  {dict.footer.memorialNote}
                </p>
              </div>
            </div>
            <Link
              href={`/${lang}/memorial`}
              className="text-sm font-medium text-[var(--blood)] hover:underline"
            >
              {dict.nav.memorial} →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {memorialHeroes.map((item, idx) => (
              <Link
                key={idx}
                href={`/${lang}/attacks/${item.slug}`}
                className="rounded-sm border border-[var(--border)] bg-[var(--bg)] p-4 space-y-1 hover:border-[var(--blood)] transition-colors"
              >
                <span className="block font-editorial text-base font-semibold text-[var(--text)]">
                  {pickText(item.hero.name, lang)}
                </span>
                <span className="block text-xs text-[var(--muted)]">
                  {pickText(item.hero.role, lang)}
                </span>
                <span className="block text-[11px] font-medium text-[var(--accent)] pt-1">
                  {item.year}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </MotionWrap>
      </div>
    </div>
  );
}
