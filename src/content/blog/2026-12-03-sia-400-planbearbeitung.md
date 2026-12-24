---
title: SIA 400 Planbearbeitung: Pläne richtig darstellen
date: 2026-12-03
excerpt: SIA 400 Planbearbeitung in der Praxis: was die Norm regelt, welche Farben und Massstäbe Kantone im Baugesuch verlangen und wie Sie es in Archicad umsetzen.
tags: SIA 400, Schweiz, Baugesuch, Archicad, Planbearbeitung
---
Die **SIA 400 Planbearbeitung im Hochbau** ist in der Schweiz die gemeinsame Sprache für Baupläne – vom Baugesuch bis zum Ausführungsprojekt. In diesem Beitrag zeigen wir, was die Norm tatsächlich regelt, welche Anforderungen Kantone und Städte zusätzlich stellen und wie ein Büro – auch eines aus Deutschland oder Österreich – seine Pläne in Archicad so aufsetzt, dass sie ohne Rückfragen durchgehen.

Gerade für Büros, die neu in der Schweiz planen oder mit externen Partnern zusammenarbeiten, ist das kein Detail: Ein Baugesuch mit falscher Farbdarstellung oder fehlenden Angaben im Plankopf kostet Zeit, und Werkpläne ohne gemeinsame Darstellungsregeln führen auf der Baustelle zu Rückfragen. Wenn Sie Werk- und Detailpläne für ein Schweizer Projekt nach SIA 400 extern erstellen lassen möchten, finden Sie unser Angebot auf der Seite [Ausführungsplanung für Architekturbüros](/leistungen/ausfuehrungsplanung).

## Was regelt die SIA 400 – und was nicht?

Die aktuelle Ausgabe ist die **SIA 400:2000 «Planbearbeitung im Hochbau»**. Sie wurde im August 2000 genehmigt, trat am 1. Oktober 2000 in Kraft und ersetzte die Empfehlung SIA 400 von 1985. Eine Nachfolgeausgabe ist uns nicht bekannt; ob eine Revision in Arbeit ist, sollten Sie bei Bedarf direkt beim SIA prüfen. Der Kanton Zug verweist in seiner aktuellen Baugesuchs-Checkliste ausdrücklich auf die «SIA-Norm 400:2000».

Laut Geltungsbereich gilt die Norm in erster Linie für den Hochbau und richtet sich an den **Planaustausch** zwischen Planern und Empfängern. Firmeninterne Pläne sind ausdrücklich nicht betroffen. Inhaltlich besteht sie aus zwei Teilen:

- **Organisation der Planbearbeitung:** Darstellungsregeln, Planinhalt, Planverzeichnis, Planaustausch und Qualitätssicherung. Dieser Teil versteht sich als Empfehlung.
- **Technische Hilfsmittel (Anhang B):** Konventionen zu Plänen, Schriften, Linien, Raster und Koordinaten, Massen und Koten, Bezeichnungen und Sinnbildern, Darstellung von Bauteilen und Aussparungen sowie ein Kapitel zur Planbearbeitung mit CAD. Hinzu kommen Planpakete für Architekt, Bauingenieur und Gebäudetechnik (Anhang A) und Anwendungsbeispiele (Anhang C).

Was die SIA 400 nicht ist: eine BIM-Richtlinie. Sie beschreibt, wie Pläne aussehen und ausgetauscht werden sollen, nicht wie ein Modell aufgebaut oder per IFC übergeben wird. Aussagen im Netz über «neue SIA-Anforderungen 2026» an CAD- und BIM-Pläne sollten Sie deshalb kritisch lesen, wenn keine Norm und keine Ausgabe genannt wird. Wie Flächen nach SIA 416 zugeordnet werden, zeigen wir in [SIA 416 Flächen: GF, NGF, HNF richtig zuordnen](/blog/2026-12-17-sia-416-flaechen).

## Welche Farben gelten im Baugesuch: rot, gelb, schwarz?

Hier liegt die häufigste Fehlerquelle. Die Bewilligungsbehörden stützen sich auf die SIA 400, ergänzen sie aber mit eigenen Vorgaben. Bei Umbauten ist die Farbregel in den Unterlagen, die wir geprüft haben, einheitlich:

- **rot** – neue Bauteile
- **gelb** – abzubrechende Bauteile
- **schwarz** (in Basel-Stadt auch grau) – Bauteile, die bestehen bleiben

Die Details unterscheiden sich jedoch. Der Kanton Zug verlangt Neubauten in Schwarz-Weiss und hat für Abänderungspläne eine eigene Logik: bereits bewilligte Bauteile schwarz, geplante rot, abgeänderte gelb. Basel-Stadt verwendet Blau für Abweichungen in Austauschplänen. Auch bei den Massstäben gibt es Unterschiede: Winterthur und Zug verlangen Projektpläne in der Regel im Massstab 1:100, Basel-Stadt 1:100 oder 1:50.

Auch die Anforderungen an den **Plankopf** sind lokal geregelt. Zug verlangt zum Beispiel Adresse des Bauvorhabens, Plannummer, Datum und die Unterschriften aller Beteiligten; Basel-Stadt nennt unter anderem Objektname, Planbezeichnung, Massstab, Plandatum und Nordpfeil.

Und die Einreichung ändert sich: Basel-Stadt kündigt auf seiner Website an, dass Baubewilligungsbegehren ab dem 1. Januar 2027 nur noch digital eingereicht werden können. Die Seite enthält derzeit aber auch noch den Hinweis, dass elektronisch eingereichte Pläne nicht akzeptiert werden – klären Sie den aktuellen Stand vor der Eingabe direkt mit dem Bau- und Gastgewerbeinspektorat.

Für die Praxis heisst das: Die SIA 400 ist die Basis, massgebend für das Baugesuch (SIA-Phase 33 bzw. LPH 4) ist aber immer die Checkliste der jeweiligen Gemeinde oder des Kantons.

## Wie setzt man SIA 400 in Archicad um?

Archicad bringt die wichtigsten Werkzeuge mit. Entscheidend ist, sie einmal sauber in der Bürovorlage einzurichten statt in jedem Projekt neu.

**Umbaufarben über den Umbaustatus.** Jedes Element in Archicad hat einen von drei Umbau-Status: *Bestand*, *Abbruch* oder *Neubau*. Umbau-Filter blenden Elemente je nach Status ein oder aus und können sie über Grafische Überschreibungen darstellen. Archicad liefert dafür vordefinierte Überschreibungsregeln mit; diese passen Sie einmal auf rot, gelb und schwarz an. Da der Umbau-Filter mit dem Ausschnitt gespeichert wird, erscheinen die Farben automatisch korrekt auf den Plänen im Layoutbuch. Achtung: Neue Elemente erhalten standardmässig den Status *Bestand* – wer das in der Vorlage nicht umstellt, zeichnet schnell neue Wände schwarz.

**Linien, Schriften und Schraffuren.** Stifte, Linientypen und Schraffuren der Vorlage sollten zu den Konventionen aus Anhang B passen und für jeden Massstab (1:100, 1:50, Details 1:20 bis 1:5) eigene Stiftsätze haben.

**Plankopf und Planverzeichnis.** Ein Plankopf mit Autotexten für Projektadresse, Plannummer, Massstab, Datum und Index spart Fehler. Das Planverzeichnis entsteht am besten direkt aus dem Layoutbuch. Was Werkpläne im Ausführungsprojekt darüber hinaus enthalten müssen, zeigen wir in [Werkplanung Schweiz: Was Werkpläne enthalten müssen](/blog/2026-12-24-werkplanung-schweiz).

**Planaustausch.** Für Fachplaner werden Pläne meist als PDF und DWG ausgetauscht, das Modell als IFC. Wie Sie den IFC-Export testen, zeigen wir in [Archicad 30 IFC-Export: Zonen als IfcSpatialZone übergeben](/blog/2026-10-27-archicad-30-ifc-export-fachplaner).

## Checkliste: Plansatz nach SIA 400 vorbereiten

1. **Gemeindevorgaben besorgen:** Checkliste der Bewilligungsbehörde lesen – Farben, Massstäbe, Plankopf, Format und Einreichungsart.
2. **Umbau-Filter und Überschreibungen prüfen:** rot, gelb, schwarz (bzw. grau) gemäss Vorgabe; Standardstatus für neue Elemente festlegen.
3. **Plankopf vervollständigen:** Adresse, Plannummer, Datum, Massstab, Nordpfeil, Unterschriftenfelder.
4. **Planverzeichnis führen:** Plannummern, Indizes und Änderungen nachvollziehbar dokumentieren.
5. **Bemassung und Koten kontrollieren:** Höhenbezug (±0.00) und Koten einheitlich über alle Pläne.
6. **Austauschformate abstimmen:** PDF, DWG und IFC – wer bekommt was, in welcher Version?
7. **Stichprobe vor dem Versand:** einen Grundriss, einen Schnitt und eine Ansicht ausdrucken und gegen die Checkliste prüfen.

### Typische Fehler

- Deutsche Bürovorlage ohne Anpassung verwendet – Plankopf, Massketten und Bezeichnungen passen nicht zu Schweizer Gewohnheiten.
- Abbruch als gestrichelte Linie statt gelb dargestellt.
- Unterschiedliche Massstäbe oder Stiftsätze innerhalb eines Plansatzes.
- Abänderungspläne ohne klare Kennzeichnung, was bereits bewilligt ist.

## Häufige Fragen

### Ist die SIA 400 verbindlich?

Als Norm ist sie zunächst eine anerkannte Regel. Verbindlich wird sie, wenn ein Vertrag oder eine Behörde darauf verweist – wie es etwa Basel-Stadt (§ 28 ABPV) und Zug für Baugesuche tun.

### Gelten die Farben rot und gelb in der ganzen Schweiz?

Für Umbauten sind rot (neu), gelb (Abbruch) und schwarz (Bestand) weit verbreitet. Details wie Grau für den Bestand oder Blau für Abweichungen regelt jedoch jede Behörde selbst.

### Kann ein Büro aus Deutschland Pläne nach SIA 400 erstellen?

Ja. Entscheidend sind eine angepasste Vorlage, die Kenntnis der lokalen Checklisten und ein gemeinsamer Bürostandard. Wie Schweizer Phasen und HOAI zusammenpassen, lesen Sie in [SIA-Phasen und HOAI-Leistungsphasen im Vergleich](/blog/2026-11-19-sia-phasen-hoai).

## Unser Fazit

Die SIA 400 legt die Grundlage, die Behörde entscheidet über die Details. Wer Umbau-Filter, Stiftsätze, Plankopf und Planverzeichnis einmal sauber in der Archicad-Vorlage einrichtet und vor jeder Eingabe die lokale Checkliste prüft, vermeidet die meisten Rückfragen – im Baugesuch ebenso wie im Ausführungsprojekt (SIA-Phase 51/52 bzw. LPH 5).

Wenn in Ihrem Büro ein Baugesuch oder Werkpläne für ein Schweizer Projekt anstehen, senden Sie uns eine kurze Projektanfrage. Eine klar abgegrenzte erste Aufgabe aus einem laufenden Projekt – zum Beispiel die Umbaupläne eines Geschosses in Rot-Gelb-Darstellung oder die Anpassung Ihrer Archicad-Vorlage an SIA 400 – ist ein risikoarmer Weg, die Zusammenarbeit zu testen. Unsere [Leistungspakete](/ueber-uns#pakete) finden Sie auf der Seite Über uns; für Ihre Anfrage nutzen Sie bitte unser [Kontaktformular](/kontakt). Nach Durchsicht Ihrer Unterlagen erhalten Sie ein verbindliches Angebot. Was wir in der Werk- und Detailplanung übernehmen, finden Sie auf der Seite [Ausführungsplanung extern vergeben](/leistungen/ausfuehrungsplanung).

*Dieser Beitrag dient der allgemeinen Information und ersetzt keine Rechtsberatung.*

### Quellen

- [SIA 400:2000 Planbearbeitung im Hochbau – Leseprobe (SIA-Shop, PDF)](https://shop.sia.ch/0ec3dab3-3459-4529-bb60-b5d146056bbf/D/DownloadAnhang)
- [Stadt Winterthur: Baugesuch – Unterlagen Übersicht](https://stadt.winterthur.ch/gemeinde/verwaltung/bau/baubewilligungen/weitere-formulare-und-downloads/baubewilligungsverfahren/baubewilligungsverfahren/baugesuch-unterlagen-uebersicht)
- [Kanton Zug: Checkliste zur Eingabe von Baugesuchen (PDF)](https://cdn.zg.ch/dam/jcr:e3ef42cb-13f0-4c4b-a8f6-57b222f04d7b/Checkliste%20zur%20Eingabe%20von%20Baugesuchen.pdf)
- [Kanton Basel-Stadt: Baubegehren erfassen und einreichen](https://www.bs.ch/bvd/bgi/baubewilligungsverfahren/baubegehren-erfassen-und-einreichen)
- [Graphisoft Hilfe (Archicad 29): Umbau](https://help.graphisoft.com/AC/29/GER/_AC29_Help/050_ViewsVB/050_ViewsVB-101.htm)
- [Graphisoft Hilfe (Archicad 28): Umbau-Status und Grafische Überschreibung](https://help.graphisoft.com/AC/28/GER/_AC28_Help/050_ViewsVB/050_ViewsVB-121.htm)
