---
title: Swiss Building Permit Drawings: Scales, Colours, Checklist
date: 2026-12-10
excerpt: Swiss building permit drawings explained for foreign practices: which scales, red-yellow-black colours and title block details authorities expect – with a checklist.
tags: SIA, Switzerland, Building Permit, SIA 400, Archicad
---
**Swiss building permit drawings** follow rules that surprise many practices coming from the UK, Germany or elsewhere: colour-coded alterations, signed title blocks and local checklists that differ from one canton – sometimes one document – to the next. This article explains what Swiss authorities typically expect in a building application (*Baugesuch*), where the SIA 400 standard fits in, and how to set up your drawing set in Archicad so it goes through without queries.

We are a small architecture and BIM practice producing drawings for offices in Switzerland, Germany and Austria. The examples below come from published official documents; we name each source, because in Switzerland the local rules always take precedence.

## Who sets the rules for Swiss building permit drawings?

There is no single national drawing standard for permit applications. According to the Swiss federal portal ch.ch, a permit is generally required whenever a building activity – even a temporary one – alters a place, and cantonal building legislation determines which works are exempt. The communal building office is the first point of contact for the applicable regulations.

In practice this means three layers:

- **Cantonal planning and building law** – defines what needs a permit and which documents are required.
- **The commune's or canton's checklist** – scales, colours, number of copies, title block, digital or paper submission.
- **SIA 400:2000 "Planbearbeitung im Hochbau"** – the Swiss standard for drawing conventions, which many authorities reference as the default.

In the SIA phase model, the permit application is part of phase 33 *Bewilligungsverfahren* – roughly HOAI work stage 4 in Germany. In the RIBA Plan of Work 2020, a planning application is usually made on the basis of the Stage 3 information. How the SIA phases compare overall is covered in our article [SIA Phases Explained: How They Map to RIBA and HOAI](/en/blog/2026-11-19-sia-phases-explained).

## What scale and format do Swiss permit drawings need?

The Canton of Zug is a good example, because it publishes both a checklist and a commentary on its building law. Its current checklist (version 26.08) asks for:

- a site plan (*Situation*) at **1:500**
- floor plans, sections, elevations and surroundings at **1:100**, "with an appropriate level of detail"
- uploading every document individually to the e-permit platform *cymo ebau* **and** submitting **three paper copies**, folded to A4
- plans drawn "in principle" according to **SIA 400:2000** – deviations must be agreed in advance

The official commentary on § 47 of Zug's planning and building law states the legal minimum more generally: plans at a scale of at least 1:100, submitted either electronically or in at least two paper copies. The checklist of the individual building office can therefore be stricter than the law – always work from the checklist of the authority that receives your application.

## Which colours do Swiss authorities expect for alterations?

This is where foreign practices most often go wrong. For alterations, Zug's checklist requires **red** for new building parts or uses, **yellow** for parts to be demolished or previous uses, and **black** for unchanged parts. New-build projects are to be shown in black and white only.

Two details show why you should never rely on a generic rule:

- **Amended plans** follow a different logic in Zug: parts already approved in black, newly planned parts in red and amended parts in yellow – plus the original application number in the title block.
- **Existing fabric is not always black.** The official commentary on Zug's § 47 describes existing parts as **grey**, demolition yellow and new parts red. Two official documents from the same canton, two answers – we ask the authority before the first submission.

The title block matters too. Zug requires the project address, drawing number, date and the **signatures of all parties** – and the checklist states that copied or scanned signatures are not legally valid on the paper set. Build enough time for original signatures into your programme, especially when the client or landowner is abroad.

## How to set up permit drawings in Archicad

Archicad handles the colour logic well, provided it is set up once in the office template rather than in every project:

1. **Renovation status:** assign every element *Existing*, *To Be Demolished* or *New*. Check the default status for new elements – if it is left on *Existing*, new walls end up black.
2. **Renovation filters and graphic overrides:** create one filter per drawing type (existing, demolition, new, permit) and map the overrides to red, yellow and black or grey.
3. **Pen sets per scale:** separate pen sets for 1:500, 1:100 and, later, 1:50 and details – so the permit set and the working drawings use the same model.
4. **Title block with autotexts:** address, drawing number, scale, date, revision index and signature fields, filled automatically from project info.
5. **Drawing register from the layout book:** numbers and revisions in one place.

Because the permit drawings come straight from the model, the same model carries on into tender and construction documentation (SIA 41 and 51, RIBA Stage 4, HOAI LPH 5). If your team does not have the capacity for that step, our [construction documentation for Swiss projects](/en/services/construction-documentation) picks up exactly there, in your own Archicad standard.

### Checklist before you submit

- Obtain the checklist of the receiving commune or canton – do not reuse one from another canton.
- Confirm the colour code for existing parts (black or grey) and for amendments.
- Check scales: site plan, plans, sections, elevations.
- Confirm digital, paper or both, number of copies and folding format.
- Complete the title block and collect original signatures in time.
- Print one plan, one section and one elevation and check them against the checklist.

### Common mistakes

- Using a UK or German template unchanged – title block, dimensioning and labels do not match Swiss expectations.
- Showing demolition as dashed lines instead of yellow.
- Mixing pen sets or scales within one drawing set.
- Amended plans without a clear distinction between approved and new parts.

## Frequently asked questions

### Is SIA 400 mandatory for permit drawings?

As a standard it is not automatically binding. It becomes binding when an authority or a contract refers to it – Zug's checklist, for example, requires drawings "in principle" according to SIA 400:2000.

### Can a practice outside Switzerland prepare Swiss permit drawings?

Yes, the drawings themselves can be produced anywhere. Who may sign and submit the application, and in what capacity, depends on cantonal rules – check this with the authority or a local partner before you start.

### Do all cantons use red, yellow and black?

Red for new and yellow for demolition are widely used for alterations. Whether existing parts are black or grey, and how amendments are shown, differs – even between documents of the same canton.

## Our conclusion

Swiss building permit drawings are less about drawing skill than about following the local checklist precisely: scales, colour code, title block, signatures and submission format. Set up renovation filters, pen sets and the title block once in your Archicad template, and confirm the details with the receiving authority before the first submission.

If your practice is preparing a Swiss project and needs support with permit drawings or the construction documentation that follows, send us a short project enquiry. A clearly defined first task from a live project – for example the alteration drawings for one floor in red-yellow-black, or adapting your Archicad template to SIA 400 – is a low-risk way to test the collaboration. See our [construction documentation service](/en/services/construction-documentation) and our [service packages](/en/about#pakete), and use our [contact form](/en/contact); once we have reviewed your documents, you receive a binding quote.

*This article is for general information only and does not constitute legal advice.*

### Sources

- [ch.ch: Building permit (Swiss federal portal)](https://www.ch.ch/en/building-permit)
- [Canton of Zug: Checkliste zur Eingabe von Baugesuchen (PDF, German)](https://cdn.zg.ch/dam/jcr:e3ef42cb-13f0-4c4b-a8f6-57b222f04d7b/Checkliste%20zur%20Eingabe%20von%20Baugesuchen.pdf)
- [Canton of Zug: Kommentar PBG § 47 – Baugesuch, Pläne und Beilagen (German)](https://www.zg.ch/behoerden/baudirektion/direktionssekretariat/planungs-und-baugesetz-fragen-und-antworten-zur-anwendung/kommentar-v-pbg/bauanzeige-baubewilligungspflicht-und-verfahren/47-baugesuch-plaene-und-beilagen-im-besonderen/export_pdf)
- [SIA 400:2000 Planbearbeitung im Hochbau – sample pages (SIA shop, PDF, German)](https://shop.sia.ch/0ec3dab3-3459-4529-bb60-b5d146056bbf/D/DownloadAnhang)
- [RIBA Plan of Work 2020 Overview (RIBA, PDF)](https://www.architecture.com/-/media/GatherContent/Test-resources-page/Additional-Documents/2020RIBAPlanofWorkoverviewpdf)
- [Graphisoft Help (Archicad 28): Renovation status and graphic overrides (German)](https://help.graphisoft.com/AC/28/GER/_AC28_Help/050_ViewsVB/050_ViewsVB-121.htm)
