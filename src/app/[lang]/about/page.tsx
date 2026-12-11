import Link from "next/link";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "en";
  const dict = getDictionary(lang);

  const reforms = [
    {
      year: "2008",
      title: lang === "hi" ? "राष्ट्रीय अन्वेषण अभिकरण (NIA) अधिनियम, 2008" : "National Investigation Agency (NIA) Act, 2008",
      desc:
        lang === "hi"
          ? "26/11 मुंबई हमलों के बाद राष्ट्रीय स्तर पर आतंकवाद-रोधी जाँच एजेंसी (NIA) की स्थापना की गई।"
          : "Enacted after the 2008 Mumbai attacks to establish a federal counter-terrorism investigation agency with nationwide jurisdiction.",
    },
    {
      year: "2008–2009",
      title: lang === "hi" ? "यूएपीए (UAPA) संशोधन एवं क्षेत्रीय एनएसजी केंद्र" : "UAPA Amendments & Regional NSG Hubs",
      desc:
        lang === "hi"
          ? "त्वरित प्रतिक्रिया के लिए मुंबई, चेन्नई, कोलकाता और हैदराबाद में एनएसजी के क्षेत्रीय केंद्र स्थापित किए गए।"
          : "Strengthened anti-terror legal provisions and created regional National Security Guard (NSG) hubs for faster response.",
    },
    {
      year: "2009+",
      title: lang === "hi" ? "तटीय सुरक्षा एवं खुफिया समन्वय (MAC / NATGRID)" : "Coastal Security & Intelligence Coordination (MAC / NATGRID)",
      desc:
        lang === "hi"
          ? "तटीय राडार नेटवर्क, समुद्री पुलिस थानों और बहु-एजेंसी केंद्र (MAC) के माध्यम से खुफिया समन्वय को सुदृढ़ किया गया।"
          : "Expanded coastal radar chains, marine policing, and multi-agency intelligence sharing.",
    },
  ];

  const glossary = [
    {
      term: lang === "hi" ? "न्यायालय द्वारा सिद्ध (Court-proven)" : "Court-proven",
      def:
        lang === "hi"
          ? "अभियुक्त की दोषसिद्धि न्यायालय (विशेष रूप से उच्च न्यायालय या सर्वोच्च न्यायालय) के अंतिम निर्णय से सिद्ध हो चुकी है।"
          : "Responsibility established by a final judicial conviction upheld on appeal.",
    },
    {
      term: lang === "hi" ? "दोषमुक्त / बरी (Acquitted)" : "Acquitted",
      def:
        lang === "hi"
          ? "न्यायालय ने संदेह से परे अपराध सिद्ध न होने पर व्यक्ति को आरोपों से मुक्त किया। इन्हें कभी आतंकवादी नहीं लिखा जाता।"
          : "Cleared of criminal charges by a court due to insufficient or flawed prosecution evidence.",
    },
    {
      term: lang === "hi" ? "आरोपपत्र (Chargesheet)" : "Chargesheet",
      def:
        lang === "hi"
          ? "जाँच एजेंसी (जैसे NIA/CBI/पुलिस) द्वारा जाँच के बाद अदालत में प्रस्तुत औपचारिक आरोप दस्तावेज; यह दोषसिद्धि नहीं है।"
          : "Formal accusation filed by an investigating agency before a court; it initiates trial and is not a verdict of guilt.",
    },
    {
      term: lang === "hi" ? "नज़ीर पर रोक (Precedent Stay)" : "Precedent Stay",
      def:
        lang === "hi"
          ? "जब उच्चतर न्यायालय किसी फैसले को अन्य मुकदमों में उदाहरण बनने से रोकता है, भले ही बरी किए गए व्यक्तियों की रिहाई बरकरार रहे।"
          : "When a higher court stays a lower judgment from acting as legal precedent while preserving the release of acquitted individuals.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <header className="space-y-3 border-l-4 border-[var(--blood)] pl-5">
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text)]">
          {dict.nav.about}
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          {dict.site.tagline}
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="card-surface rounded-sm p-6 space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[var(--text)]">
            {lang === "hi" ? "स्रोत एवं सत्यापन मानदंड" : "Sources & Verification Criteria"}
          </h2>
          <p className="text-sm text-[var(--text)]/90 leading-relaxed">
            {lang === "hi"
              ? "प्रत्येक सत्यापित प्रविष्टि के लिए कम से कम दो विश्वसनीय स्रोत आवश्यक हैं—जैसे सर्वोच्च न्यायालय या उच्च न्यायालय के निर्णय, एनआईए आरोपपत्र, गृह मंत्रालय या पीआईबी की आधिकारिक रिपोर्ट और प्रतिष्ठित समाचार अभिलेख।"
              : "Every published, verified entry requires at least two independent, checkable sources. Primary preference is given to Supreme Court and High Court judgments, NIA chargesheets, Ministry of Home Affairs / PIB releases, and established public records."}
          </p>
        </div>

        <div className="card-surface rounded-sm p-6 space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[var(--text)]">
            {lang === "hi" ? "न्यायिक सटीकता नीति" : "Judicial Accuracy & Corrections Policy"}
          </h2>
          <p className="text-sm text-[var(--text)]/90 leading-relaxed">
            {lang === "hi"
              ? "किसी भी व्यक्ति या संगठन को न्यायालय की दोषसिद्धि के बिना 'न्यायालय द्वारा सिद्ध' नहीं लिखा जाता। अपील और रिहाई (acquittal) के निर्णयों को स्पष्ट रूप से दर्ज किया जाता है।"
              : "Responsibility is labelled strictly as Court-proven, Claimed, Alleged, or Unsolved. Acquittals and appellate stays are explicitly documented. Where sources disagree on casualty figures, ranges are shown and cited."}
          </p>
          <div className="pt-1">
            <Link
              href={`/${lang}/report`}
              className="text-sm font-medium text-[var(--blood)] hover:underline"
            >
              {dict.nav.report} →
            </Link>
          </div>
        </div>
      </section>

      {/* Legal & Institutional Reforms */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
          {lang === "hi" ? "संस्थागत एवं विधिक सुधार" : "Institutional & Legal Reforms"}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {reforms.map((r, i) => (
            <div key={i} className="card-crimson rounded-sm p-5 space-y-2">
              <span className="font-editorial text-lg font-semibold text-[var(--blood)]">
                {r.year}
              </span>
              <h3 className="font-editorial text-base font-semibold text-[var(--text)]">
                {r.title}
              </h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Plain-Language Legal Glossary */}
      <section className="card-surface rounded-sm p-6 space-y-4">
        <h2 className="font-editorial text-2xl font-semibold text-[var(--text)]">
          {lang === "hi" ? "न्यायिक शब्दावली (सरल अर्थ)" : "Plain-Language Legal Glossary"}
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {glossary.map((g, i) => (
            <div key={i} className="border-t border-[var(--border)] pt-3">
              <dt className="font-editorial text-sm font-semibold text-[var(--text)]">
                {g.term}
              </dt>
              <dd className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
                {g.def}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
