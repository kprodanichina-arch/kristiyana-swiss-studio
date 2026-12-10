import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { useLang } from "@/lib/i18n";
import { getPost } from "@/lib/blog";

/** Ausgewählte Beiträge auf der Startseite – stärkt die interne Verlinkung der wichtigsten Artikel. */
const FEATURED_DE = [
  "2026-11-19-sia-phasen-hoai",
  "2026-11-12-ausfuehrungsplanung-auslagern",
  "2026-10-14-archicad-30-neuerungen-fuer-planungsbueros",
];

const FEATURED_EN = ["2026-11-19-sia-phases-explained", "2026-12-03-ifc-export-archicad"];

export function HomeBlogTeaser() {
  const lang = useLang();
  const en = lang === "en";
  const posts = (en ? FEATURED_EN : FEATURED_DE)
    .map((slug) => getPost(slug, lang))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  if (posts.length === 0) return null;
  const base = en ? "/en/blog" : "/blog";

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-[1800px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14 xl:px-16">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className="text-xs uppercase tracking-[0.16em]"
              style={{
                color: "rgba(65, 65, 62, 0.56)",
                fontFamily: "'Barlow Semi Condensed Local', Arial, sans-serif",
                fontWeight: 700,
              }}
            >
              Blog
            </p>
            <h2
              className="mt-4"
              style={{
                fontFamily: "'Instrument Serif Local', Georgia, serif",
                fontWeight: 400,
                fontSize: "clamp(32px, 3vw, 46px)",
                lineHeight: "1",
                letterSpacing: "-0.03em",
                color: "rgba(58, 58, 55, 0.9)",
              }}
            >
              {en ? "From the blog" : "Aus dem Blog"}
            </h2>
          </div>
          <Link
            to={base}
            className="text-[15px] underline underline-offset-4 transition-opacity hover:opacity-60"
            style={{ fontFamily: "'Barlow Local', Arial, sans-serif" }}
          >
            {en ? "All articles" : "Alle Beiträge"}
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p.slug}
              to={`${base}/${p.slug}` as string}
              className="group flex flex-col justify-between gap-8 border border-[rgba(32,32,29,0.14)] p-7 transition-colors hover:bg-black/[0.02]"
            >
              <div>
                <h3
                  className="text-2xl leading-tight"
                  style={{
                    fontFamily: "'Instrument Serif Local', Georgia, serif",
                    fontWeight: 400,
                    color: "rgba(58, 58, 55, 0.92)",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  className="mt-3 text-[15px] leading-[22px]"
                  style={{
                    fontFamily: "'Barlow Local', Arial, sans-serif",
                    color: "rgba(65, 65, 62, 0.72)",
                  }}
                >
                  {p.excerpt}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-[rgba(65,65,62,0.6)] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
