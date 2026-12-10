---
title: Archicad Bibliothek fehlt: fehlende Elemente finden und laden
date: 2026-12-10
excerpt: Archicad Bibliothek fehlt? So finden Sie fehlende Bibliothekselemente, laden Bibliotheken neu und vermeiden das Problem bei Teamwork und Projektaustausch.
tags: Archicad, BIM-Koordination, Bibliotheken, BIMcloud, Teamwork
---

Wenn in **Archicad eine Bibliothek fehlt**, sehen Sie im Grundriss plötzlich nur noch Punkte statt Türen, Möbel oder Stempel – und im Bibliothekenmanager eine Liste mit fehlenden Bibliothekselementen. In diesem Beitrag zeigen wir, wie Sie die fehlenden Elemente schnell finden, welche Ursachen dahinterstecken und wie Sie die Bibliothek wieder korrekt laden, ohne das Projekt zu beschädigen.

Wir stützen uns dabei auf die Graphisoft-Hilfe zur Fehlerbehebung bei Bibliotheken (Archicad 29) und auf unsere eigene Arbeit an Projekten, die zwischen Büros, Versionen und BIMcloud-Servern wechseln. Gerade beim Austausch mit Partnerbüros ist eine fehlende Bibliothek einer der häufigsten Gründe, warum ein Projekt «kaputt» ankommt.

Wenn solche Fehler in Ihrem Büro regelmässig Zeit kosten, liegt die Ursache oft in der Bürovorlage oder im Austauschprozess – genau das prüfen wir im Rahmen unserer [BIM- und IFC-Koordination für Archicad-Büros](/leistungen/bim-ifc-koordination).

## Woran erkennen Sie, dass eine Archicad-Bibliothek fehlt?

Laut Graphisoft weist der **Bibliothekenmanager** auf fehlende Bibliothekselemente hin. Sie finden ihn unter *Ablage > Bibliotheken und Objekte > Bibliothekenmanager*. Im **Warnungs-Paneel** erscheint der Ordner **«Fehlende Bibliothekselemente»** mit:

- dem Namen der Quellbibliothek und ihrem letzten bekannten Speicherort,
- der Anzahl fehlender Objekte und – in Klammern – der Anzahl platzierter Exemplare,
- Elementen ohne bekannte Herkunft unter «Fehlend aus unbekannter Bibliothek».

Im Grundriss werden die betroffenen Objekte nur noch als nicht druckende Punkte am Einfügepunkt dargestellt. Ein fehlender Bibliotheksordner wird im Bibliothekenmanager als «Fehlt» angezeigt.

Um alle betroffenen Objekte im Projekt zu finden, nutzen Sie **Suchen & aktivieren**: Elementtyp «Objekt», Kriterium **«Bibliothekselement fehlt»** auf «Wahr». So sehen Sie sofort, auf welchen Geschossen und in welchen Ausschnitten das Problem auftritt.

## Warum fehlen Bibliothekselemente? Die häufigsten Ursachen

Die Graphisoft-Hilfe und der Graphisoft-Community-Artikel zum Thema nennen vor allem diese Ursachen:

- **Bibliotheksordner umbenannt, verschoben oder gelöscht:** Das Projekt sucht die verknüpfte Bibliothek am alten Ort.
- **Bibliothek aus einer älteren Archicad-Version:** Standardobjekte tragen die Versionsnummer im Namen (Graphisoft nennt als Beispiel «Armchair 01 22»). Ist die Nummer niedriger als Ihre Version, fehlt die passende Migrationsbibliothek. Für Elemente aus Archicad 9 und älter gibt es laut Graphisoft keine Migrationsbibliotheken mehr.
- **Bibliothek einer anderen Sprachversion:** Ein Projekt aus einer anderen lokalisierten Version verweist auf deren Bibliothek.
- **Eigene oder Add-on-Bibliotheken fehlen:** etwa Büro-Objekte, Herstellerobjekte oder Bibliotheken, die beim IFC-Import entstanden sind.
- **Hotlink-Module:** Objekte aus Modulen fehlen im Hostprojekt, wenn deren Bibliothek dort nicht geladen ist.
- **Gelöschte eingebettete Objekte:** Wurde ein Objekt aus der eingebetteten Bibliothek gelöscht, lässt es sich laut Graphisoft nicht wiederherstellen.
- **Teamwork:** Im BIMcloud-Projekt kann ein Element als **«Temporär fehlend»** erscheinen, wenn eine Bibliotheksänderung Objekte betrifft, die ein anderer Nutzer reserviert hat. Das löst sich nach dessen **Senden & Empfangen**.

Ein Sonderfall sind **Duplikate**: Zwei geladene Bibliotheken enthalten dasselbe Element. Archicad verwendet dann laut Graphisoft zufällig das eine oder das andere – das führt zu Darstellungsunterschieden, die man lange sucht.

## Wie laden Sie eine fehlende Bibliothek in Archicad wieder?

Die Reihenfolge, die sich bei uns bewährt hat – angelehnt an die Graphisoft-Hilfe:

1. **Bibliothekenmanager öffnen** und das Warnungs-Paneel lesen: Welche Bibliothek fehlt, wo lag sie zuletzt?
2. **Bibliothek neu verknüpfen:** Über **Hinzufügen** den Ordner am neuen Ort bzw. unter neuem Namen hinzufügen, dann **Neu laden & Anwenden**.
3. **Alte Versionen migrieren:** Stammen die Elemente aus einer älteren Archicad-Bibliothek, die Funktion **Bibliotheken migrieren** bzw. **Bibliotheken konsolidieren** nutzen. Archicad lädt dann die Migrationsbibliotheken und die benötigten veralteten Objekte. Wie das beim Versionswechsel abläuft, haben wir in [Umstieg auf Archicad 30: Projekte und Vorlage migrieren](/blog/2026-10-29-umstieg-auf-archicad-30) beschrieben.
4. **Duplikate bereinigen:** Über **Mehr Info** die platzierten Dubletten auflisten; eine Bibliothek entfernen oder projektspezifische Objekte einbetten.
5. **Unbenutzte Bibliotheken entfernen:** Der Bibliothekenmanager zeigt, ob aus einer verknüpften Bibliothek Objekte platziert sind. Wenn nicht, mit **Entfernen** aus dem Projekt nehmen.
6. **Prüfen:** Suchen & aktivieren erneut mit «Bibliothekselement fehlt» ausführen – die Liste sollte leer sein.

**Teamwork und BIMcloud:** BIMcloud-Bibliotheken verwalten Sie unter *Ablage > Bibliotheken und Objekte > BIMcloud-Bibliotheken verwalten*. Unter Windows kann laut Graphisoft die Pfadlänge von 260 Zeichen verhindern, dass eine lokale Kopie einer BIMcloud-Bibliothek gespeichert wird. Abhilfe: Ordnerstruktur vereinfachen, mit *Container erstellen* eine Containerdatei anlegen oder den Ordner der lokalen Teamwork-Daten verschieben. Wurde ein Projekt zwischen BIMcloud-Servern verschoben, muss die Bibliothek neu verknüpft werden – hier ist meist Ihr BIMcloud-Administrator gefragt.

## Checkliste: Projekte ohne fehlende Bibliotheken austauschen

Die meisten fehlenden Bibliotheken entstehen beim Austausch – mit externen Mitarbeitenden, Partnerbüros oder beim Umzug auf einen neuen Rechner. Für den Austausch nutzen wir deshalb:

- **Archivprojekt (PLA) statt PLN:** In der englischen Oberfläche *File > Save as*, Dateityp *Archive Project (\*.pla)*. Laut Graphisoft wird das Archiv zusammen mit den Bibliothekselementen in einer Containerdatei gespeichert – standardmässig die im Projekt platzierten Elemente, optional auch alle Favoriten oder alle geladenen Bibliotheken.
- **Vor dem Speichern prüfen:** Elemente, die beim Speichern bereits fehlen, landen laut Graphisoft auch nicht im Archiv.
- **Schriften und Add-ons klären:** Ein Archiv enthält keine Schriften und keine Add-ons – beides muss beim Empfänger installiert sein.
- **Gleiche Archicad-Version vereinbaren** und die Sprachversion nennen.
- **Büro-Objekte gesammelt übergeben:** eigene GDL-Objekte als gemeinsame Bibliothek oder eingebettet, nicht als lose Dateien.
- **Nach dem Öffnen kontrollieren:** Bibliothekenmanager und Suchen & aktivieren, bevor jemand weiterzeichnet.

### Typische Fehler

- Bibliotheksordner auf dem Server umbenannt, ohne die Projekte anzupassen.
- Zwei Standardbibliotheken verschiedener Versionen gleichzeitig geladen.
- PLN-Datei an ein Partnerbüro geschickt, das die Büro-Objekte nicht hat.
- Fehlende Elemente im Projekt gelassen – sie fallen erst beim Plotten oder beim IFC-Export auf.

Eine saubere Bürovorlage mit klarer Bibliotheksstruktur ist die beste Vorbeugung. Wenn Sie dafür Unterstützung möchten, prüfen wir Vorlage, Bibliotheken und Austauschprozess als klar abgegrenzte Aufgabe – mehr dazu auf unserer Seite [BIM- und IFC-Koordination](/leistungen/bim-ifc-koordination).

## Häufige Fragen

### Kann ich ein gelöschtes eingebettetes Objekt wiederherstellen?

Laut Graphisoft nicht. Hilfreich ist dann nur eine ältere Projektversion, ein Backup oder ein Archivprojekt, in dem das Objekt noch enthalten war.

### Warum sehe ich im Grundriss nur Punkte statt Objekten?

Das ist die Darstellung fehlender Bibliothekselemente. Die Objekte sind im Projekt noch vorhanden, Archicad findet aber ihre Definition in keiner geladenen Bibliothek.

### Was bedeutet «Temporär fehlend» im Teamwork-Projekt?

Eine Bibliotheksänderung betrifft Objekte, die ein Kollege reserviert hat. Nach dessen Senden & Empfangen verschwindet die Meldung in der Regel von selbst.

## Unser Fazit

Eine fehlende Bibliothek in Archicad ist fast immer ein Verknüpfungs- oder Versionsproblem, kein Datenverlust. Wer den Bibliothekenmanager liest, mit Suchen & aktivieren alle betroffenen Objekte findet und Projekte als Archiv austauscht, hat das Problem meist in wenigen Minuten gelöst – und vermeidet es beim nächsten Mal.

Wenn in Ihrem Büro Bibliotheken, Vorlage oder der Austausch mit Partnern immer wieder Zeit kosten, senden Sie uns eine kurze Projektanfrage. Eine klar abgegrenzte erste Aufgabe aus einem laufenden Projekt – zum Beispiel die Bereinigung der Bibliotheken eines Projekts oder ein Check Ihrer Bürovorlage – ist ein risikoarmer Weg, die Zusammenarbeit zu testen. Was wir übernehmen, finden Sie auf der Seite [BIM- und IFC-Koordination](/leistungen/bim-ifc-koordination). Für Ihre Anfrage nutzen Sie bitte unser [Kontaktformular](/kontakt); nach Durchsicht Ihrer Unterlagen erhalten Sie ein verbindliches Angebot.

### Quellen

- [Graphisoft Hilfe (Archicad 29): Fehlerbehebung bei Problemen mit Bibliotheken](https://help.graphisoft.com/AC/29/GER/_AC29_Help/020_Configuration/020_Configuration-54.htm)
- [Graphisoft Help (Archicad 29): Troubleshooting Library Issues](https://help.graphisoft.com/AC/29/INT/_AC29_Help/020_Configuration/020_Configuration-54.htm)
- [Graphisoft Community: How to detect and clear missing Library Parts](https://community.graphisoft.com/t5/Libraries-objects/How-to-detect-and-clear-missing-Library-Parts/ta-p/303817)
- [Graphisoft Help (Archicad 30): Archive Projects](https://help.graphisoft.com/AC/30/INT/Topics/020_Configuration/020_Configuration-30.html)
