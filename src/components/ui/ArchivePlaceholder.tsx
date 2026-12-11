import React from "react";
import { DiyaMotif } from "./DiyaMotif";

interface ArchivePlaceholderProps {
  city: string;
  year: string;
  credit: string;
  creditPrefix?: string;
  label?: string;
  className?: string;
}

export function ArchivePlaceholder({
  city,
  year,
  credit,
  creditPrefix = "Credit:",
  label = "Designed Archive Placeholder",
  className = "",
}: ArchivePlaceholderProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-[var(--surface-elevated)] border-b border-[var(--border)] px-4 py-6 text-center select-none ${className}`}
      role="img"
      aria-label={`${label} — ${city}, ${year}`}
    >
      <div className="mb-2 opacity-85">
        <DiyaMotif size={24} />
      </div>
      <span className="font-editorial text-2xl font-semibold tracking-tight text-[var(--accent)]">
        {year}
      </span>
      <span className="mt-0.5 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
        {city}
      </span>
      <span className="mt-3 text-[11px] text-[var(--muted)]/85">
        {creditPrefix} {credit}
      </span>
    </div>
  );
}
