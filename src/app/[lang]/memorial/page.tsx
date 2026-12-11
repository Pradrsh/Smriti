import { DiyaMotif } from "@/components/ui/DiyaMotif";
import { MemorialClient, type MemorialEntry } from "@/components/memorial/MemorialClient";
import { getAllAttacks } from "@/lib/data";
import { getDictionary, isValidLocale, pickText, type Locale } from "@/lib/i18n";

export default async function MemorialPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "en";
  const dict = getDictionary(lang);
  const attacks = getAllAttacks();

  const entries: MemorialEntry[] = attacks.flatMap((a) =>
    a.heroes.map((h) => ({
      hero: h,
      attackTitle: pickText(a.title, lang),
      attackSlug: a.slug,
      date: a.date,
    }))
  );

  return (
    <div className="memorial-hero-wash">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
        <header className="max-w-2xl space-y-3 border-l-4 border-[var(--blood)] pl-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--blood)] font-semibold">
            <DiyaMotif size={20} />
            <span>{dict.nav.memorial}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text)]">
            {lang === "hi" ? "श्रद्धांजलि एवं स्मरण" : "In Solemn Remembrance"}
          </h1>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {dict.footer.memorialNote}
          </p>
        </header>

        <MemorialClient entries={entries} lang={lang} dict={dict} />
      </div>
    </div>
  );
}
