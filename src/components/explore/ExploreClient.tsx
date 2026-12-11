"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Fuse from "fuse.js";
import { LayoutGrid, List, Search, X } from "lucide-react";
import { ArchivePlaceholder } from "@/components/ui/ArchivePlaceholder";
import { Badge } from "@/components/ui/Badge";
import { StatusBadge } from "@/components/attack/StatusBadge";
import { pickText, type Dictionary, type Locale } from "@/lib/i18n";
import type { Attack } from "@/lib/schema";

interface ExploreClientProps {
  attacks: Attack[];
  lang: Locale;
  dict: Dictionary;
}

type SortOption = "dateDesc" | "dateAsc" | "deathsDesc" | "titleAsc";
type ViewMode = "cards" | "table";

function formatRange(count?: { exact?: number; min?: number; max?: number }): string {
  if (!count) return "—";
  if (count.exact !== undefined) return count.exact.toLocaleString("en-IN");
  if (count.min !== undefined && count.max !== undefined) {
    return `${count.min.toLocaleString("en-IN")}–${count.max.toLocaleString("en-IN")}`;
  }
  return "—";
}

function getDeathsCount(a: Attack): number {
  const c = a.casualties;
  if (c.totalVictimsKilled) return c.totalVictimsKilled.exact ?? c.totalVictimsKilled.min ?? 0;
  return (
    (c.civilians?.exact ?? c.civilians?.min ?? 0) +
    (c.securityPersonnel?.exact ?? c.securityPersonnel?.min ?? 0)
  );
}

function getDeathsDisplay(a: Attack): string {
  const c = a.casualties;
  if (c.totalVictimsKilled) return formatRange(c.totalVictimsKilled);
  if (c.civilians || c.securityPersonnel) {
    const min =
      (c.civilians?.exact ?? c.civilians?.min ?? 0) +
      (c.securityPersonnel?.exact ?? c.securityPersonnel?.min ?? 0);
    const max =
      (c.civilians?.exact ?? c.civilians?.max ?? 0) +
      (c.securityPersonnel?.exact ?? c.securityPersonnel?.max ?? 0);
    return min === max
      ? min.toLocaleString("en-IN")
      : `${min.toLocaleString("en-IN")}–${max.toLocaleString("en-IN")}`;
  }
  return "—";
}

export function ExploreClient({ attacks, lang, dict }: ExploreClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const yearFilter = searchParams.get("year") ?? "";
  const stateFilter = searchParams.get("state") ?? "";
  const typeFilter = searchParams.get("type") ?? "";
  const orgFilter = searchParams.get("org") ?? "";
  const statusFilter = searchParams.get("status") ?? "";
  const sortBy = (searchParams.get("sort") as SortOption) || "dateDesc";
  const viewMode = (searchParams.get("view") as ViewMode) || "cards";

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const clearAll = () => {
    router.replace(pathname, { scroll: false });
  };

  const hasActiveFilters = Boolean(
    query || yearFilter || stateFilter || typeFilter || orgFilter || statusFilter
  );

  // Build filter options
  const filterOptions = useMemo(() => {
    const years = Array.from(new Set(attacks.map((a) => a.date.slice(0, 4)))).sort(
      (a, b) => b.localeCompare(a)
    );
    const states = Array.from(new Set(attacks.map((a) => a.location.state.en))).sort();
    const types = Array.from(new Set(attacks.map((a) => a.type))).sort();
    const orgs = Array.from(new Set(attacks.map((a) => a.responsibility.name.en))).sort();
    const statuses = ["Court-proven", "Claimed", "Alleged", "Unsolved"] as const;
    return { years, states, types, orgs, statuses };
  }, [attacks]);

  const fuse = useMemo(() => {
    return new Fuse(attacks, {
      keys: [
        "title.en",
        "title.hi",
        "location.city.en",
        "location.city.hi",
        "location.state.en",
        "location.state.hi",
        "summary.en",
        "summary.hi",
        "responsibility.name.en",
        "responsibility.name.hi",
      ],
      threshold: 0.35,
      ignoreLocation: true,
    });
  }, [attacks]);

  const filteredAttacks = useMemo(() => {
    let list = query.trim()
      ? fuse.search(query.trim()).map((r) => r.item)
      : [...attacks];

    if (yearFilter) {
      list = list.filter((a) => a.date.startsWith(yearFilter));
    }
    if (stateFilter) {
      list = list.filter((a) => a.location.state.en === stateFilter);
    }
    if (typeFilter) {
      list = list.filter((a) => a.type === typeFilter);
    }
    if (orgFilter) {
      list = list.filter((a) => a.responsibility.name.en === orgFilter);
    }
    if (statusFilter) {
      list = list.filter((a) => a.responsibility.status === statusFilter);
    }

    list.sort((a, b) => {
      if (sortBy === "dateAsc") return a.date.localeCompare(b.date);
      if (sortBy === "deathsDesc") return getDeathsCount(b) - getDeathsCount(a);
      if (sortBy === "titleAsc") {
        return pickText(a.title, lang).localeCompare(pickText(b.title, lang));
      }
      return b.date.localeCompare(a.date);
    });

    return list;
  }, [
    attacks,
    fuse,
    query,
    yearFilter,
    stateFilter,
    typeFilter,
    orgFilter,
    statusFilter,
    sortBy,
    lang,
  ]);

  const resultsText = dict.explore.resultsCount
    .replace("{count}", String(filteredAttacks.length))
    .replace("{total}", String(attacks.length));

  return (
    <div className="space-y-8">
      {/* Search & Filter Panel */}
      <section className="card-surface rounded-sm p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <label htmlFor="explore-search" className="sr-only">
              {dict.explore.searchLabel}
            </label>
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted)]" />
            <input
              id="explore-search"
              type="search"
              value={query}
              onChange={(e) => updateParam("q", e.target.value)}
              placeholder={dict.explore.searchPlaceholder}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] pl-10 pr-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
            />
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="explore-sort" className="text-xs font-medium text-[var(--muted)] whitespace-nowrap">
              {dict.explore.sortBy}
            </label>
            <select
              id="explore-sort"
              value={sortBy}
              onChange={(e) => updateParam("sort", e.target.value)}
              className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
            >
              <option value="dateDesc">{dict.explore.sortDateDesc}</option>
              <option value="dateAsc">{dict.explore.sortDateAsc}</option>
              <option value="deathsDesc">{dict.explore.sortDeathsDesc}</option>
              <option value="titleAsc">{dict.explore.sortTitleAsc}</option>
            </select>

            <div className="flex rounded-sm border border-[var(--border)] overflow-hidden">
              <button
                type="button"
                onClick={() => updateParam("view", "cards")}
                className={`p-2 text-xs flex items-center gap-1.5 ${
                  viewMode === "cards"
                    ? "bg-[var(--accent)] text-white"
                    : "bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]"
                }`}
                aria-label={dict.explore.viewCards}
                aria-pressed={viewMode === "cards"}
              >
                <LayoutGrid className="h-4 w-4" />
                <span className="hidden sm:inline">{dict.explore.viewCards}</span>
              </button>
              <button
                type="button"
                onClick={() => updateParam("view", "table")}
                className={`p-2 text-xs flex items-center gap-1.5 ${
                  viewMode === "table"
                    ? "bg-[var(--accent)] text-white"
                    : "bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]"
                }`}
                aria-label={dict.explore.viewTable}
                aria-pressed={viewMode === "table"}
              >
                <List className="h-4 w-4" />
                <span className="hidden sm:inline">{dict.explore.viewTable}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label htmlFor="filter-year" className="block text-xs font-medium text-[var(--muted)] mb-1">
              {dict.explore.filterYear}
            </label>
            <select
              id="filter-year"
              value={yearFilter}
              onChange={(e) => updateParam("year", e.target.value)}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
            >
              <option value="">{dict.explore.allOption}</option>
              {filterOptions.years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-state" className="block text-xs font-medium text-[var(--muted)] mb-1">
              {dict.explore.filterState}
            </label>
            <select
              id="filter-state"
              value={stateFilter}
              onChange={(e) => updateParam("state", e.target.value)}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
            >
              <option value="">{dict.explore.allOption}</option>
              {filterOptions.states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-type" className="block text-xs font-medium text-[var(--muted)] mb-1">
              {dict.explore.filterType}
            </label>
            <select
              id="filter-type"
              value={typeFilter}
              onChange={(e) => updateParam("type", e.target.value)}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
            >
              <option value="">{dict.explore.allOption}</option>
              {filterOptions.types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-org" className="block text-xs font-medium text-[var(--muted)] mb-1">
              {dict.explore.filterOrg}
            </label>
            <select
              id="filter-org"
              value={orgFilter}
              onChange={(e) => updateParam("org", e.target.value)}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
            >
              <option value="">{dict.explore.allOption}</option>
              {filterOptions.orgs.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-status" className="block text-xs font-medium text-[var(--muted)] mb-1">
              {dict.explore.filterStatus}
            </label>
            <select
              id="filter-status"
              value={statusFilter}
              onChange={(e) => updateParam("status", e.target.value)}
              className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
            >
              <option value="">{dict.explore.allOption}</option>
              {filterOptions.statuses.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result count & clear filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border)] text-xs text-[var(--muted)]">
          <span aria-live="polite">{resultsText}</span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-medium text-[var(--text)] hover:border-[var(--accent)] transition-colors"
            >
              <X className="h-3.5 w-3.5" />
              {dict.explore.clearFilters}
            </button>
          )}
        </div>
      </section>

      {/* Empty State */}
      {filteredAttacks.length === 0 ? (
        <section className="card-surface rounded-sm p-12 text-center space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[var(--text)]">
            {dict.explore.emptyTitle}
          </h2>
          <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
            {dict.explore.emptyBody}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="rounded-sm bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity"
            >
              {dict.explore.clearFilters}
            </button>
          )}
        </section>
      ) : viewMode === "cards" ? (
        /* Cards View */
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAttacks.map((attack) => {
            const firstImage = attack.images[0];
            const credit = firstImage?.credit ?? "Designed Memorial Archive Placeholder";
            const year = attack.date.slice(0, 4);
            const city = pickText(attack.location.city, lang);
            const state = pickText(attack.location.state, lang);
            const deaths = getDeathsDisplay(attack);
            const injured = formatRange(attack.casualties.injured);

            return (
              <article
                key={attack.id}
                className="card-surface rounded-sm flex flex-col overflow-hidden transition-shadow hover:shadow-md"
              >
                {firstImage?.src ? (
                  <div className="relative h-44 w-full bg-[var(--surface-elevated)] border-b border-[var(--border)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={firstImage.src}
                      alt={pickText(firstImage.alt, lang)}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-1.5 right-2 rounded-sm bg-[var(--bg)]/90 px-2 py-0.5 text-[10px] text-[var(--muted)]">
                      {dict.explore.creditPrefix} {credit}
                    </span>
                  </div>
                ) : (
                  <ArchivePlaceholder
                    city={city}
                    year={year}
                    credit={credit}
                    creditPrefix={dict.explore.creditPrefix}
                    label={dict.explore.imagePlaceholder}
                    className="h-44"
                  />
                )}

                <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
                      <time dateTime={attack.date}>{attack.date}</time>
                      <span>{attack.type}</span>
                    </div>

                    <h2 className="font-editorial text-lg font-semibold leading-snug text-[var(--text)]">
                      {pickText(attack.title, lang)}
                    </h2>

                    <p className="text-xs text-[var(--muted)]">
                      {city}, {state}
                    </p>

                    <div className="grid grid-cols-2 gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs">
                      <div>
                        <span className="block text-[var(--muted)]">
                          {dict.explore.deathsLabel}
                        </span>
                        <span className="font-semibold text-[var(--danger)]">
                          {deaths}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[var(--muted)]">
                          {dict.explore.injuredLabel}
                        </span>
                        <span className="font-semibold text-[var(--text)]">
                          {injured}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[11px] uppercase tracking-wider text-[var(--muted)]">
                        {dict.explore.responsibilityLabel}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-medium text-[var(--text)]">
                          {pickText(attack.responsibility.name, lang)}
                        </span>
                        <StatusBadge status={attack.responsibility.status} dict={dict} />
                        {!attack.verified && (
                          <Badge variant="pending">{dict.status.verificationPending}</Badge>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-[var(--muted)] line-clamp-3 leading-relaxed">
                      {pickText(attack.summary, lang)}
                    </p>
                  </div>

                  <Link
                    href={`/${lang}/attacks/${attack.slug}`}
                    className="inline-flex w-full items-center justify-center rounded-sm bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
                  >
                    {dict.explore.viewDetails}
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        /* Table View */
        <section className="card-surface rounded-sm overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-elevated)] text-xs uppercase tracking-wider text-[var(--muted)]">
                <th className="px-4 py-3 font-medium">{dict.detail.date}</th>
                <th className="px-4 py-3 font-medium">Incident</th>
                <th className="px-4 py-3 font-medium">{dict.detail.location}</th>
                <th className="px-4 py-3 font-medium">{dict.explore.deathsLabel}</th>
                <th className="px-4 py-3 font-medium">{dict.explore.injuredLabel}</th>
                <th className="px-4 py-3 font-medium">{dict.explore.responsibilityLabel}</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filteredAttacks.map((attack) => (
                <tr key={attack.id} className="hover:bg-[var(--bg)]/60 transition-colors">
                  <td className="px-4 py-3.5 whitespace-nowrap text-xs text-[var(--muted)]">
                    {attack.date}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-[var(--text)]">
                    {pickText(attack.title, lang)}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[var(--muted)]">
                    {pickText(attack.location.city, lang)}, {pickText(attack.location.state, lang)}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[var(--danger)] whitespace-nowrap">
                    {getDeathsDisplay(attack)}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    {formatRange(attack.casualties.injured)}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs">{pickText(attack.responsibility.name, lang)}</span>
                      <StatusBadge status={attack.responsibility.status} dict={dict} />
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <Link
                      href={`/${lang}/attacks/${attack.slug}`}
                      className="text-xs font-semibold text-[var(--accent)] hover:underline"
                    >
                      {dict.explore.viewDetails} →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
