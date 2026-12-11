"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/providers/AppProviders";
import { DiyaMotif } from "@/components/ui/DiyaMotif";
import type { Dictionary, Locale } from "@/lib/i18n";

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
}

export function Header({ lang, dict }: HeaderProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const otherLang: Locale = lang === "en" ? "hi" : "en";
  const switchedPath = pathname
    ? pathname.replace(/^\/(en|hi)(?=\/|$)/, `/${otherLang}`)
    : `/${otherLang}`;

  const navLinks = [
    { href: `/${lang}/timeline`, label: dict.nav.timeline },
    { href: `/${lang}/explore`, label: dict.nav.explore },
    { href: `/${lang}/map`, label: dict.nav.map },
    { href: `/${lang}/statistics`, label: dict.nav.statistics },
    { href: `/${lang}/memorial`, label: dict.nav.memorial },
    { href: `/${lang}/about`, label: dict.nav.about },
  ];

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href={`/${lang}`}
          className="flex items-center gap-2.5 text-[var(--text)] hover:opacity-90 transition-opacity"
        >
          <DiyaMotif size={22} />
          <div className="flex flex-col leading-tight">
            <span className="font-editorial text-lg font-semibold tracking-tight">
              {dict.site.title}
            </span>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
              {dict.site.subtitle}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm"
        >
          {navLinks.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors py-1 border-b ${
                  isActive
                    ? "border-[var(--accent)] text-[var(--text)] font-medium"
                    : "border-transparent text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <Link
            href={switchedPath}
            hrefLang={otherLang}
            className="rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--accent)] transition-colors"
            aria-label={`${dict.controls.language}: ${
              lang === "en" ? dict.controls.switchToHindi : dict.controls.switchToEnglish
            }`}
          >
            {lang === "en" ? "हिन्दी" : "English"}
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition-colors"
            aria-label={dict.controls.toggleTheme}
            title={theme === "dark" ? dict.controls.lightMode : dict.controls.darkMode}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden rounded-sm border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text)]"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? dict.controls.closeMenu : dict.controls.openMenu}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block py-1.5 text-sm ${
                      isActive
                        ? "text-[var(--accent)] font-medium"
                        : "text-[var(--text)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2 border-t border-[var(--border)]">
              <Link
                href={`/${lang}/report`}
                className="block py-1.5 text-sm text-[var(--muted)] hover:text-[var(--text)]"
              >
                {dict.nav.report}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
