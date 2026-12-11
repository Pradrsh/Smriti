"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTop({ label = "Back to top" }: { label?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={label}
      title={label}
      className="fixed bottom-6 right-6 z-40 rounded-full border border-[var(--border)] bg-[var(--surface)] p-3 text-[var(--text)] shadow-md hover:border-[var(--blood)] hover:text-[var(--blood)] transition-colors"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
