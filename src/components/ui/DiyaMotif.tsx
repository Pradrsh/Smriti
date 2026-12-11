import React from "react";

interface DiyaMotifProps {
  className?: string;
  size?: number;
  label?: string;
}

/**
 * Subtle earthen diya (oil lamp) motif used in memorial sections.
 * Respects prefers-reduced-motion via .diya-flame in globals.css.
 */
export function DiyaMotif({
  className = "",
  size = 24,
  label,
}: DiyaMotifProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {/* Flame */}
      <path
        className="diya-flame"
        d="M16 4.5C16 4.5 19.6 9.3 19.6 12.6C19.6 14.7 18 16.3 16 16.3C14 16.3 12.4 14.7 12.4 12.6C12.4 9.3 16 4.5 16 4.5Z"
        fill="var(--accent)"
      />
      <path
        d="M16 8.5C16 8.5 17.6 10.9 17.6 12.5C17.6 13.5 16.9 14.2 16 14.2C15.1 14.2 14.4 13.5 14.4 12.5C14.4 10.9 16 8.5 16 8.5Z"
        fill="#F4F1EA"
        fillOpacity="0.85"
      />
      {/* Lamp bowl */}
      <path
        d="M6.5 18.5C6.5 18.5 10.8 19.5 16 19.5C21.2 19.5 25.5 18.5 25.5 18.5C24.5 23.2 20.8 26 16 26C11.2 26 7.5 23.2 6.5 18.5Z"
        stroke="var(--accent)"
        strokeWidth="1.4"
        fill="var(--accent-soft)"
      />
      {/* Base */}
      <path
        d="M12.5 27.5H19.5"
        stroke="var(--muted)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
