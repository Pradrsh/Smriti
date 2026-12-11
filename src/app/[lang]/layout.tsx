import React from "react";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { getDictionary, isValidLocale, locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  return (
    <div lang={lang} className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        {dict.site.skipToContent}
      </a>
      <Header lang={lang} dict={dict} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer lang={lang} dict={dict} />
      <ScrollToTop label={lang === "hi" ? "शीर्ष पर जाएँ" : "Back to top"} />
    </div>
  );
}
