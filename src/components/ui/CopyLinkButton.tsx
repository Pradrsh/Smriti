"use client";

import React, { useState } from "react";
import { Check, Link2 } from "lucide-react";

interface CopyLinkButtonProps {
  label: string;
  copiedLabel: string;
}

export function CopyLinkButton({ label, copiedLabel }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--blood)] transition-colors"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5 text-[var(--muted)]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
