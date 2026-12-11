"use client";

import React from "react";
import { Download } from "lucide-react";
import type { Attack } from "@/lib/schema";

interface ExportButtonsProps {
  attacks: Attack[];
  lang: "en" | "hi";
}

function downloadFile(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ExportButtons({ attacks, lang }: ExportButtonsProps) {
  const handleJson = () => {
    downloadFile(
      JSON.stringify(attacks, null, 2),
      "smriti-india-remembers-archive.json",
      "application/json"
    );
  };

  const handleCsv = () => {
    const headers = [
      "id",
      "date",
      "title_en",
      "city",
      "state",
      "type",
      "responsibility",
      "responsibility_status",
      "last_verified",
      "sources_count",
    ];
    const escape = (v: string | number) =>
      `"${String(v).replace(/"/g, '""')}"`;

    const rows = attacks.map((a) =>
      [
        a.id,
        a.date,
        a.title.en,
        a.location.city.en,
        a.location.state.en,
        a.type,
        a.responsibility.name.en,
        a.responsibility.status,
        a.lastVerified,
        a.sources.length,
      ]
        .map(escape)
        .join(",")
    );

    downloadFile(
      [headers.join(","), ...rows].join("\n"),
      "smriti-india-remembers-archive.csv",
      "text/csv;charset=utf-8;"
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleCsv}
        className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--blood)] transition-colors"
      >
        <Download className="h-3.5 w-3.5 text-[var(--muted)]" />
        {lang === "hi" ? "CSV डाउनलोड करें" : "Export CSV"}
      </button>
      <button
        type="button"
        onClick={handleJson}
        className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--blood)] transition-colors"
      >
        <Download className="h-3.5 w-3.5 text-[var(--muted)]" />
        {lang === "hi" ? "JSON डाउनलोड करें" : "Export JSON"}
      </button>
    </div>
  );
}
