import React from "react";

export type BadgeVariant =
  | "default"
  | "accent"
  | "court-proven"
  | "claimed"
  | "alleged"
  | "unsolved"
  | "pending";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)]",
  accent:
    "border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]",
  "court-proven":
    "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]",
  claimed:
    "border-[var(--danger)]/35 bg-[var(--danger-soft)] text-[var(--danger)]",
  alleged:
    "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--muted)]",
  unsolved:
    "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]",
  pending:
    "border-[var(--border)] border-dashed bg-[var(--surface)] text-[var(--muted)]",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 text-xs font-medium tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
