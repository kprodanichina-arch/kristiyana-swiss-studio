import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageShell } from "./PageShell";
import { PageIntro } from "./PageIntro";
import type { ServicePageContent } from "./servicePages";
import { SITE_URL } from "@/lib/seo";

const serif = "'Instrument Serif Local', Georgia, serif";
const sans = "'Barlow Local', Arial, sans-serif";
const label = "'Barlow Semi Condensed Local', Arial, sans-serif";

const h2Style = {
  fontFamily: serif,
  fontWeight: 400,
  fontSize: "clamp(32px, 3vw, 46px)",
  lineHeight: "1",
  letterSpacing: "-0.03em",
  color: "rgba(58, 58, 55, 0.9)",
} as const;

const bodyStyle = {
  fontFamily: sans,
  fontSize: "16px",
  lineHeight: "1.65",
  color: "rgba(65, 65, 62, 0.78)",
} as const;

/** Head-Daten einer Leistungsseite inkl. hreflang, Service- und FAQ-Schema. */
export function serviceHead(c: ServicePageContent) {
  const en = c.path.startsWith("/en/");
  const url = `${SITE_URL}${c.path}`;
  const de = en ? c.counterpart : c.path;
  const enPath = en ? c.path : c.counterpart;
  return {
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "de", href: `${SITE_URL}${de}` },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}${enPath}` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}${de}` },
    ],
    meta: [
      { title: c.metaTitle },
      { name: "description", content: c.metaDescription },
      { property: "og:title", content: c.metaTitle },
      { property: "og:description", content: c.metaDescription },
      { property: "og:url", content: url },
      { name: "twitter:title", content: c.metaTitle },
      { name: "twitter:description", content: c.metaDescription },
      { property: "og:locale", content: en ? "en_GB" : "de_CH" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: c.h1,
          description: c.metaDescription,
          url,
          inLanguage: en ? "en" : "de",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: ["CH", "DE", "AT"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: c.faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }),
      },
    ],
  };
}

export function ServicePage({ c }: { c: ServicePageContent }) {
  return (
    <PageShell>
      <PageIntro eyebrow={c.eyebrow} title={c.h1} text={c.intro} />

      <section className="bg-background">
        <div className="mx-auto grid max-w-[1800px] gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-14 xl:px-16">
          <div>
            <h2 style={h2Style}>{c.scopeTitle}</h2>
            <ul className="mt-8 space-y-3" style={bodyStyle}>
              {c.scope.map((s) => (
                <li key={s} className="flex gap-3">
                  <span aria-hidden="true">–</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>

            {c.sections.map((sec) => (
              <div key={sec.title} className="mt-14">
                <h2 style={h2Style}>{sec.title}</h2>
                <p className="mt-6 max-w-2xl" style={bodyStyle}>
                  {sec.text}
                </p>
                {sec.bullets && (
                  <ul className="mt-4 space-y-2" style={bodyStyle}>
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span aria-hidden="true">–</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="aspect-[3/2] w-full overflow-hidden bg-muted">
              <img
                src={c.image}
                alt={c.imageAlt}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to={c.ctaHref}
                className="inline-flex items-center justify-center bg-primary px-6 py-4 text-primary-foreground transition-opacity hover:opacity-85"
                style={{
                  fontFamily: label,
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                }}
              >
                {c.ctaButton}
              </Link>
              <a
                href={c.packagesHref}
                className="inline-flex items-center gap-2 px-2 py-4 underline underline-offset-4 transition-opacity hover:opacity-60"
                style={{ fontFamily: sans, fontSize: "15px" }}
              >
                {c.packagesLabel}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-[rgba(238,232,220,0.32)]">
        <div className="mx-auto max-w-[1800px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14 xl:px-16">
          <h2 style={h2Style}>{c.processTitle}</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {c.process.map((step, i) => (
              <li key={step.title} className="border border-[rgba(32,32,29,0.14)] bg-background p-7">
                <p
                  className="text-[11px] uppercase tracking-[0.16em]"
                  style={{ fontFamily: label, fontWeight: 700, color: "rgba(65,65,62,0.56)" }}
                >
                  0{i + 1}
                </p>
                <h3 className="mt-3 text-2xl" style={{ fontFamily: serif, fontWeight: 400 }}>
                  {step.title}
                </h3>
                <p className="mt-3" style={{ ...bodyStyle, fontSize: "15px" }}>
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border bg-background">
        <div className="mx-auto grid max-w-[1800px] gap-14 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:px-14 xl:px-16">
          <div>
            <h2 style={h2Style}>{c.faqTitle}</h2>
            <div className="mt-8 border-t border-[rgba(32,32,29,0.16)]">
              {c.faq.map((f) => (
                <div key={f.question} className="border-b border-[rgba(32,32,29,0.14)] py-6">
                  <h3 className="text-2xl" style={{ fontFamily: serif, fontWeight: 400 }}>
                    {f.question}
                  </h3>
                  <p className="mt-3" style={bodyStyle}>
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 style={h2Style}>{c.relatedTitle}</h2>
            <ul className="mt-8 border-t border-[rgba(32,32,29,0.16)]">
              {c.related.map((r) => (
                <li key={r.href} className="border-b border-[rgba(32,32,29,0.14)]">
                  <Link
                    to={r.href}
                    className="group flex items-center justify-between gap-6 py-6 transition-opacity hover:opacity-70"
                    style={{ ...bodyStyle, fontSize: "17px", color: "rgba(58,58,55,0.9)" }}
                  >
                    {r.title}
                    <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-14 border border-border bg-[rgba(238,232,220,0.4)] p-8">
              <h2 style={{ ...h2Style, fontSize: "clamp(28px, 2.4vw, 36px)" }}>{c.ctaTitle}</h2>
              <p className="mt-4" style={bodyStyle}>
                {c.ctaText}
              </p>
              <Link
                to={c.ctaHref}
                className="mt-6 inline-flex items-center justify-center bg-primary px-6 py-4 text-primary-foreground transition-opacity hover:opacity-85"
                style={{
                  fontFamily: label,
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                }}
              >
                {c.ctaButton}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
