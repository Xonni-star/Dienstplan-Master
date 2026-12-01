# Browserprüfung (MVP)

Stand: 2026-12-01 · Chromium/OpenClaw managed browser · lokaler Python-HTTP-Server

## Geprüft

- `node --check app.js` – Syntaxprüfung bestanden.
- Browser-Seite lädt unter `http://localhost:8765/sicherheitsdienst-web/`; Dashboard-Inhalte und Nav sind sichtbar.
- Mitarbeiterformular: Testprofil gespeichert und in der Personalübersicht wiedergefunden.
- Kundenformular: Testkunde gespeichert und in der Übersicht wiedergefunden.
- Objektformular: Testobjekt gespeichert und als Objektkarte wiedergefunden.
- Schichtformular: Testeinsatz am 02.12.2026 für Testprofil/Objekt gespeichert; Eintrag anschließend in localStorage geprüft.
- Konfliktprüfung: überlappender Folgedienst für dasselbe Profil am selben Tag wurde mit konkreter Meldung blockiert und nicht gespeichert.
- Responsive Darstellung bei 390 × 844 und Desktop-Ansicht bei 1440 × 1000 geprüft.
- Testdatensätze im Browser-Speicher nach dem Test entfernt; nach Reload sind nur die ursprünglichen Beispieldaten vorhanden.
- `browser.errors` zeigte 0 Seiten-/JavaScriptfehler. Ein anfänglicher `favicon.ico`-404 wurde im Code durch ein lokales `favicon.svg` behoben; dieser Fix wurde nicht noch einmal im Browser geladen.

## Nachweis

`./screenshots/monatsplan-browser.png` – Chromium-Screenshot der Monatsplanung (1440 × 1000).

## Nicht abgedeckt

Keine automatisierte Test-Suite, keine API-/Backend-/Datenbanktests, keine echte Authentifizierung oder Berechtigungsprüfung, keine Rechts-/Tarifprüfung, keine Browserprüfung der CSV-Datei-Inhalte und kein Volltest aller Formularfelder/Browser oder echter Nutzerrollen. Der Browser-Test belegt nur die genannten Demo-Workflows.

## Aktualisierung nach Rückmeldung zur Matrix

- Monatsplan zeigt die ausgewählte Objekt-/Standortbezeichnung und Monat/Jahr, je Mitarbeiter und Position eine Zeile, Datumsspalten 01–31, F/S/N/U/K/Frei-Kennungen, Soll-/Ist-Stunden sowie Besetzungszeilen Früh/Spät/Nacht.
- Browserprüfung nach der Änderung: alle 31 Datumsspalten plus Soll-/Ist-Spalten im 1440×1000-Desktop-Viewport sichtbar; Objektwechsel auf „Hafenlager 4“ aktualisiert Kontext und Nachtbesetzungszeile korrekt; 0 Browser-JavaScriptfehler.
- Aktualisierter Screenshot: `screenshots/monatsplan-browser.png`.

## Benutzerverwaltung (2026-12-01)

- Neue Navigation „Benutzer & Rechte“ und Rollenübersicht für Geschäftsführung, Administrator, Disposition, Objektleitung und Mitarbeiter im Browser geprüft; Geschäftsführung (fachliche Aufsicht/Freigaben/Berichte) und Administrator (Konten/Rollen/Systemkonfiguration) werden getrennt dargestellt.
- Objektleitungstestkonto mit Objektbereich „Quartier am Park“ angelegt; danach Konto bearbeitet und deaktiviert. Tabelle zeigte nach Speichern den richtigen Objektbereich und Status.
- Suche nach „Lena“ reduzierte die Kontentabelle auf das passende Konto.
- Desktop 1440×1000 geprüft: Tabellencontainer 1112 px breit, kein horizontaler Tabellenüberlauf; Rollenkarte auf fünf Spalten.
- Mobil 390×844 geprüft: Dokumentbreite bleibt 390 px, Tabelle scrollt innerhalb ihres Containers (360 px Ansicht / 922 px Inhalt), Rollenkarte wird einspaltig und Menüschaltfläche ist sichtbar.
- Browser-JavaScriptfehler: 0. Testkonto nach Prüfung aus dem lokalen Browser-Speicher entfernt; vier Demo-Konten verbleiben.
- Screenshot: `screenshots/benutzerverwaltung-browser.png`.

### Trennung Geschäftsführung / Administrator (2026-12-01)

- Alte gespeicherte Demo-Daten werden beim Laden migriert: bisheriges Geschäftsführungs-Demokonto `u2` mit Rolle `admin` wird auf `management` umgestellt; falls es noch kein Administratorkonto gibt, wird das Demo-Konto `u5` ergänzt.
- Der Demo-Seed enthält getrennte Konten und die Benutzerformular-Auswahl zeigt beide Rollen separat.
- `node --check app.js` bestanden. Browserprüfung am gespeicherten Altbestand bestanden: altes Geschäftsführungskonto wurde in `management` migriert und das fehlende Administratorkonto ergänzt; Seite zeigt anschließend 5 Konten, getrennte Rollenprofile und beide auswählbaren Rollen im Anlegeformular. Desktop 1440 px: fünf nebeneinander angeordnete Rollenkarten, Dokumentbreite 1440 px ohne Überlauf. Mobil 390 px: Dokumentbreite 390 px, Rollenkarte einspaltig. Browserfehler: 0. Screenshot `screenshots/benutzerverwaltung-browser.png`.

## Mehrfachobjekt-Matrix und PDF (2026-12-01)

- In der Monatsmatrix drei Demo-Objekte gleichzeitig ausgewählt; Kontextzeile zeigte alle drei Namen, Mitarbeiterliste enthielt Personal aus den ausgewählten Objekten und Besetzungszeilen wurden objektweise (Früh/Spät/Nacht, insgesamt 9 Zeilen) getrennt ausgegeben.
- PDF-Drucklayout über Browser-PDF-Vorschau erzeugt und visuell geprüft: Monatsmatrix, 31 Tage, Soll-/Ist-Stunden, 9 Besetzungszeilen, Summen und Legende auf einer Querformat-Seite. Die automatisierte Browser-PDF-Vorschau verwendete Letter quer; der UI-Button öffnet `window.print()` und das Stylesheet fordert A3 quer an. Für die tatsächliche Seitengröße hängt das Ergebnis vom Druckdialog/Browser ab.
- Mobil 390×844: Dokumentbreite 390 px ohne Seitenüberlauf; die Matrix bleibt innerhalb ihres horizontal scrollbareren Containers. Browserfehler: 0. `node --check app.js` bestanden.
- Testnachweise: `screenshots/monatsmatrix-mehrere-objekte-browser.png` und `screenshots/monatsmatrix-mehrere-objekte.pdf`. Die Browser-PDF-Vorschau wurde direkt erzeugt; der native Druckdialog wurde nicht automatisiert bestätigt.

## Mehrfachschichten je Objekt und PDF (2026-12-01, Nachbesserung)

- Drei Objekte gleichzeitig ausgewählt. Die Matrix zeigt je Objekt eine Gruppenzeile und darunter eigene Besetzungszeilen pro genutztem Schichtmodell (Früh 06:00–14:00, Spät 14:00–22:00, Nacht 22:00–06:00, zusätzlich Tagdienst 08:00–16:00 im Quartier am Park) – insgesamt 10 Schichtzeilen. Werte je Tag als „besetzt/geplant“ (z. B. 1/1, 0/1).
- Zusatzschicht-Test: Ein Dienst mit eigener Bezeichnung und Zeit (23:00–23:59) erzeugte automatisch eine zusätzliche Besetzungszeile; nach dem Test wieder gelöscht.
- PDF über das Drucklayout erzeugt: eine Seite (Letter/A4-Querformat je Druckdialog), Druckkopf mit Objekten und Monat, alle 31 Tagesspalten, Mitarbeiterzeilen, Gruppen- und Schichtzeilen vollständig sichtbar. Die automatisierte PDF-Erzeugung nutzt Letter quer (792×612 pt); die CSS-Vorgabe `@page` fordert Querformat an.
- Mobil 390×844: Dokumentbreite 390 px, kein Seitenüberlauf; Matrix scrollt im eigenen Container.
- `node --check app.js` bestanden, Browser-JavaScriptfehler: 0.
- Nachweise: `screenshots/monatsmatrix-mehrere-objekte-browser.png`, `screenshots/monatsmatrix-mehrere-objekte.pdf`.

## Designübernahme ALFA Security Soft (2026-12-01)

- Palette und Komponenten an alfasecuritysoft.de angelehnt: Navy #050d19/#081626, Blau #2563eb/#1d4ed8, Flächen #f5f8fc, Rahmen #d8e2ee, Text #10243a, Segoe-UI/Inter-Schriften, 14-px-Karten mit weichen Schatten, 9-px-Buttons.
- Geprüft: Dashboard, Dienstplanung (3 Objekte, 10 Schichtzeilen) und Benutzer & Rechte bei 1440×1000; Mobil 390×844 ohne Seitenüberlauf, Sidebar als Off-Canvas, Menüschaltfläche sichtbar.
- Druck/PDF nach Theme erneut erzeugt: eine Seite, Objekt-Gruppenzeilen sichtbar (Weiß-auf-Hell-Fehler behoben), alle 31 Tage und Schichtzeilen lesbar.
- Browser-JavaScriptfehler: 0. `node --check app.js` bestanden.
- Screenshots: `screenshots/ueberblick-alfa.png`, `screenshots/monatsmatrix-mehrere-objekte-browser.png`, `screenshots/benutzerverwaltung-alfa.png`; PDF: `screenshots/monatsmatrix-mehrere-objekte.pdf`.

## Mitarbeiterportal, Datenschutzfilter und Abwesenheitskalender (2026-12-01)

- Demo-Kontowechsel über das Profilmenü (ohne Passwort, nur Oberflächen-Simulation).
- Als Mitarbeiter (Murat Yilmaz) angemeldet: Navigation zeigt ausschließlich „Mein Dienstplan“; DOM-Prüfung auf fremde Mitarbeiternamen (Anna, Lena, Jonas, Sofia, David, Amira) ergab 0 Treffer; Mitarbeiterliste nicht vorhanden. Erzwungener Klick auf einen ausgeblendeten Verwaltungs-Navigationseintrag bleibt in „Mein Dienstplan“.
- Eigene Dienste und eigene Abwesenheiten werden korrekt gefiltert (11 eigene Dienste im Dezember, eigene Abwesenheit sichtbar).
- Abwesenheitskalender: Dezember 2026 mit 7 Spalten (Mo–So) und 31 Tagen; Testeintrag „Krank“ am 15.12. für Murat Yilmaz über das Formular gespeichert, im Kalender und in der Liste sichtbar, danach wieder entfernt.
- Mobil 390×844: sieben Kalenderspalten passen in 360 px, kein Seitenüberlauf (Dokumentbreite 390 px).
- `node --check app.js` bestanden; Browser-JavaScriptfehler: 0.
- Screenshots: `screenshots/mein-dienstplan-mitarbeiter.png`, `screenshots/abwesenheiten-kalender.png`.
- Wichtige Grenze: Die Mitarbeiteransicht ist eine Frontend-Filterung, keine serverseitig erzwungene Zugriffskontrolle. Für DSGVO-konformen Echtbetrieb ist ein Backend mit Authentifizierung und Autorisierung erforderlich.

## Personalmatrix und Urlaubs-/Wunschfrei-Workflow (2026-12-01)

- Mitarbeiterübersicht: je Mitarbeiter „Matrix“-Aktion; Dialog (breit) zeigt die Monatsmatrix genau dieses Mitarbeiters mit 31 Tagen, Schichtcodes, Abwesenheiten und Soll-Stunden. Geprüft mit Murat Yilmaz.
- Mitarbeiterportal enthält eine eigene Monatsmatrix (eine Zeile, 31 Tage) inkl. Abwesenheitskennzeichnung.
- Antragsworkflow getestet: Als Mitarbeiter Wunschfrei 23.–24.12. beantragt (Status Offen, „Zurückziehen“ sichtbar). Als Dispo angemeldet erschien der Antrag unter „Offene Anträge“ mit Genehmigen/Ablehnen. Nach Genehmigung wurden zwei Abwesenheitseinträge (Wunschfrei) erzeugt, im großen Kalender als „W“ angezeigt und der Antrag wechselte auf „Genehmigt“ inkl. Entscheider.
- Konfliktfall: Am 23.12. bestand bereits eine Schicht. Der Dialog weist vor der Freigabe auf betroffene Schichten hin; in der Matrix werden Schicht und Abwesenheit gemeinsam dargestellt.
- Testdaten (Anträge/Abwesenheiten) nach der Prüfung entfernt.
- Mobil 390×844: Dokumentbreite 390 px, Personalmatrix scrollt im eigenen Container (358/900 px), kein Seitenüberlauf.
- Browser-JavaScriptfehler: 0; `node --check app.js` bestanden.
- Screenshots: `screenshots/mein-dienstplan-matrix-antraege.png`, `screenshots/abwesenheiten-antraege-freigabe.png`.
- Grenze: Freigaben und Rollen sind Frontend-Simulation; keine Benachrichtigungen und keine serverseitige Autorisierung.

## Objekt-Stammdienste und Matrix-Legende (2026-12-01)

- Objektformular enthält jetzt eine Liste „Stammdienste / Schichtmodelle“ mit Bezeichnung, Beginn, Ende und Sollbesetzung; Hinzufügen/Entfernen im Dialog. Test: „Testdienst 18:00–20:00“ bei Logistikzentrum West ergänzt, gespeichert und wieder entfernt.
- Dienstplan-Besetzungszeilen stammen aus den Objektmodellen (Früh/Spät/Testdienst) auch ohne vorhandene Monatsschichten.
- „Stammdienste übernehmen“ hat für die drei ausgewählten Objekte 69 fehlende Monatsschichten erzeugt (Toast + Zählung geprüft), danach wieder entfernt. „Dienst anlegen“ bietet die Objekt-Stammdienste als Auswahl und füllt Bezeichnung/Zeiten.
- Mitarbeiter-Matrix (Portal und Mitarbeiterdialog) zeigt unter dem Raster dieselbe Legende wie der große Dienstplan: F/S/N/T/U/K/W/Frei.
- `node --check app.js` bestanden; Browserfehler: 0.
- Screenshots: `screenshots/objekt-stammdienste.png`, `screenshots/mein-dienstplan-matrix-legende.png`.

## Einsatzort in persönlicher Matrix (2026-12-01)

- Chips der persönlichen Monatsmatrix zeigen jetzt Schichtcode plus Objektkürzel (z. B. „F/LW“) mit Tooltip „Frühdienst 06:00–14:00 · Logistikzentrum West“.
- Unter der Legende ergänzt eine Zeile „Einsatzorte (Kürzel im Raster)“ die Zuordnung Kürzel → Objektname, nur für Objekte mit Einsätzen im Monat.
- Geprüft mit Murat Yilmaz: Chips „F/LW“, Tooltip korrekt, Einsatzortliste „LW Logistikzentrum West“.
- `node --check app.js` bestanden; Browser-JavaScriptfehler: 0.
- Screenshot: `screenshots/mein-dienstplan-matrix-objektkuerzel.png`.

## Objekt-Sollbesetzung abgeleitet, Zeiten je Einsatzort (2026-12-01)

- Feld „Gesamte Sollbesetzung“ aus dem Objektformular entfernt. Die Sollbesetzung wird beim Speichern aus der Summe der Schichtmodell-Sollwerte berechnet (`need = Σ need`) und beim Laden über `migrateSites` neu abgeleitet.
- Objektkarte zeigt stattdessen „Stammdienste 2 · Soll 2“ (Anzahl Modelle + abgeleitete Summe).
- Persönliche Monatsmatrix: Legende enthält jetzt „Dienstzeiten je Einsatzort“ – pro Objekt mit Einsätzen im Monat werden die hinterlegten Stammdienste mit Code, Bezeichnung und Zeit angezeigt (z. B. `LW Logistikzentrum West · F Frühdienst 06:00–14:00 · S Spätdienst 14:00–22:00`).
- Statuslegende darunter reduziert auf U/K/W/Frei plus Hinweis für T.
- Geprüft: Formular ohne Sollfeld; Änderung eines Modell-Solls von 1 auf 2 ergab gespeichertes `need=3`, danach zurück auf 1 (`need=2`); Legende bei Murat Yilmaz korrekt; 0 Browserfehler; `node --check` ok.
- Screenshots: `screenshots/objekt-stammdienste-ohne-sollbesetzung.png`, `screenshots/mein-dienstplan-zeiten-je-objekt.png`.

## Qualifikationen als Mehrfachauswahl (2026-12-01)

- „Erforderliche Qualifikationen“ im Objektformular und „Qualifikationen“ im Mitarbeiterformular sind jetzt Chip-Mehrfachauswahl statt Freitext.
- Katalog: §34a Sachkunde, §34a Unterrichtung, Erste Hilfe, Brandschutz, Waffensachkunde, Führerschein B, Deutschkenntnisse C1.
- Speicherung als `qualList`-Array plus abgeleiteter `qual`-Text (Komma-getrennt), damit bestehende Anzeigen/CSV-Exporte weiter funktionieren. Bestehende Freitextwerte werden beim Öffnen in die Auswahl übersetzt.
- Geprüft: s1 zeigte „§34a Sachkunde“ vorausgewählt; Zusatz von „Erste Hilfe“ und „Brandschutz“ ergab gespeichert `qualList` mit 3 Einträgen, danach zurückgesetzt. Mitarbeiter Murat Yilmaz: „§34a Sachkunde“ + „Erste Hilfe“ vorausgewählt.
- Mobil 390 px: kein Überlauf (`doc=390`, Picker 310 px). 0 Browserfehler, `node --check` ok.
- Screenshots: `screenshots/objekt-qualifikationen-mehrfachauswahl.png`, `screenshots/mitarbeiter-qualifikationen-mehrfachauswahl.png`.

## Abwesenheiten als Zeitraum von/bis (2026-12-01)

- Abwesenheitsformular hat statt eines Einzeldatums jetzt „Von“ und „Bis“ (inklusive). Beim Speichern wird pro Kalendertag ein Eintrag erzeugt, damit Kalender, Matrix, Stunden- und Berichtslogik unverändert funktionieren.
- Bearbeiten öffnet den zusammenhängenden Zeitraum (gleicher Mitarbeiter, gleiche Art, gleiche Notiz) und ersetzt ihn beim Speichern; „Zeitraum löschen“ entfernt alle Tage.
- Überschneidungen mit anderen Abwesenheiten desselben Mitarbeiters lösen einen Bestätigungsdialog aus und werden bei Zustimmung überschrieben.
- Liste (Verwaltung und Mitarbeiterportal) gruppiert zusammenhängende Tage zu einem Zeitraum mit Tagesanzahl, z. B. „07. Dez. – 09. Dez. 2026 · 3 Tage“.
- Geprüft: Anlegen 10.–12.12. ergab 3 Einträge und eine Zeitraumzeile; Bearbeiten auf 13.12. ergab 4 Einträge mit vorausgefülltem Von/Bis; Löschen entfernte alle 4; Kalender zeigte die Tage; Portal zeigte „15. Dez. – 16. Dez. 2026 · 2 Tage“; Mobil 390 px ohne Überlauf; 0 Browserfehler; `node --check` ok.
- Screenshots: `screenshots/abwesenheit-von-bis-formular.png`, `screenshots/abwesenheiten-zeitraum-liste.png`, `screenshots/abwesenheiten-zeitraum-kalender.png`.

## Objektbereich für Objektleitungen + Krankheitsvertretung (2026-12-01)

- Datenbereich: `scopedSiteIds()` = eigene `siteIds` plus aktive `coverages` (heute zwischen Von/Bis). Geschäftsführung, Administrator und Disposition behalten den Gesamtbereich.
- Dienstplan: Objektauswahl, Mitarbeiterliste, Matrix und Einzelschichten auf den Objektbereich begrenzt; Dashboard-Kennzahlen, Hinweise und Öffnen-Zähler ebenfalls.
- Mitarbeiter, Kunden & Objekte, Abwesenheiten und Berichte filtern auf den Objektbereich. Objektleitungen sehen keine Bearbeiten-/Anlegen-Aktionen für Stammdaten; Benutzer & Rechte ist für sie ausgeblendet.
- Aktionen sind zusätzlich im Frontend geprüft: `edit-shift`, `edit-absence`, `employee-matrix` und Stammdatenaktionen brechen mit Hinweis ab, wenn das Ziel außerhalb des Bereichs liegt.
- Krankheitsvertretung: Benutzer & Rechte → „Vertretung eintragen“ (Objektleitung, Objekt, Von/Bis, Grund). Aktive Vertretung zeigt im Dienstplan/Dashboard einen Hinweis und erweitert die Objektauswahl; abgelaufene oder geplante Vertretungen gewähren keinen Zugriff.
- Geprüft mit Lena Hoffmann (u3, Objekt s1): nur 1 Objekt, 3 Mitarbeiter, 1 Abwesenheit, keine Stammdaten-Buttons, kein Benutzer-Menü. Mit aktiver Vertretung s2: Hinweis sichtbar, Objektauswahl s1+s2, Mitarbeiterliste 5 Personen. Nach Ablauf/Entfernen wieder nur s1. Direktaufruf `edit-shift` auf s2 und `new-employee` wurden mit Toast abgewiesen. 0 Browserfehler; `node --check` ok.
- Screenshots: `screenshots/objektleitung-nur-eigenes-objekt.png`, `screenshots/objektleitung-vertretung-dienstplan.png`, `screenshots/benutzer-krankheitsvertretung.png`.

## Impressum und Datenschutz (2026-12-01)

- Footer auf jeder Seite mit vier Links: Impressum Hersteller, Datenschutz Hersteller, Impressum Nordwacht, Datenschutz Nordwacht. Erreichbar für alle Rollen inklusive Mitarbeiterportal.
- Herstellerdaten aus dem Impressum von alfasecuritysoft.de übernommen: ALFA Security Soft, Inhaber Alexander Leopold Heubeck-Andree, Pionierstraße 185, 13589 Berlin, Telefon 0176 24957905, info@alfasecuritysoft.de, Einzelunternehmen; Verantwortlicher für Inhalte und VSBG-Hinweis ebenfalls übernommen.
- Hersteller-Datenschutz: Verantwortlicher, Zwecke, eigener Serverbetrieb/Logs, Kontaktanfragen, Speicherdauer, Empfänger, Betroffenenrechte, Berliner Datenschutzaufsicht, keine Trackingdienste; zusätzlicher Abschnitt zu diesem Demo-Prototyp (nur Local Storage, keine Übertragung).
- Nordwacht-Impressum und -Datenschutz als klar markierte Demo-/Platzhaltervorlage (Firma, Anschrift, Kontakt, Register, USt-IdNr., §34a-Erlaubnis, IHK, Versicherung, DPO). Datenschutz umfasst Beschäftigten-, Planungs-, Abwesenheits- (Art. 9 DSGVO, keine Diagnosen), Kunden-/Objektdaten, Rechtsgrundlagen, Empfänger, Drittland, Fristen, Videoüberwachung, Rechte und Aufsicht.
- Eigene Seite `legal` mit Tab-Wechsel, Zurück-Link, Druck-/PDF-Button; für Mitarbeiter erreichbar, ohne die eigene Portalansicht zu verlassen (`legal-back` führt zurück).
- Geprüft: alle vier Dokumente geöffnet, Tabs gewechselt, Herstellerangaben sichtbar, 15 Platzhalter im Nordwacht-Impressum, Mitarbeiter u4 kann Datenschutz öffnen und kehrt zu „Mein Dienstplan“ zurück, Mobil 390 px ohne Überlauf, 0 Browserfehler, `node --check` für app.js und legal-content.js.
- Screenshots: `screenshots/impressum-hersteller.png`, `screenshots/datenschutz-nordwacht.png`.

## Unternehmensdaten in Einstellungen (2026-12-01)

- Neue Ansicht „Einstellungen“ für Geschäftsführung und Administrator (Nav nur für diese Rollen sichtbar, Ansicht und Aktion zusätzlich geschützt). Bereiche: Unternehmen, Kontakt, Vertretung/Register, Sicherheitsgewerbe (§34a, IHK, Versicherung), Datenschutz (DSB, Aufsichtsbehörde, VSBG).
- Speicherung in `state.company` (localStorage). Pflichtfeldliste `COMPANY_REQUIRED`; fehlende Angaben werden gezählt und im Impressum/Datenschutz als `[Platzhalter]` gerendert.
- Impressum und Datenschutz Nordwacht enthalten Tokens (`{{companyName}}`, `{{street}}`, `{{privacyEmail}}` …), die beim Rendern aus `state.company` ersetzt werden. Sidebar-Name, Breadcrumb und PDF-Kopf (`Wachtwerk · <Firma>`) nutzen ebenfalls den Firmennamen.
- Geprüft: als Administrator 12 fehlende Pflichtangaben, danach alle 14 Pflichtfelder gefüllt → „Unternehmensdaten vollständig“, 0 Platzhalter im Impressum/Datenschutz, Straße/USt-IdNr./DSB-E-Mail sichtbar; Reload persistiert; Dispatcher sieht keinen Einstellungen-Menüpunkt und `open-settings` wird mit Toast abgewiesen; Mobil 390 px ohne Überlauf; 0 Browserfehler; `node --check` für app.js und legal-content.js.
- Screenshots: `screenshots/einstellungen-unternehmensdaten.png`, `screenshots/einstellungen-mobil.png`, `screenshots/impressum-nordwacht-aus-einstellungen.png`.

## Ist-Stunden in der Dienstplanmatrix (2026-12-01)

- Ist-Std. wird jetzt pro Mitarbeiter aus den sichtbaren, ihm zugeordneten Schichten des Monats berechnet (Summe der Schichtdauern, inkl. Nachtstunden über Mitternacht). Vorher zeigte die Spalte immer 0.
- Gibt es einen erfassten Wert in `actualHoursByMonth`, wird dieser bevorzugt; andernfalls gilt der berechnete Plan-Ist-Wert.
- Die Matrix-Summary zeigt zusätzlich „x h Ist gesamt“; die persönliche Monatsmatrix nutzt dieselbe Berechnung.
- Der Hinweis über der Matrix stellt klar: Ist-Stunden sind Plan-Ist-Werte aus den geplanten Schichten, keine gestempelte Arbeitszeit.
- Geprüft: s1 Dezember – Murat 88,0 h, Lena 8,0 h, Sofia 0,0 h, Summe 96,0 h. Testschicht für Sofia (8 h) erhöhte Ist auf 8,0 h und Summe auf 104,0 h; nach Löschen wieder 0,0/96,0. Portalmatrix für Murat zeigt 88,0 h. 0 Browserfehler; `node --check` ok.
- Screenshot: `screenshots/dienstplan-ist-stunden-berechnet.png`.

## Zeitliche Objektzuweisungen (2026-12-01)

- Mitarbeiterprofil enthält neben den festen Objektzuweisungen beliebig viele befristete Zuweisungen (`tempAssignments`: Objekt, Von, Bis), pflegbar über „＋ Zeitliche Zuweisung“.
- Planbarkeit: `eligibleForSite(employee, site, date)` prüft feste Zuordnung oder aktive Befristung am Schichtdatum. Die Mitarbeiterauswahl im Schichtformular wird bei Objekt-/Datumswechsel neu aufgebaut; nicht zugewiesene Mitarbeiter fehlen.
- Speichern einer Schicht mit nicht zugewiesenem Mitarbeiter wird als kritischer Konflikt blockiert („… ist für … am … nicht zugewiesen“).
- Dienstplanmatrix nimmt Mitarbeiter mit befristeter Zuweisung im betroffenen Monat auf und kennzeichnet sie als „temporär“; außerhalb des Zeitraums/Monats erscheinen sie nicht.
- Mitarbeiterliste zeigt „+ n temporär“, Karte die Zeiträume; Objektleitungs-Scope berücksichtigt befristete Zuweisungen im Monat.
- Geprüft: Murat Yilmaz 15.–20.12. an Quartier am Park; Auswahl am 16.12. enthält ihn, am 21.12. nicht; erzwungene Zuweisung am 21.12. wurde mit kritischem Konflikt abgewiesen; gültige Schicht am 16.12. speicherbar; Januar ohne ihn; nach Entfernen der Befristung wieder keine Auswahl. Mobil 390 px ohne Überlauf; 0 Browserfehler; `node --check` ok.
- Screenshots: `screenshots/objektzuweisung-temporaer-formular.png`, `screenshots/objektzuweisung-temporaer-dienstplan.png`.

## E-Mail-Dienst, Änderungsverfolgung und Firmenname (2026-12-01)

- E-Mail-Dienst in den Einstellungen: Aktivierung, HTTP-Endpunkt, API-Schlüssel, Absender, optional SMTP-Felder. „Verbindung testen“ sendet einen Ping an den Endpunkt; ohne Endpunkt erscheint ein Hinweis. Der Versand-Button im Dienstplan erscheint nur bei aktiviertem Dienst.
- „Alle Matrizen senden“ öffnet eine Empfängerliste (aktive Mitarbeiter mit E-Mail), überspringt fehlende Adressen und sendet pro Empfänger JSON inkl. HTML-Matrix und PDF-Anhang (Base64). Getestet mit Mock-Endpunkt: 6 Empfänger (auch abwesende Mitarbeiter, nur Archivierte ausgeschlossen), gültiger PDF-Header `%PDF-1.4`, Datei `dienstplan-NW-001-2026-12.pdf`, Betreff „Ihr persönlicher Dienstplan – Dezember 2026“.
- Änderungsprotokoll: Beim Bearbeiten einer Schicht ist ein Grund Pflicht. Gespeichert werden Zeitpunkt, Benutzer, Rolle, Objekt, Mitarbeiter, Änderungsdetails und Grund. Die große Matrix markiert die Zelle gelb und zeigt die Tabelle „Änderungen im Dienstplan“ (nicht im Mitarbeiterportal).
- Mitarbeiterportal: geänderte Tage werden gelb dargestellt, Banner mit Anzahl und „Als gesehen markieren“; nach Bestätigung verschwinden Markierung und Banner, das Protokoll bleibt für die Verwaltung erhalten.
- Firmenname: Sidebar, Breadcrumb, Dokumenttitel, Footer-Links, Rechtliche Tabs und Überschriften, Impressum/Datenschutz sowie PDF-Kopf nutzen jetzt `state.company.name`. Testweise „Testwache GmbH“ gesetzt – alle Stellen aktualisiert, danach zurückgesetzt.
- 0 Browserfehler nach Reload; `node --check` ok. Screenshots: `screenshots/dienstplan-aenderungen-gelb.png`, `screenshots/dienstplan-aenderungsprotokoll.png`, `screenshots/mitarbeiterportal-aenderung-gelb.png`, `screenshots/einstellungen-email-dienst.png`.

## Firmenlogo, Doppelzuweisung und Gelb bis zum Versand (2026-12-01)

- Firmenlogo in den Einstellungen: Datei-Upload (PNG/JPG/WebP/SVG, max. 2 MB), Verkleinerung auf 360 × 140 px, Vorschau und Entfernen. Gespeichert als Data-URL in `company.logoDataUrl`.
- Anzeige: oben rechts im Matrix-Kontext des Dienstplans (`matrix-logo`) und im Druckkopf (`print-logo`, absolut oben rechts). Nach Reload weiterhin vorhanden.
- Doppelzuweisung: `conflictCheck` blockiert identische Zuweisung (Mitarbeiter + Datum + Objekt + Start + Ende) mit „Doppelte Dienstzuweisung“; zusätzlich greift weiterhin die Zeitüberschneidungsprüfung.
- Übergabe: Beim Wechsel des Mitarbeiters werden zwei Änderungen protokolliert („geändert“ für den neuen, „ausgetragen“ für den alten Mitarbeiter). Beide persönlichen Matrizen zeigten je einen gelben Tag; die große Matrix zwei gelbe Zellen.
- Gelb bis zum Versand: Nach erfolgreichem Sammelversand werden `lastDispatchAt` gesetzt und `changeSeen` für alle Mitarbeiter aktualisiert. Dadurch verschwinden gelbe Zellen in großer Matrix und Portal; das Änderungsprotokoll bleibt erhalten.
- Geprüft: Logo-Upload (Data-URL `data:image/png;base64,…`), Anzeige und Persistenz; Duplikat blockiert; Übergabe Murat → Lena mit 2 Logeinträgen und 2 gelben Zellen; nach Mock-Versand 6 E-Mails → 0 gelbe Zellen, 2 Protokollzeilen bleiben; 0 Browserfehler; `node --check` ok.
- Screenshots: `screenshots/dienstplan-firmenlogo.png`, `screenshots/einstellungen-firmenlogo.png`.

## Frei wählbare Dienstkürzel (2026-12-01)

- Schichtmodelle im Objekt haben ein Kürzelfeld (1–3 Zeichen). Beim Speichern werden vorhandene Dienste mit passendem Label/Zeit auf das neue Kürzel aktualisiert; doppelte Kürzel innerhalb eines Objekts werden abgewiesen.
- Einzeldienste haben ein eigenes Kürzelfeld; Auswahl eines Stammdienstes füllt Kürzel, Bezeichnung und Zeiten. Leeres Kürzel wird aus Bezeichnung/Zeit abgeleitet.
- `shiftCode`/`shiftCodeOf` bevorzugen das gespeicherte Kürzel. Matrix-Chips, Besetzungszeilen, persönliche Matrix und PDF nutzen es.
- Die Legende unter der großen Matrix wird dynamisch aus den Schichtmodellen und sichtbaren Einzeldiensten aufgebaut (Kürzel + Bezeichnung + Zeit); keine festen F/S/N-Einträge mehr.
- Geprüft: Kürzel FR/SP gespeichert → Chips und Legende zeigen FR/SP; Eventdienst mit Kürzel EVT erschien in Legende und Besetzungszeile; Modellwahl füllte Kürzel; doppeltes Kürzel FR/FR wurde mit Toast abgewiesen. Mobil 390 px ohne Überlauf; 0 Browserfehler; `node --check` ok.
- Screenshots: `screenshots/objekt-dienstkuerzel.png`, `screenshots/dienstplan-eigene-kuerzel.png`.

## Gelbmarkierungen manuell entfernen (2026-12-01)

- Änderungstabelle hat pro Zeile eine Umschaltfläche (✕ = Markierung entfernen, ↺ = wieder anzeigen) und im Kopf „Alle Markierungen entfernen“.
- Einzelne Markierung setzt `dismissed` am Logeintrag; globale Löschung setzt `highlightsClearedAt`. Beide beeinflussen große Matrix und Mitarbeiterportal, das Änderungsprotokoll bleibt vollständig.
- Geprüft: Änderung erzeugte 1 gelbe Zelle; ✕ entfernte sie (Zeile ausgegraut, Button ↺), ↺ stellte sie wieder her; „Alle Markierungen entfernen“ setzte 0 gelbe Zellen bei 2 bestehenden Protokollzeilen. 0 Browserfehler; `node --check` ok.
- Screenshot: `screenshots/dienstplan-markierungen-entfernen.png`.

## Matrizen nur für ausgewählte Objekte senden (2026-12-01)

- Zweiter Button „✉ Objekt-Matrizen“ im Dienstplan. Empfänger sind alle nicht archivierten Mitarbeiter mit fester Zuweisung, zeitlicher Zuweisung im Monat oder Einsätzen auf den ausgewählten Objekten.
- Dialog zeigt die ausgewählten Objekte und die konkrete Empfängerliste; fehlende E-Mail-Adressen werden übersprungen. Versand nutzt denselben PDF-/Endpunkt-Flow wie „Alle Matrizen“.
- Nach erfolgreichem Teilversand werden nur die Empfänger in `changeSeen` aktualisiert; Gelbmarkierungen anderer Mitarbeiter bleiben erhalten. „Alle Matrizen“ setzt weiterhin alle.
- Geprüft: Auswahl s1 → 3 Empfänger (Murat, Lena, Sofia); Auswahl s1+s3 → 5 Empfänger (ohne David/s2); Mock-Versand ergab 5 E-Mails und 5 `changeSeen`-Einträge, `lastDispatchAt` blieb leer. Mobil/Desktop-Dialog ohne doppelten Footer; 0 Browserfehler; `node --check` ok.
- Screenshots: `screenshots/dienstplan-objekt-matrizen-senden.png`, `screenshots/dienstplan-email-buttons.png`.

## E-Mail-Buttons nur bei konfiguriertem Server (2026-12-01)

- „Alle Matrizen“ und „Objekt-Matrizen“ werden nur angezeigt, wenn E-Mail-Versand aktiviert und ein API-Endpunkt hinterlegt ist. Ohne Server sind sie komplett ausgeblendet.
- Geprüft: frische Instanz ohne Endpunkt → keine Versand-Buttons; nach Aktivierung mit Endpunkt → beide Buttons sichtbar. 0 Browserfehler; `node --check` ok.

## Erstplanung nicht gelb (2026-12-01)

- Neue Dienste werden weiterhin im Änderungsprotokoll als „angelegt“ geführt, aber nicht gelb markiert. Gelb erscheinen nur Änderungen, Übergaben, Austragungen und Löschungen.
- Filter in großer Matrix und Mitarbeiterportal schließen `action === 'angelegt'` aus.
- Geprüft: neuer Dienst für Murat am 02.12. → 0 gelbe Zellen, 1 Protokollzeile; anschließende Bezeichnungsänderung → 1 gelbe Zelle, 2 Protokollzeilen. 0 Browserfehler; `node --check` ok.

## Dienstplan-Versionen pro Objekt und Monat (2026-12-01)

- `server.js` liefert die App und bietet `/api/archives`: POST speichert eine Version, GET listet (`?siteId=&month=`) bzw. liefert Details (`&version=N`). Ablage unter `archives/<siteId>/<month>/vN.json` plus `index.json`.
- Beim erfolgreichen Versand (alle oder ausgewählte Objekte) wird pro Objekt mit Schichten im Monat eine Version erzeugt: Snapshot mit Objekt, Schichtmodellen, Schichten, Mitarbeitern und Summen; Metadaten mit Version, Zeitpunkt, Benutzer, Empfängerzahl und Speicherort.
- Versionen werden in der Dienstplanung unter „Dienstplan-Versionen“ angezeigt; „Server-Versionen laden“ holt die Indexdaten für die ausgewählten Objekte und den Monat nach.
- Ohne erreichbaren Server bleibt die Version lokal (`storage: local`), der Versand funktioniert weiter.
- Geprüft mit `node server.js` (Port 8091): Versand s1 → v1 auf Server, zweiter Versand → v2; `archives/s1/2026-12/v1.json` und `v2.json` vorhanden, `index.json` mit beiden Metadaten; Snapshot enthält 24 Schichten, 3 Mitarbeiter, Summen. Lokalen Cache geleert, „Server-Versionen laden“ holte v1/v2 zurück. 0 Browserfehler; `node --check` für app.js und server.js.
- Screenshot: `screenshots/dienstplan-versionen.png`.

## Tageszeitabhängige Begrüßung (2026-12-01)

- `greeting()` wählt anhand der aktuellen Stunde: 5–10 Guten Morgen ☀️, 11–17 Guten Tag 👋, sonst Guten Abend 🌙. Der Vorname kommt aus dem aktiven Benutzerkonto.
- Geprüft durch Überschreiben von `Date.prototype.getHours`: h7 „Guten Morgen, Anna“, h12 „Guten Tag, Anna“, h19/h23 „Guten Abend, Anna“; als Administrator „Guten Abend, Administrator“. 0 Browserfehler; `node --check` ok.
- Screenshot: `screenshots/ueberblick-begruessung-tageszeit.png`.
