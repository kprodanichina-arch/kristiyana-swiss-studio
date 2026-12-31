/**
 * Inhalte der Leistungs-Landingpages (DE unter /leistungen/*, EN unter /en/services/*).
 * Bewusst ohne Preisangaben – das Angebot folgt nach Sichtung der Unterlagen.
 */
export type ServiceFaq = { question: string; answer: string };

export type ServicePageContent = {
  path: string;
  counterpart: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  scopeTitle: string;
  scope: string[];
  sections: { title: string; text: string; bullets?: string[] }[];
  processTitle: string;
  process: { title: string; text: string }[];
  faqTitle: string;
  faq: ServiceFaq[];
  relatedTitle: string;
  related: { href: string; title: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  ctaHref: string;
  packagesLabel: string;
  packagesHref: string;
};

const processDe = [
  {
    title: "Anfrage & Unterlagen",
    text: "Sie schildern Aufgabe, Termin und Planstand und senden die vorhandenen Unterlagen (z. B. PLN, IFC, PDF).",
  },
  {
    title: "Sichtung & verbindliches Angebot",
    text: "Wir prüfen Umfang und Grundlagen und melden uns in 1–2 Werktagen mit Rückfragen und einem verbindlichen Angebot.",
  },
  {
    title: "Bearbeitung in Ihrem Standard",
    text: "Wir arbeiten mit Ihrer Vorlage, Ihren Planköpfen und Ihrer Projektstruktur – auf Wunsch direkt im Teamwork über BIMcloud.",
  },
  {
    title: "Lieferung & Freigabe",
    text: "Jede Lieferung wird intern geprüft und geht als Entwurf zur Freigabe an Sie. Korrekturen arbeiten wir ein.",
  },
];

const processEn = [
  {
    title: "Enquiry & documents",
    text: "You describe the task, deadline and current drawing status and send the existing documents (e.g. PLN, IFC, PDF).",
  },
  {
    title: "Review & binding quote",
    text: "We review scope and inputs and get back to you within 1–2 working days with questions and a binding quote.",
  },
  {
    title: "Work to your standards",
    text: "We work with your template, title blocks and project structure – directly in Teamwork via BIMcloud if you prefer.",
  },
  {
    title: "Delivery & approval",
    text: "Every delivery is checked internally and sent to you as a draft for approval. We incorporate your comments.",
  },
];

export const SERVICE_PAGES: Record<string, ServicePageContent> = {
  "/leistungen/ausfuehrungsplanung": {
    path: "/leistungen/ausfuehrungsplanung",
    counterpart: "/en/services/construction-documentation",
    metaTitle: "Ausführungsplanung extern vergeben | ArchiKa",
    metaDescription:
      "Externe Ausführungs- und Detailplanung für Architekturbüros: Werkpläne, Details und Fassaden in Archicad – nach SIA 51/52 bzw. HOAI LPH 5, in Ihrem Bürostandard.",
    eyebrow: "Leistung · Ausführungsplanung",
    h1: "Ausführungsplanung extern vergeben – für Architekturbüros",
    intro:
      "Wenn im Ausführungsprojekt die Kapazität knapp wird, übernehmen wir Werk- und Detailpläne für Ihr Büro: remote, projektbezogen und in Ihrem Archicad-Standard. Sie behalten die Projektleitung, wir liefern geprüfte Pläne zur Freigabe.",
    image: "/images/leistungen/ausfuehrungsplanung-detail.webp",
    imageAlt: "Symbolbild: Balkondetail mit Axonometrie und Schnitt",
    scopeTitle: "Was wir übernehmen",
    scope: [
      "Werkpläne: Grundrisse, Schnitte und Ansichten je Geschoss oder Bauabschnitt",
      "Detailplanung, z. B. Fassaden-, Anschluss- und Balkondetails",
      "Fassadenpläne und Planaufbereitung",
      "Bemassung und Beschriftung nach Ihrem Bürostandard",
      "Planbearbeitung nach SIA 400 oder Ihrem eigenen Standard",
      "Nachführen von Plänen nach Unternehmerangaben und Änderungen",
      "Bauteillisten, Auswertungen und Planlayout",
    ],
    sections: [
      {
        title: "SIA-Phase 51/52 und HOAI LPH 5",
        text: "In der Schweiz entsteht das Ausführungsprojekt (SIA-Teilphase 51) meist nach der Vergabe – mit Unternehmerangaben und unter Termindruck. In Deutschland entspricht dem sinngemäss die Ausführungsplanung nach HOAI LPH 5. Wir halten im Auftrag fest, welche Phase, welche Planliste und welcher Massstab gemeint sind, damit beide Seiten dasselbe verstehen.",
      },
      {
        title: "Datenaustausch und Übergabe",
        text: "Wir übernehmen Ihre Grundlagen so, wie sie vorliegen, und liefern im vereinbarten Format.",
        bullets: [
          "Archicad-Projektdatei (PLN) oder Teamwork über BIMcloud",
          "IFC für Fachplaner, geprüft vor der Übergabe",
          "PDF- und DWG-Pläne als Freigabestand",
        ],
      },
      {
        title: "Gut geeignet als Einstieg",
        text: "Eine klar abgegrenzte erste Aufgabe – etwa ein Fassadendetail oder die Werkpläne eines Geschosses – ist ein risikoarmer Weg, die Zusammenarbeit zu testen.",
      },
    ],
    processTitle: "So läuft die Zusammenarbeit",
    process: processDe,
    faqTitle: "Häufige Fragen zur externen Ausführungsplanung",
    faq: [
      {
        question: "Wer bleibt verantwortlich für die Pläne?",
        answer:
          "Gegenüber der Bauherrschaft bleibt in der Regel Ihr Büro verantwortlich. Wir liefern geprüfte Pläne zur Freigabe. Wie die Verantwortung zwischen Ihrem Büro und uns geregelt ist, halten wir vor Beginn im Vertrag fest.",
      },
      {
        question: "Können Sie nur einen Teil der Ausführungsplanung übernehmen?",
        answer:
          "Ja. Häufig sind es einzelne Geschosse, Fassadendetails oder das Nachführen der Pläne während der Ausführung. Wichtig sind klare Grenzen und ein definierter Datenaustausch.",
      },
      {
        question: "Was kostet externe Ausführungsplanung?",
        answer:
          "Das hängt von Umfang, Detaillierungsgrad und Planstand ab. Nach Sichtung Ihrer Unterlagen erhalten Sie ein verbindliches Angebot.",
      },
    ],
    relatedTitle: "Weiterlesen im Blog",
    related: [
      {
        href: "/blog/2026-11-12-ausfuehrungsplanung-auslagern",
        title: "Ausführungsplanung auslagern: So gelingt es im Büro",
      },
      {
        href: "/blog/2026-11-19-sia-phasen-hoai",
        title: "SIA-Phasen und HOAI-Leistungsphasen im Vergleich",
      },
      {
        href: "/blog/2026-12-03-sia-400-planbearbeitung",
        title: "SIA 400 Planbearbeitung: Pläne richtig darstellen",
      },
    ],
    ctaTitle: "Steht bei Ihnen das Ausführungsprojekt an?",
    ctaText:
      "Senden Sie uns eine kurze Projektanfrage mit Umfang und Termin. Nach Durchsicht Ihrer Unterlagen erhalten Sie ein verbindliches Angebot.",
    ctaButton: "Projekt anfragen",
    ctaHref: "/kontakt",
    packagesLabel: "Leistungspakete ansehen",
    packagesHref: "/ueber-uns#pakete",
  },

  "/leistungen/bim-ifc-koordination": {
    path: "/leistungen/bim-ifc-koordination",
    counterpart: "/en/services/bim-ifc-coordination",
    metaTitle: "BIM- und IFC-Koordination in Archicad | ArchiKa",
    metaDescription:
      "Modellprüfung, IFC-Export für Fachplaner, BIMcloud und Archicad-Vorlagen: BIM-Unterstützung für Architekturbüros – inklusive Umstieg auf Archicad 30.",
    eyebrow: "Leistung · BIM & IFC",
    h1: "BIM- und IFC-Koordination in Archicad",
    intro:
      "Wir sorgen dafür, dass Ihr Archicad-Modell sauber strukturiert ist und beim Fachplaner so ankommt, wie es gemeint ist: Modellprüfung, Klassifizierung, IFC-Export mit Prüfung, BIMcloud-Teamwork und die Pflege Ihrer Bürovorlage.",
    image: "/images/leistungen/bim-ifc-modell.webp",
    imageAlt: "Symbolbild: Explosionsdarstellung eines BIM-Modells mit Bauteilen und Haustechnik",
    scopeTitle: "Was wir übernehmen",
    scope: [
      "Modellprüfung und Bereinigung bestehender Archicad-Modelle",
      "Klassifizierung, Eigenschaften und Attribute",
      "IFC-Export für Fachplaner mit Prüfprotokoll",
      "IFC-Import und Abgleich von Fachmodellen",
      "Teamwork und Projektorganisation in BIMcloud",
      "Bürovorlage, Bauteil- und Elementnummerierung, Listen",
    ],
    sections: [
      {
        title: "Umstieg auf Archicad 30",
        text: "Beim Versionswechsel müssen Bürovorlage, Bibliotheken, IFC-Übersetzer und Teamwork-Projekte mitziehen. Wir übernehmen das als klar abgegrenzte Aufgabe:",
        bullets: [
          "Prüfung Ihrer Bürovorlage in Archicad 30",
          "Testmigration eines Projekts inklusive Bibliotheken",
          "IFC-Testexport und Abstimmung mit Ihren Fachplanern",
        ],
      },
      {
        title: "OpenBIM statt Dateichaos",
        text: "Ein IFC-Export ist nur so gut wie das Modell dahinter. Saubere Klassifizierung und ein getesteter Übersetzer sparen in der Koordination mit Tragwerk, HLKS und Brandschutz viele Rückfragen.",
      },
    ],
    processTitle: "So läuft die Zusammenarbeit",
    process: processDe,
    faqTitle: "Häufige Fragen zu BIM und IFC",
    faq: [
      {
        question: "Arbeiten Sie direkt in unserem Teamwork-Projekt?",
        answer:
          "Ja, wenn Sie das möchten. Alternativ arbeiten wir mit einer übergebenen PLN-Datei und liefern das bearbeitete Modell zurück.",
      },
      {
        question: "Mit welcher Software arbeiten Sie?",
        answer:
          "Hauptsächlich mit Archicad und BIMcloud. Für den Datenaustausch mit Fachplanern nutzen wir IFC; auf Wunsch unterstützen wir auch in Revit.",
      },
      {
        question: "Können Sie unsere Vorlage für Archicad 30 vorbereiten?",
        answer:
          "Ja. Ein guter Einstieg ist die Prüfung Ihrer Bürovorlage mit Testmigration eines Projekts und IFC-Testexport. Den Umfang klären wir nach Sichtung Ihrer Vorlage.",
      },
    ],
    relatedTitle: "Weiterlesen im Blog",
    related: [
      {
        href: "/blog/2026-10-29-umstieg-auf-archicad-30",
        title: "Umstieg auf Archicad 30: Projekte und Vorlage migrieren",
      },
      {
        href: "/blog/2026-10-14-archicad-30-neuerungen-fuer-planungsbueros",
        title: "Archicad 30 Neuerungen: Was die neue Version für Planungsbüros bringt",
      },
      {
        href: "/blog/2026-10-27-archicad-30-ifc-export-fachplaner",
        title: "Archicad 30 IFC-Export: Zonen als IfcSpatialZone übergeben",
      },
    ],
    ctaTitle: "Modell, Vorlage oder IFC-Übergabe prüfen lassen?",
    ctaText:
      "Beschreiben Sie kurz Ihr Projekt oder Ihre Vorlage. Nach Durchsicht erhalten Sie ein verbindliches Angebot.",
    ctaButton: "Anfrage senden",
    ctaHref: "/kontakt",
    packagesLabel: "Leistungspakete ansehen",
    packagesHref: "/ueber-uns#pakete",
  },

  "/leistungen/scan-to-bim": {
    path: "/leistungen/scan-to-bim",
    counterpart: "/en/services/scan-to-bim",
    metaTitle: "Scan-to-BIM: Bestandsmodell aus der Punktwolke | ArchiKa",
    metaDescription:
      "Aus vorhandenen Punktwolken entsteht ein Bestandsmodell in Archicad: Aufbereitung, Modellierung, Bestandspläne und IFC-Übergabe – für Umbau, Sanierung und Aufstockung.",
    eyebrow: "Leistung · Scan-to-BIM",
    h1: "Scan-to-BIM: Bestandsmodell aus der Punktwolke",
    intro:
      "Für Umbau, Sanierung oder Aufstockung braucht es ein verlässliches Bestandsmodell. Aus Ihrer vorhandenen Punktwolke modellieren wir das Gebäude in Archicad und übergeben Bestandspläne und ein IFC-fähiges Modell.",
    image: "/images/leistungen/scan-to-bim-symbolbild.webp",
    imageAlt: "Symbolbild: Punktwolke und BIM-Modell eines Mehrfamilienhauses",
    scopeTitle: "Was wir übernehmen",
    scope: [
      "Import und Bereinigung der Punktwolke (z. B. E57)",
      "Bestandsmodell in Archicad, Detaillierungsgrad nach Absprache",
      "Klassifizierung der Bauteile für den IFC-Export",
      "Bestandspläne: Grundrisse, Schnitte, Ansichten",
      "IFC-Übergabe an Fachplaner",
    ],
    sections: [
      {
        title: "Was Sie vorab festlegen sollten",
        text: "Damit das Modell zum Zweck passt, klären wir vor Beginn:",
        bullets: [
          "Wofür wird das Modell gebraucht (Umbau, Sanierung, Aufstockung)?",
          "Welcher Detaillierungsgrad reicht für diesen Zweck?",
          "Welche Bauteile, Geschosse und Bereiche gehören dazu?",
          "In welchem Format soll übergeben werden?",
        ],
      },
      {
        title: "Wichtig: Wir arbeiten mit vorhandenen Punktwolken",
        text: "Die Vermessung bzw. der Laserscan vor Ort ist nicht Teil unserer Leistung. Wir übernehmen die Punktwolke, die Sie oder Ihr Vermesser bereitstellen.",
      },
    ],
    processTitle: "So läuft die Zusammenarbeit",
    process: processDe,
    faqTitle: "Häufige Fragen zu Scan-to-BIM",
    faq: [
      {
        question: "Welche Punktwolken-Formate können Sie verarbeiten?",
        answer:
          "Üblich ist E57. Andere Formate klären wir vorab anhand einer Beispieldatei.",
      },
      {
        question: "Wie genau wird das Bestandsmodell?",
        answer:
          "Das hängt von der Qualität der Punktwolke und vom vereinbarten Detaillierungsgrad ab. Beides legen wir vor Beginn gemeinsam fest.",
      },
      {
        question: "Was kostet ein Bestandsmodell?",
        answer:
          "Das hängt von Gebäudegrösse, Detaillierungsgrad und Qualität der Punktwolke ab. Nach Sichtung erhalten Sie ein verbindliches Angebot.",
      },
    ],
    relatedTitle: "Weiterlesen im Blog",
    related: [
      {
        href: "/blog/2026-11-26-scan-to-bim-bestandsmodell",
        title: "Punktwolke in BIM-Modell umwandeln: Ablauf und Detailgrad",
      },
      {
        href: "/blog/2026-10-21-umbau-im-bestand-genehmigungen-steigen",
        title: "Umbau im Bestand legt zu – was das für Planungsbüros bedeutet",
      },
    ],
    ctaTitle: "Sie haben eine Punktwolke und brauchen ein Bestandsmodell?",
    ctaText:
      "Senden Sie uns eine kurze Beschreibung und, wenn möglich, einen Ausschnitt der Punktwolke. Nach Sichtung erhalten Sie ein verbindliches Angebot.",
    ctaButton: "Projekt anfragen",
    ctaHref: "/kontakt",
    packagesLabel: "Leistungspakete ansehen",
    packagesHref: "/ueber-uns#pakete",
  },

  "/en/services/construction-documentation": {
    path: "/en/services/construction-documentation",
    counterpart: "/leistungen/ausfuehrungsplanung",
    metaTitle: "Outsourced Construction Documentation for Architects | ArchiKa",
    metaDescription:
      "Outsourced construction documentation and detailing in Archicad for architecture practices – working drawings, details and facades to your office standards.",
    eyebrow: "Service · Construction documentation",
    h1: "Outsourced construction documentation for architects",
    intro:
      "When capacity runs short in the technical design stage, we take on working drawings and details for your practice: remote, project-based and in your Archicad standard. You keep project lead; we deliver checked drawings for your approval.",
    image: "/images/leistungen/ausfuehrungsplanung-detail.webp",
    imageAlt: "Illustration: balcony detail with axonometric view and section",
    scopeTitle: "What we take on",
    scope: [
      "Working drawings: plans, sections and elevations per floor or phase",
      "Detailing, e.g. facade, junction and balcony details",
      "Facade drawings and drawing preparation",
      "Dimensioning and annotation to your office standard",
      "Updating drawings to contractor input and changes",
      "Schedules, reports and sheet layout",
    ],
    sections: [
      {
        title: "Which stage this covers",
        text: "Broadly SIA phase 51/52 in Switzerland, HOAI LPH 5 in Germany and RIBA Stage 4 in the UK. Because these stages are not identical, we agree the drawing list, scales and stage reference in writing before we start.",
      },
      {
        title: "Data exchange and handover",
        text: "We work from your inputs as they are and deliver in the agreed format.",
        bullets: [
          "Archicad project file (PLN) or Teamwork via BIMcloud",
          "IFC for consultants, checked before handover",
          "PDF and DWG drawings for approval",
        ],
      },
    ],
    processTitle: "How we work together",
    process: processEn,
    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "Who remains responsible for the drawings?",
        answer:
          "Towards the client, your practice usually remains responsible. We deliver checked drawings for your approval, and how responsibility is split between your practice and us is set out in the contract before we start.",
      },
      {
        question: "Can you take on just part of the documentation?",
        answer:
          "Yes. Typical packages are individual floors, facade details or keeping drawings up to date during construction.",
      },
      {
        question: "How much does it cost?",
        answer:
          "It depends on scope, level of detail and drawing status. Once we have reviewed your documents, you receive a binding quote.",
      },
    ],
    relatedTitle: "Further reading",
    related: [
      {
        href: "/en/blog/2026-11-19-sia-phases-explained",
        title: "SIA Phases Explained: How They Map to RIBA and HOAI",
      },
      {
        href: "/en/blog/2026-12-03-ifc-export-archicad",
        title: "IFC Export Archicad: Settings, Checks and Common Errors",
      },
    ],
    ctaTitle: "Technical design coming up?",
    ctaText:
      "Send us a short enquiry with scope and deadline. Once we have reviewed your documents, you receive a binding quote.",
    ctaButton: "Send an enquiry",
    ctaHref: "/en/contact",
    packagesLabel: "See service packages",
    packagesHref: "/en/about#pakete",
  },

  "/en/services/bim-ifc-coordination": {
    path: "/en/services/bim-ifc-coordination",
    counterpart: "/leistungen/bim-ifc-koordination",
    metaTitle: "BIM and IFC Coordination in Archicad | ArchiKa",
    metaDescription:
      "Model checking, IFC export for consultants, BIMcloud and Archicad templates: BIM support for architecture practices – including the move to Archicad 30.",
    eyebrow: "Service · BIM & IFC",
    h1: "BIM and IFC coordination in Archicad",
    intro:
      "We make sure your Archicad model is well structured and reaches your consultants as intended: model checking, classification, checked IFC export, BIMcloud Teamwork and maintaining your office template.",
    image: "/images/leistungen/bim-ifc-modell.webp",
    imageAlt: "Illustration: exploded view of a BIM model with building elements and MEP services",
    scopeTitle: "What we take on",
    scope: [
      "Model checking and clean-up of existing Archicad models",
      "Classifications, properties and attributes",
      "IFC export for consultants with a check report",
      "IFC import and comparison of discipline models",
      "Teamwork and project organisation in BIMcloud",
      "Office template, element numbering and schedules",
    ],
    sections: [
      {
        title: "Moving to Archicad 30",
        text: "A version change means your office template, libraries, IFC translators and Teamwork projects have to move too. We handle this as a clearly defined task:",
        bullets: [
          "Review of your office template in Archicad 30",
          "Test migration of one project including libraries",
          "Test IFC export, agreed with your consultants",
        ],
      },
    ],
    processTitle: "How we work together",
    process: processEn,
    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "Can you work directly in our Teamwork project?",
        answer:
          "Yes, if you prefer. Alternatively we work on a PLN file you send us and return the edited model.",
      },
      {
        question: "Which software do you use?",
        answer:
          "Mainly Archicad and BIMcloud, with IFC for exchange with consultants. We can also support in Revit.",
      },
    ],
    relatedTitle: "Further reading",
    related: [
      {
        href: "/en/blog/2026-12-03-ifc-export-archicad",
        title: "IFC Export Archicad: Settings, Checks and Common Errors",
      },
    ],
    ctaTitle: "Need a model, template or IFC handover checked?",
    ctaText:
      "Briefly describe your project or template. Once we have reviewed it, you receive a binding quote.",
    ctaButton: "Send an enquiry",
    ctaHref: "/en/contact",
    packagesLabel: "See service packages",
    packagesHref: "/en/about#pakete",
  },

  "/en/services/scan-to-bim": {
    path: "/en/services/scan-to-bim",
    counterpart: "/leistungen/scan-to-bim",
    metaTitle: "Scan-to-BIM: As-built Models from Point Clouds | ArchiKa",
    metaDescription:
      "From an existing point cloud to an as-built model in Archicad: preparation, modelling, as-built drawings and IFC handover – for refurbishment and extensions.",
    eyebrow: "Service · Scan-to-BIM",
    h1: "Scan-to-BIM: as-built models from point clouds",
    intro:
      "Refurbishments and extensions need a reliable as-built model. From your existing point cloud we model the building in Archicad and hand over as-built drawings and an IFC-ready model.",
    image: "/images/leistungen/scan-to-bim-symbolbild.webp",
    imageAlt: "Illustration: point cloud and BIM model of an apartment building",
    scopeTitle: "What we take on",
    scope: [
      "Import and clean-up of the point cloud (e.g. E57)",
      "As-built model in Archicad, level of detail as agreed",
      "Element classification for IFC export",
      "As-built drawings: plans, sections, elevations",
      "IFC handover to consultants",
    ],
    sections: [
      {
        title: "Please note: we work from existing point clouds",
        text: "On-site surveying or laser scanning is not part of our service. We work from the point cloud provided by you or your surveyor.",
      },
    ],
    processTitle: "How we work together",
    process: processEn,
    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "Which point cloud formats can you process?",
        answer: "E57 is typical. Other formats we check in advance using a sample file.",
      },
      {
        question: "How accurate will the model be?",
        answer:
          "That depends on the quality of the point cloud and the agreed level of detail. We define both together before starting.",
      },
    ],
    relatedTitle: "Further reading",
    related: [
      {
        href: "/en/blog/2026-12-03-ifc-export-archicad",
        title: "IFC Export Archicad: Settings, Checks and Common Errors",
      },
    ],
    ctaTitle: "Have a point cloud and need an as-built model?",
    ctaText:
      "Send us a short description and, if possible, an extract of the point cloud. Once we have reviewed it, you receive a binding quote.",
    ctaButton: "Send an enquiry",
    ctaHref: "/en/contact",
    packagesLabel: "See service packages",
    packagesHref: "/en/about#pakete",
  },
};
