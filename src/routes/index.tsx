import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/site/PageShell";
import { HeroSection } from "@/components/site/HeroSection";
import { PageTeasers } from "@/components/site/PageTeasers";
import { LeistungenStrip } from "@/components/site/LeistungenStrip";
import { HomeBlogTeaser } from "@/components/site/HomeBlogTeaser";
import { alternateLinks } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      {
        rel: "canonical",
        href: "https://archikprojekt.com/",
      },
      ...alternateLinks("/"),
    ],
    meta: [
      { property: "og:locale", content: "de_CH" },
      {
        property: "og:url",
        content: "https://archikprojekt.com/",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": "https://archikprojekt.com/#organization",
          name: "ArchiKa",
          legalName: "AY END VI BILD EOOD",
          url: "https://archikprojekt.com/",
          email: "k.prodanichina@gmail.com",
          description:
            "B2B Architektur-, BIM- und Visualisierungsleistungen für Architekturbüros – remote und projektbezogen.",
          founder: {
            "@type": "Person",
            name: "Kristiyana Prodanichina",
            jobTitle: "Architektin",
          },
          sameAs: [
            "https://www.linkedin.com/in/kristiyana-prodanichina",
          ],
          knowsAbout: [
            "Architektur",
            "Ausführungsplanung",
            "Detailplanung",
            "Fassadenplanung",
            "BIM",
            "Archicad",
            "Revit",
            "Rhino",
            "Grasshopper",
            "IFC",
            "Architekturvisualisierung",
          ],
        }),
      },
    ],
  }),

  component: Index,
});

function Index() {
  return (
    <PageShell>
      <HeroSection />
      <LeistungenStrip />
      <HomeBlogTeaser />
      <PageTeasers />
    </PageShell>
  );
}
