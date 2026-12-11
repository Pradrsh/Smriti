import { IndiaMap } from "@/components/map/IndiaMap";
import { getAllAttacks } from "@/lib/data";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";

export default async function MapPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "en";
  const dict = getDictionary(lang);
  const attacks = getAllAttacks();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 space-y-6">
      <header className="max-w-3xl space-y-2">
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text)]">
          {dict.nav.map}
        </h1>
        <p className="text-sm text-[var(--muted)]">
          {lang === "hi"
            ? "अभिलेख में दर्ज घटनाओं के स्थान। किसी भी मार्कर पर क्लिक करके विवरण देखें।"
            : "Locations of documented incidents in this archive. Select any marker to view the incident summary."}
        </p>
      </header>

      <div className="card-surface rounded-sm p-2">
        <IndiaMap attacks={attacks} lang={lang} />
      </div>
    </div>
  );
}
