import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { ArchivePlaceholder } from "@/components/ui/ArchivePlaceholder";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { DiyaMotif } from "@/components/ui/DiyaMotif";
import { StatusBadge } from "@/components/attack/StatusBadge";
import { PeopleSection } from "@/components/attack/PeopleSection";
import { MiniMap } from "@/components/attack/MiniMap";
import { CopyLinkButton } from "@/components/ui/CopyLinkButton";
import {
  formatCasualtyCount,
  getAdjacentAttacks,
  getAllAttacks,
  getAttackBySlug,
  getTotalDeathsDisplay,
} from "@/lib/data";
import { getDictionary, isValidLocale, locales, pickText, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  const attacks = getAllAttacks();
  return locales.flatMap((lang) =>
    attacks.map((attack) => ({
      lang,
      slug: attack.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "en";
  const attack = getAttackBySlug(slug);
  if (!attack) return { title: "Not Found" };
  return {
    title: pickText(attack.title, lang),
    description: pickText(attack.summary, lang),
  };
}

export default async function AttackDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  if (!isValidLocale(rawLang)) notFound();
  const lang = rawLang;
  const dict = getDictionary(lang);

  const attack = getAttackBySlug(slug);
  if (!attack) notFound();

  const { prev, next } = getAdjacentAttacks(slug);
  const city = pickText(attack.location.city, lang);
  const state = pickText(attack.location.state, lang);
  const exactLocation = pickText(attack.location.exactLocation, lang);
  const year = attack.date.slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pickText(attack.title, lang),
    description: pickText(attack.summary, lang),
    datePublished: attack.date,
    dateModified: attack.lastVerified,
    inLanguage: lang,
    spatialCoverage: {
      "@type": "Place",
      name: `${city}, ${state}, India`,
      geo: {
        "@type": "GeoCoordinates",
        latitude: attack.location.lat,
        longitude: attack.location.lng,
      },
    },
  };

  return (
    <div className="memorial-hero-wash">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 space-y-10">
      {/* Breadcrumb / Back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/${lang}/explore`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {dict.detail.backToExplore}
        </Link>
        <CopyLinkButton
          label={lang === "hi" ? "अभिलेख लिंक कॉपी करें" : "Copy archive link"}
          copiedLabel={lang === "hi" ? "लिंक कॉपी हुआ" : "Copied"}
        />
      </div>

      {/* Verification Pending Banner */}
      {!attack.verified && (
        <div
          role="note"
          className="rounded-sm border border-dashed border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--text)]"
        >
          {dict.detail.pendingNotice}
        </div>
      )}

      {/* Header + Mini Map */}
      <header className="grid gap-8 lg:grid-cols-3 items-start">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--muted)]">
            <span className="font-editorial text-lg font-semibold text-[var(--accent)]">
              {year}
            </span>
            <span>•</span>
            <time dateTime={attack.date}>
              {attack.date}
              {attack.endDate ? ` – ${attack.endDate}` : ""}
            </time>
            {attack.time && (
              <>
                <span>•</span>
                <span>{attack.time}</span>
              </>
            )}
            <Badge>{attack.type}</Badge>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight text-[var(--text)]">
            {pickText(attack.title, lang)}
          </h1>

          <p className="text-sm font-medium text-[var(--muted)]">
            {exactLocation ? `${exactLocation} — ` : ""}
            {city}, {state}
          </p>

          <p className="text-base text-[var(--text)]/90 leading-relaxed pt-1">
            {pickText(attack.summary, lang)}
          </p>
        </div>

        {/* Mini Map */}
        <div className="space-y-2">
          <MiniMap
            lat={attack.location.lat}
            lng={attack.location.lng}
            label={`${city}, ${state}`}
          />
          <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--muted)]">
            <span>
              {attack.location.lat.toFixed(4)}° N, {attack.location.lng.toFixed(4)}° E
            </span>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${attack.location.lat},${attack.location.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
            >
              {dict.detail.openInGoogleMaps}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      {attack.images[0]?.src && (
        <figure className="card-surface rounded-sm overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={attack.images[0].src}
            alt={pickText(attack.images[0].alt, lang)}
            className="h-64 sm:h-80 w-full object-cover"
          />
          <figcaption className="px-5 py-3 text-xs text-[var(--muted)] flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)]">
            <span className="text-[var(--text)]">
              {pickText(attack.images[0].caption, lang)}
            </span>
            <span>
              {dict.explore.creditPrefix} {attack.images[0].credit} ({attack.images[0].licence})
              {attack.images[0].url && (
                <>
                  {" · "}
                  <a
                    href={attack.images[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] hover:underline"
                  >
                    {dict.detail.imageSourceLink}
                  </a>
                </>
              )}
            </span>
          </figcaption>
        </figure>
      )}

      {/* Quick Facts Box */}
      <section
        aria-labelledby="quick-facts-heading"
        className="card-crimson rounded-sm p-6"
      >
        <h2
          id="quick-facts-heading"
          className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)] mb-4"
        >
          {dict.detail.quickFacts}
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
          <div>
            <dt className="text-xs text-[var(--muted)]">{dict.detail.date}</dt>
            <dd className="mt-1 font-medium text-[var(--text)]">
              {attack.date}
              {attack.endDate ? ` – ${attack.endDate}` : ""}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--muted)]">{dict.detail.location}</dt>
            <dd className="mt-1 font-medium text-[var(--text)]">
              {city}, {state}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--muted)]">{dict.explore.deathsLabel}</dt>
            <dd className="mt-1 font-semibold text-[var(--danger)]">
              {getTotalDeathsDisplay(attack)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--muted)]">{dict.detail.responsibility}</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-2">
              <span className="font-medium text-[var(--text)]">
                {pickText(attack.responsibility.name, lang)}
              </span>
              <StatusBadge status={attack.responsibility.status} dict={dict} />
            </dd>
          </div>
        </dl>
      </section>

      {/* Background */}
      {attack.background && (
        <section className="space-y-3">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
            {dict.detail.background}
          </h2>
          <p className="text-base text-[var(--text)]/90 leading-relaxed">
            {pickText(attack.background, lang)}
          </p>
        </section>
      )}

      {/* Hour-by-Hour Timeline */}
      {attack.timeline.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
            {dict.detail.timeline}
          </h2>
          <ol className="relative border-l border-[var(--border)] ml-3 space-y-6 pl-6">
            {attack.timeline.map((ev, i) => (
              <li key={i} className="relative">
                <span
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg)]"
                  aria-hidden="true"
                />
                <time className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {ev.time}
                </time>
                <h3 className="font-editorial text-lg font-medium text-[var(--text)] mt-0.5">
                  {pickText(ev.title, lang)}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mt-1">
                  {pickText(ev.description, lang)}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Casualties Breakdown */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
          {dict.detail.casualties}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="card-crimson rounded-sm p-4">
            <span className="block text-xs text-[var(--muted)]">
              {dict.detail.civilians}
            </span>
            <span className="mt-1 block font-editorial text-2xl font-semibold text-[var(--danger)]">
              {attack.casualties.civilians
                ? formatCasualtyCount(attack.casualties.civilians)
                : attack.casualties.totalVictimsKilled
                ? formatCasualtyCount(attack.casualties.totalVictimsKilled) + "*"
                : dict.detail.notDisclosed}
            </span>
          </div>

          <div className="card-crimson rounded-sm p-4">
            <span className="block text-xs text-[var(--muted)]">
              {dict.detail.securityPersonnel}
            </span>
            <span className="mt-1 block font-editorial text-2xl font-semibold text-[var(--danger)]">
              {attack.casualties.securityPersonnel
                ? formatCasualtyCount(attack.casualties.securityPersonnel)
                : "—"}
            </span>
          </div>

          <div className="card-surface rounded-sm p-4">
            <span className="block text-xs text-[var(--muted)]">
              {dict.detail.attackers}
            </span>
            <span className="mt-1 block font-editorial text-2xl font-semibold text-[var(--text)]">
              {formatCasualtyCount(attack.casualties.attackers)}
            </span>
          </div>

          <div className="card-surface rounded-sm p-4">
            <span className="block text-xs text-[var(--muted)]">
              {dict.detail.injured}
            </span>
            <span className="mt-1 block font-editorial text-2xl font-semibold text-[var(--text)]">
              {formatCasualtyCount(attack.casualties.injured)}
            </span>
          </div>
        </div>

        {(attack.casualties.totalVictimsKilled?.note ||
          attack.casualties.injured?.note ||
          attack.casualties.civilians?.note ||
          attack.casualties.securityPersonnel?.note) && (
          <p className="text-xs text-[var(--muted)]">
            *{" "}
            {pickText(
              attack.casualties.totalVictimsKilled?.note ??
                attack.casualties.civilians?.note ??
                attack.casualties.securityPersonnel?.note ??
                attack.casualties.injured?.note,
              lang
            )}
          </p>
        )}
      </section>

      {/* Investigation, Trial, Verdict, Appeals */}
      <section className="card-surface rounded-sm p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
            {dict.detail.legal}
          </h2>
          {attack.legal.statusAsOf && (
            <span className="text-xs text-[var(--muted)]">
              {dict.detail.statusAsOf}: <strong>{attack.legal.statusAsOf}</strong>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-[var(--text)]">
            {pickText(attack.responsibility.name, lang)}
          </span>
          <StatusBadge status={attack.responsibility.status} dict={dict} />
        </div>
        {attack.responsibility.details && (
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {pickText(attack.responsibility.details, lang)}
          </p>
        )}

        <dl className="grid gap-4 sm:grid-cols-2 pt-2 text-sm">
          {attack.legal.investigation && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {dict.detail.investigation}
              </dt>
              <dd className="mt-1 text-[var(--text)]/90 leading-relaxed">
                {pickText(attack.legal.investigation, lang)}
              </dd>
            </div>
          )}
          {attack.legal.trial && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {dict.detail.trial}
              </dt>
              <dd className="mt-1 text-[var(--text)]/90 leading-relaxed">
                {pickText(attack.legal.trial, lang)}
              </dd>
            </div>
          )}
          {attack.legal.verdict && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {dict.detail.verdict}
              </dt>
              <dd className="mt-1 text-[var(--text)]/90 leading-relaxed">
                {pickText(attack.legal.verdict, lang)}
              </dd>
            </div>
          )}
          {attack.legal.appeals && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {dict.detail.appeals}
              </dt>
              <dd className="mt-1 text-[var(--text)]/90 leading-relaxed">
                {pickText(attack.legal.appeals, lang)}
              </dd>
            </div>
          )}
        </dl>
      </section>

      {/* Heroes & Victims Remembered */}
      {attack.heroes.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <DiyaMotif size={22} />
            <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
              {dict.detail.heroes}
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {attack.heroes.map((hero, idx) => (
              <div key={idx} className="card-crimson rounded-sm p-4 flex items-start gap-3.5">
                {hero.photo?.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={hero.photo.src}
                    alt={pickText(hero.name, lang)}
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded-sm object-cover object-top border border-[var(--border)]"
                  />
                ) : (
                  <div className="h-16 w-16 shrink-0 rounded-sm bg-[var(--surface-elevated)] border border-[var(--border)] flex items-center justify-center">
                    <DiyaMotif size={22} />
                  </div>
                )}
                <div className="space-y-1 min-w-0">
                  <h3 className="font-editorial text-base font-semibold text-[var(--text)]">
                    {pickText(hero.name, lang)}
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    {pickText(hero.role, lang)}
                  </p>
                  {hero.honour && (
                    <Badge variant="accent">{pickText(hero.honour, lang)}</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Government Response & Policy Changes */}
      {attack.aftermath && (
        <section className="space-y-3">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
            {dict.detail.aftermath}
          </h2>
          <p className="text-base text-[var(--text)]/90 leading-relaxed">
            {pickText(attack.aftermath, lang)}
          </p>
        </section>
      )}

      {/* Attackers and Accused (with Acquitted listed separately) */}
      <PeopleSection people={attack.people} lang={lang} dict={dict} />

      {/* Image Gallery */}
      {attack.images.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
            {dict.detail.gallery}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {attack.images.map((img, i) => (
              <figure key={i} className="card-surface rounded-sm overflow-hidden">
                {img.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={img.src}
                    alt={pickText(img.alt, lang)}
                    loading="lazy"
                    className="h-56 w-full object-cover"
                  />
                ) : (
                  <ArchivePlaceholder
                    city={city}
                    year={year}
                    credit={img.credit}
                    creditPrefix={dict.explore.creditPrefix}
                    label={dict.explore.imagePlaceholder}
                    className="h-56"
                  />
                )}
                <figcaption className="p-4 text-xs text-[var(--muted)] space-y-1">
                  <p className="text-[var(--text)]">{pickText(img.caption, lang)}</p>
                  <p>
                    {dict.explore.creditPrefix} {img.credit} ({img.licence})
                    {img.url && (
                      <>
                        {" · "}
                        <a
                          href={img.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--accent)] hover:underline"
                        >
                          {dict.detail.imageSourceLink}
                        </a>
                      </>
                    )}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <Divider withDiya />

      {/* Sources */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
            {dict.detail.sources}
          </h2>
          <span className="text-xs text-[var(--muted)]">
            {dict.detail.lastVerified}: <strong>{attack.lastVerified}</strong>
          </span>
        </div>
        <ol className="list-decimal list-inside space-y-2.5 text-sm">
          {attack.sources.map((src, i) => (
            <li key={i} className="text-[var(--text)]/90">
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
              >
                {src.title}
                <ExternalLink className="h-3 w-3" />
              </a>{" "}
              <span className="text-xs text-[var(--muted)]">
                — {src.publisher} ({dict.detail.accessed}: {src.accessed})
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Incident navigation"
        className="grid gap-4 sm:grid-cols-2 pt-6 border-t border-[var(--border)]"
      >
        {prev ? (
          <Link
            href={`/${lang}/attacks/${prev.slug}`}
            className="card-surface rounded-sm p-4 hover:border-[var(--accent)] transition-colors"
          >
            <span className="flex items-center gap-1 text-xs text-[var(--muted)]">
              <ArrowLeft className="h-3.5 w-3.5" />
              {dict.detail.previousAttack}
            </span>
            <span className="mt-1 block font-editorial text-base font-semibold text-[var(--text)]">
              {pickText(prev.title, lang)}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {next && (
          <Link
            href={`/${lang}/attacks/${next.slug}`}
            className="card-surface rounded-sm p-4 text-right hover:border-[var(--accent)] transition-colors"
          >
            <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)]">
              {dict.detail.nextAttack}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="mt-1 block font-editorial text-base font-semibold text-[var(--text)]">
              {pickText(next.title, lang)}
            </span>
          </Link>
        )}
      </nav>
      </article>
    </div>
  );
}
