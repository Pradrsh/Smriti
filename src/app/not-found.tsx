import Link from "next/link";
import { DiyaMotif } from "@/components/ui/DiyaMotif";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 text-center bg-[var(--bg)] text-[var(--text)]">
      <DiyaMotif size={36} className="mb-6" />
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)] font-semibold mb-2">
        404
      </p>
      <h1 className="font-editorial text-3xl sm:text-4xl font-semibold mb-4">
        Page Not Found / पृष्ठ नहीं मिला
      </h1>
      <p className="text-sm text-[var(--muted)] max-w-md mb-8">
        The requested archive record or page could not be found.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/en"
          className="rounded-sm bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
        >
          Return Home (EN)
        </Link>
        <Link
          href="/en/explore"
          className="rounded-sm border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)] transition-colors"
        >
          Explore Archive
        </Link>
        <Link
          href="/hi"
          className="rounded-sm border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)] transition-colors"
        >
          मुखपृष्ठ (हिन्दी)
        </Link>
      </div>
    </div>
  );
}
