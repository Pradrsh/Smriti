import React from "react";
import { DiyaMotif } from "./DiyaMotif";

interface DividerProps {
  withDiya?: boolean;
  label?: string;
  className?: string;
}

export function Divider({ withDiya = false, label, className = "" }: DividerProps) {
  if (!withDiya && !label) {
    return (
      <hr
        className={`border-t border-[var(--border)] my-10 ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`flex items-center gap-4 my-10 ${className}`}
      role="separator"
      aria-label={label}
    >
      <div className="h-px flex-1 bg-[var(--border)]" />
      {withDiya && <DiyaMotif size={20} />}
      {label && (
        <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] font-medium">
          {label}
        </span>
      )}
      <div className="h-px flex-1 bg-[var(--border)]" />
    </div>
  );
}
