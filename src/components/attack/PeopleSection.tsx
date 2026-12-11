import React from "react";
import { User } from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { pickText, type Dictionary, type Locale } from "@/lib/i18n";
import type { Person, PersonStatus } from "@/lib/schema";

interface PeopleSectionProps {
  people: Person[];
  lang: Locale;
  dict: Dictionary;
}

function getStatusDisplay(
  status: PersonStatus,
  dict: Dictionary
): { label: string; variant: BadgeVariant } {
  switch (status) {
    case "Killed during attack":
      return { label: dict.detail.statusKilled, variant: "default" };
    case "Convicted":
      return { label: dict.detail.statusConvicted, variant: "court-proven" };
    case "Accused/Under trial":
      return { label: dict.detail.statusUnderTrial, variant: "alleged" };
    case "Absconding/Wanted":
      return { label: dict.detail.statusAbsconding, variant: "claimed" };
    case "Acquitted":
      return { label: dict.detail.statusAcquitted, variant: "default" };
  }
}

export function PeopleSection({ people, lang, dict }: PeopleSectionProps) {
  if (!people || people.length === 0) return null;

  const nonAcquitted = people.filter((p) => p.status !== "Acquitted");
  const acquitted = people.filter((p) => p.status === "Acquitted");

  return (
    <section className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
          {dict.detail.peopleTitle}
        </h2>
        <p className="text-xs text-[var(--muted)]">
          {dict.detail.peopleSubtitle}
        </p>
      </div>

      {nonAcquitted.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {nonAcquitted.map((person, idx) => {
            const statusInfo = getStatusDisplay(person.status, dict);
            const hasPhoto = Boolean(person.photo?.src);

            return (
              <div
                key={idx}
                className="card-surface rounded-sm p-4 flex items-start gap-4"
              >
                {/* Small portrait or neutral silhouette */}
                <div className="shrink-0 flex flex-col items-center gap-1 w-14">
                  {hasPhoto && person.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={person.photo.src}
                      alt={pickText(person.name, lang)}
                      loading="lazy"
                      className="h-14 w-14 rounded-sm object-cover border border-[var(--border)]"
                    />
                  ) : (
                    <div
                      className="h-14 w-14 rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--muted)]"
                      aria-label={dict.detail.photoNotAvailable}
                    >
                      <User className="h-6 w-6 opacity-60" />
                    </div>
                  )}
                  <span className="text-[10px] leading-tight text-center text-[var(--muted)]">
                    {hasPhoto && person.photo
                      ? person.photo.credit
                      : dict.detail.photoNotAvailable}
                  </span>
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-editorial text-base font-semibold text-[var(--text)]">
                      {pickText(person.name, lang)}
                    </h3>
                    <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                  </div>

                  {person.aliases.length > 0 && (
                    <p className="text-xs text-[var(--muted)]">
                      {dict.detail.aliasesLabel}: {person.aliases.join(", ")}
                    </p>
                  )}

                  <p className="text-xs text-[var(--text)]/90">
                    {pickText(person.role, lang)}
                  </p>

                  {person.organisation && (
                    <p className="text-xs text-[var(--muted)]">
                      {pickText(person.organisation, lang)}
                    </p>
                  )}

                  {person.outcome && (
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {pickText(person.outcome, lang)}
                    </p>
                  )}

                  {person.sources.length > 0 && (
                    <p className="text-[11px] text-[var(--muted)] pt-0.5">
                      {dict.detail.sources}: {person.sources.join("; ")}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Acquitted persons listed separately, without photos */}
      {acquitted.length > 0 && (
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="font-editorial text-lg font-semibold text-[var(--text)]">
              {dict.detail.acquittedTitle}
            </h3>
            <p className="text-xs text-[var(--muted)]">
              {dict.detail.acquittedNote}
            </p>
          </div>

          <ul className="divide-y divide-[var(--border)]">
            {acquitted.map((person, idx) => (
              <li key={idx} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-sm text-[var(--text)]">
                    {pickText(person.name, lang)}
                  </span>
                  <Badge variant="default">{dict.detail.statusAcquitted}</Badge>
                </div>
                <p className="text-xs text-[var(--muted)]">
                  {pickText(person.role, lang)}
                </p>
                {person.outcome && (
                  <p className="text-xs text-[var(--text)]/90">
                    {pickText(person.outcome, lang)}
                  </p>
                )}
                {person.sources.length > 0 && (
                  <p className="text-[11px] text-[var(--muted)]">
                    {dict.detail.sources}: {person.sources.join("; ")}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
