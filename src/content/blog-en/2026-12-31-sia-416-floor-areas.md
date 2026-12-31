---
title: SIA 416 Floor Areas Explained for UK and International Teams
date: 2026-12-31
excerpt: SIA 416 floor areas for practices on Swiss projects: what GF, NGF, HNF, VF and FF mean, how they differ from RICS GIA and NIA, and how to model them.
tags: SIA, Technical Design, Switzerland, Archicad, Area Schedules
---

**SIA 416 floor areas** are the common language for area figures on Swiss building projects – in briefs, cost plans, competition entries and area schedules. This article explains the SIA 416 area types, why they do not translate one-to-one into the RICS terms GEA, GIA and NIA, and how to set up an Archicad model that produces the area schedule a Swiss client expects.

We are a small architecture and BIM practice working in Archicad for offices in Switzerland, Germany and Austria. Area definitions are one of the first places where cross-border misunderstandings appear. If you need the zone model, area schedules and drawings produced to Swiss conventions, we take this on as part of our [technical design and construction documentation support](/en/services/construction-documentation), in your own template.

For the bigger picture of how a Swiss project is organised, see our earlier article [SIA Phases Explained: How They Map to RIBA and HOAI](/en/blog/2026-11-19-sia-phases-explained). Area figures follow the project through those phases and become more precise at every step.

## What is SIA 416?

SIA 416 is the Swiss standard "Flächen und Volumen von Gebäuden" (areas and volumes of buildings), published by the Swiss Society of Engineers and Architects. As far as we can verify, the edition in use is from 2003 (listed in standards catalogues as SN 504416:2003-09). We could not confirm from public sources whether a correction or revision has appeared since, so check the SIA shop before quoting an edition in a contract.

It is a definitions standard: it does not prescribe a method, it defines which part of a building belongs to which area type.

## What do GF, NGF, HNF, VF and FF mean?

The area types build on each other. The canton of Aargau's explanatory notes on the harmonised building terms reproduce the SIA 416 definitions, and they give the following structure:

- **GF – Geschossfläche (floor area):** the enclosed and covered floor area of all accessible storeys, *including* the construction area. GF = NGF + KF.
- **KF – Konstruktionsfläche (construction area):** the floor-plan area of the enclosing and internal building elements, such as external and internal walls, columns and parapets. It is split into load-bearing (KFT) and non-load-bearing (KFN) construction. Movable partitions and built-in cupboards do not count as construction.
- **NGF – Nettogeschossfläche (net floor area):** the part of GF between the enclosing and internal building elements. NGF = NF + VF + FF.
- **NF – Nutzfläche (usable area):** split into **HNF** (Hauptnutzfläche, main usable area – in housing, for example, living rooms and bedrooms) and **NNF** (Nebennutzfläche, secondary usable area – in housing, for example, laundries, cellars, storerooms, garages, shelters and refuse rooms).
- **VF – Verkehrsfläche (circulation area):** area that serves only for access, such as corridors outside the flat, entrance halls, stairs, ramps and lift shafts.
- **FF – Funktionsfläche (services area):** area for building services, such as plant rooms, lift motor rooms, supply and disposal shafts and fuel rooms.

The examples in the source are not exhaustive. Where an element could fall into two categories – a shaft, a niche, a plant platform – agree the rule with the client and cost consultant in writing.

## How do SIA 416 areas compare to RICS GIA and NIA?

The honest answer is: **only approximately**. The RICS Code of Measuring Practice (6th edition, May 2015) defines Gross External Area as the area "measured externally at each floor level", Gross Internal Area as the area "measured to the internal face of the perimeter walls", and Net Internal Area as "the usable area within a building measured to the internal face of the perimeter walls".

Comparing the definitions gives these rough correspondences – our reading, not an official concordance:

- **GF vs GEA:** GF includes the construction area, and the construction area includes external walls. GF therefore sits much closer to GEA than to GIA. The SIA 416 sources we checked do not state the measuring line as explicitly as RICS does, so confirm it with the client.
- **NGF vs GIA:** GIA includes internal walls, columns, stairwells and lift wells; NGF excludes all walls and columns but keeps circulation (VF) and services (FF). NGF is therefore smaller than GIA for the same building.
- **NF vs NIA:** NIA excludes stairwells, lift wells, plant rooms, toilets, common corridors and structural elements, and also vehicle parking. NF also excludes circulation and services, but SIA's NNF includes items such as cellars and garages. The two figures can be close or far apart depending on the building type.
- **Headroom:** RICS excludes areas under 1.5 m headroom from GIA and NIA. We did not find a single SIA 416 threshold in the public sources we checked; in Swiss planning law the minimum clear height for counting floor area is set by cantonal legislation.

Never convert a UK area schedule into SIA 416 figures with a factor – re-measure from the model.

## Which other area figures will a Swiss project ask for?

Two figures regularly sit next to SIA 416. **Planning-law areas:** according to the explanatory notes on the intercantonal harmonisation of building terms (IVHB), areas below a minimum clear height set by the legislator do not count towards the floor area ratio; the rules depend on canton and municipality. **Energy reference area (EBF) under SIA 380/1:** according to the canton of Solothurn, it is measured gross from external dimensions and covers only heated or cooled floors inside the thermal envelope. Keep SIA 416 areas, planning-law areas and EBF as three separate schedules.

*This article is for general information only and does not constitute legal advice.*

## Checklist: setting up SIA 416 areas in Archicad

In Archicad the **Zone** tool carries the area information. On Swiss projects we typically set up:

1. **Zone categories per SIA 416 type:** HNF, NNF, VF and FF, each with a distinct colour, so that misallocations are visible on plan.
2. **Properties, not names:** area type, building part and storey as properties in the Property Manager, so that schedules can filter and sum them.
3. **Gross outline zones per storey:** a separate GF zone drawn to the outline of the construction, so that KF can be derived as GF minus NGF.
4. **Consistent zone boundaries:** NGF zones to the finished internal faces; external areas such as balconies and loggias as separate zones with their own category, so they do not slip into GF.
5. **Interactive schedules:** a summary per building part and storey (HNF, NNF, NF, VF, FF, NGF, KF, GF) plus a room list, on a layout with date and revision.
6. **Separate schedules for planning law and EBF** when the project needs them – never by redefining the SIA zones.

Typical mistakes: GIA figures from a UK cost plan reused as GF, stairs booked as HNF instead of VF, plant rooms in NNF instead of FF, and zones not updated after design changes. If you would rather hand over the zone model and area schedules for a Swiss project, see our [construction documentation service](/en/services/construction-documentation).

## Frequently asked questions

### Is SIA 416 GF the same as gross internal area?

No. GF includes the construction area, external walls included, so it is closer to GEA. Use the SIA definitions in contracts for Swiss projects and state which measure you mean.

### Do balconies count towards SIA 416 floor area?

GF covers enclosed and covered areas. Open external areas are therefore normally listed separately, not as part of GF.

### Which edition of SIA 416 applies?

As far as we can verify, the 2003 edition – but check the SIA shop before quoting it in a contract.

## Our conclusion

SIA 416 floor areas are quick to learn but easy to mix up with RICS measures, planning-law areas and the energy reference area. Measure from the model with the SIA definitions, keep the three Swiss schedules apart and agree the edge cases in writing – then the area figures survive the Bauprojekt and the permit without rework.

If your practice is working on a Swiss project, send us a short project enquiry. A clearly defined first task from a live project – for example the SIA 416 zone model and area schedule for one building part – is a low-risk way to test the collaboration. You can find out what we take on in [construction documentation](/en/services/construction-documentation) and our [service packages](/en/about#pakete) on the About page. To get in touch, please use our [contact form](/en/contact); once we have reviewed your documents, you receive a binding quote.

### Sources

- [DIN standards catalogue: SN 504416 / SIA 416:2003-09 Flächen und Volumen von Gebäuden](https://www.din.de/de/mitwirken/normenausschuesse/nhrs/veroeffentlichungen/wdc-beuth:din21:68419503)
- [Canton of Aargau: explanatory notes on the IVHB definitions, with SIA 416 annex (PDF)](https://www.ag.ch/media/kanton-aargau/bvu/bauen/baurecht/i-01-erlaeuterungen-bpuk-2010.pdf)
- [RICS: Code of Measuring Practice, 6th edition (May 2015, PDF)](https://www.rics.org/content/dam/ricsglobal/documents/standards/May_2015_Code_Of_Measuring_Practice_6th_Edition.pdf)
- [Canton of Solothurn: definition of the energy reference area EBF (PDF)](https://energie.so.ch/fileadmin/energie/_pdf/Definition_Energiebezugsflaeche_EBF.pdf)
