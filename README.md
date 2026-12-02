> **Dieser Stand ist abgelöst und offline.** Die Produktionsversion liegt unter https://github.com/Xonni-star/Wachtwerk-Pro.

# Wachtwerk – Einsatzsteuerung (Web-MVP)

Ein lokal lauffähiger, deutschsprachiger Browser-MVP für die Disposition eines Sicherheitsdienstes. Das visuelle Design orientiert sich am Enterprise-B2B-Stil von alfasecuritysoft.de (Navy/Weiß/Blau, Segoe UI/Inter, 14-px-Karten, blaue Primäraktionen). Kein Multi-Tenant-Konzept: Das Demo-Unternehmen verwaltet mehrere Kunden, Objekte und Mitarbeiter.

## Starten

Am einfachsten `index.html` in einem aktuellen Browser öffnen. Für einen lokalen HTTP-Server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Dann `http://127.0.0.1:8080/sicherheitsdienst-web/` öffnen. Server nur an Loopback gebunden.

Für den Dienstplan-Speicher auf dem Server stattdessen den mitgelieferten Node-Server verwenden:

```sh
node server.js
# PORT=8080 optional; öffnet http://127.0.0.1:8080/sicherheitsdienst-web/
```

Er liefert die App aus und speichert Versionen unter `archives/<objekt>/<monat>/vN.json` mit `index.json`. Ohne erreichbaren Server fallen Versionen auf den lokalen Browser-Speicher zurück.

## Enthaltene Abläufe

- Dashboard mit Tagesdiensten, offener Besetzung und Objektübersicht.
- Mitarbeiter anlegen/bearbeiten, Vertragsstunden, Qualifikations-Freitext und Objektzuweisungen.
- Benutzerverwaltung mit fünf Rollentypen: Geschäftsführung, Administrator, Disposition, Objektleitung und Mitarbeiter; Kontometadaten, Status, Mitarbeiterverknüpfung und vorgesehener Objektbereich. Geschäftsführung (fachliche Aufsicht/Freigaben/Berichte) und Administrator (Konten/Rollen/Systemkonfiguration) sind getrennt.
- Zeitliche Objektzuweisungen: Im Mitarbeiterprofil lassen sich zusätzlich befristete Einsätze bei anderen Objekten hinterlegen (Objekt, Von, Bis). Der Mitarbeiter ist in diesem Zeitraum für das Objekt planbar und erscheint dort in der Matrix; nach Ablauf wird er bei der Dienstbesetzung nicht mehr angeboten und eine Zuweisung wird blockiert.
- Objektleitung sieht ausschließlich Daten der zugewiesenen Objekte (Dienstplan, Mitarbeiter, Abwesenheiten, Berichte, Objektkarten). Ausnahme: eine befristete Krankheitsvertretung erweitert den Zugriff temporär auf das vertretene Objekt; nach Ablauf gilt automatisch wieder der eigene Bereich. Benutzerverwaltung und Vertretungen sind Geschäftsführung/Administrator vorbehalten.
- Kunden und Objekte mit Stammdaten, Sollbesetzung, Qualifikationsanforderung und mehreren Stammdiensten/Schichtmodellen je Objekt (Bezeichnung, Beginn, Ende, Sollbesetzung).
- Dienstplan übernimmt die Stammdienste aus der Objektakte: Besetzungszeilen stammen aus den Objekt-Schichtmodellen; „Stammdienste übernehmen“ erzeugt die Monatsschichten, „Dienst anlegen“ bleibt für Sonder-/Eventdienste und bietet die Stammdienste zur Auswahl an.
- Monatsmatrix mit Auswahl von bis zu drei Objekten gleichzeitig, allen Kalendertagen, F/S/N-Schichtcodes, Urlaub/Krank/Frei, Mitarbeiterpositionen und Soll-/Ist-Stunden. Die Ist-Stunden werden im MVP aus den geplanten Schichten des Monats berechnet; eine separate Zeiterfassung gibt es noch nicht.
- Mehrere Schichtmodelle je Objekt: pro Objekt erscheint eine Gruppenzeile, darunter je tatsächlich genutztem Schichtmodell eine Besetzungszeile mit Namen, Zeitfenster und „besetzt/geplant“ pro Tag (z. B. 1/2). Weitere Schichtarten wie ein 08:00–16:00-Tagdienst werden automatisch als eigene Zeile ergänzt.
- Mitarbeiterportal „Mein Dienstplan“: eigene Monatsmatrix, eigene Dienste, eigene Abwesenheiten und eigene Stunden; andere Mitarbeiterdaten werden in dieser Ansicht nicht gerendert.
- Urlaubs-/Wunschfrei-Anträge im Mitarbeiterportal: Zeitraum wählen, Status verfolgen, offene Anträge zurückziehen. Freigabe oder Ablehnung durch Objektleitung, Disposition oder Geschäftsführung; erst nach Genehmigung erscheinen die Tage als Abwesenheit im großen Kalender.
- Personalmatrix in der Mitarbeiterübersicht: pro Mitarbeiter ein Matrix-Dialog mit allen Tagen, Schichtcodes und Abwesenheiten.
- Abwesenheitskalender unter Verwaltung: Monatsraster mit Urlaub/Krank/Sonstiges, Eintragen über Tages-Plus oder Button, Zeitraum von/bis (auch mehrtägig), Bearbeiten/Löschen ganzer Zeiträume, gruppierte Liste und Monatskennzahlen.
- PDF-Ausgabe der kompletten ausgewählten Matrix über den Button „PDF exportieren / drucken“ (Browser-Druckdialog → „Als PDF sichern“), mit Druckkopf, Objekt-/Monatsangabe und allen 31 Tagen.
- Lokale Prüfungen auf gleiche-Tages-Zeitüberschneidung, Abwesenheit und grobe Qualifikationsabweichung.
- Begrüßung im Überblick: tageszeitabhängig (5–11 „Guten Morgen“, 11–18 „Guten Tag“, sonst „Guten Abend“) und mit dem Vornamen des angemeldeten Kontos statt fest „Anna“.
- Rechtliches: Footer mit vier Dokumenten – Impressum und Datenschutz des Herstellers (ALFA Security Soft, Angaben von alfasecuritysoft.de) sowie Impressum und Datenschutz des einsetzenden Sicherheitsdienstunternehmens. Texte in `legal-content.js`, Darstellung als eigene Seite mit Tabs und Druck-/PDF-Funktion.
- Dienstkürzel: Pro Stammdienst im Objekt (1–3 Zeichen) und pro Einzeldienst frei wählbar. Kürzel erscheinen in der Monatsmatrix, in den Besetzungszeilen, in der Legende (mit Bezeichnung und Zeit) und im PDF; pro Objekt müssen sie eindeutig sein. Bestehende Dienste übernehmen das Kürzel ihres Schichtmodells.
- Änderungsverfolgung im Dienstplan: Änderungen an Schichten werden mit Zeitpunkt, Benutzer, Rolle und Grund protokolliert. Die große Matrix markiert nur geänderte Zellen gelb (die Erstplanung eines Dienstes wird protokolliert, aber nicht gelb) und zeigt unter dem Plan eine Änderungsübersicht (nur Disposition/Objektleitung). Bei einer Übergabe werden alter und neuer Mitarbeiter markiert. Im Mitarbeiterportal bleiben geänderte Tage gelb, bis der nächste Sammelversand der Matrizen erfolgt (oder der Mitarbeiter sie als gesehen markiert). In der Dienstplanung lassen sich einzelne Gelbmarkierungen über ✕ in der Änderungstabelle oder alle auf einmal über „Alle Markierungen entfernen“ löschen; das Protokoll bleibt erhalten.
- Doppelzuweisungsschutz: Ein Mitarbeiter kann am selben Tag nicht zweimal für dasselbe Objekt im selben Zeitfenster eingeplant werden; die Konfliktprüfung blockiert das Speichern mit „Doppelte Dienstzuweisung“.
- E-Mail-Dienst (optional): In den Einstellungen aktivierbar (HTTP-Endpunkt/Mail-Gateway, API-Schlüssel, Absender, optional SMTP-Dokumentation). Im Dienstplan sendet „Alle Matrizen“ die persönliche Monatsmatrix jedes aktiven Mitarbeiters als PDF-Anhang an den Endpunkt. „Objekt-Matrizen“ sendet nur an Mitarbeiter, die auf den aktuell ausgewählten Objekten eingesetzt sind (feste oder zeitliche Zuweisung bzw. Einsätze im Monat). Beide Versand-Buttons erscheinen nur, wenn der E-Mail-Dienst aktiviert und ein API-Endpunkt hinterlegt ist. Der Browser-Prototyp kann SMTP nicht direkt ansprechen; für echten Versand ist ein Mail-Backend nötig.
- Dienstplan-Versionen: Bei erfolgreichem E-Mail-Versand wird pro Objekt und Monat automatisch eine Version (v1, v2, …) mit Schichten, Mitarbeitern und Summen gespeichert. Der Node-Server (`server.js`, `/api/archives`) legt sie unter `archives/<objekt>/<monat>/` ab; die Dienstplanung zeigt Version, Zeitpunkt, Empfänger und Speicherort und kann Server-Versionen nachladen. Ohne Server erfolgt die Ablage lokal.
- Firmenlogo: In den Einstellungen als PNG/JPG/WebP/SVG hinterlegbar, wird auf max. 360 × 140 px verkleinert und erscheint oben rechts im Dienstplan sowie im PDF-Druckkopf.
- Einstellungen (nur Geschäftsführung/Administrator): Unternehmensdaten zu Firma, Anschrift, Kontakt, Vertretung, Register, USt-IdNr., §34a-Erlaubnis, IHK, Versicherung und Datenschutz. Die Angaben erscheinen automatisch in Impressum, Datenschutzerklärung, Sidebar, Breadcrumb und PDF-Kopf; fehlende Pflichtfelder werden als Platzhalter markiert und gezählt.
- Stunden- und Besetzungsübersicht mit CSV-Export.
- Responsive Darstellung; Demo-Datensatz wird in `localStorage` gehalten.

## Bewusste Grenzen – nicht produktionsreif

Dies ist ein **Frontend-Prototyp**, kein produktionsfähiges Personal- oder Dispositionssystem. Die lokalen Demo-Daten sind frei erfunden. Es gibt keine Authentifizierung und keine serverseitigen Rollen-/Objektrechte: Benutzerverwaltung und Mitarbeiterportal sind reine Oberflächen-Simulationen mit Demo-Kontowechsel. Die Filterung im Mitarbeiterportal ist NICHT sicher gegen direkten Datenzugriff und ersetzt keine serverseitige Autorisierung. Für echte Personaldaten ist ein Backend mit Login, Sessionprüfung und objektbezogener Autorisierung zwingend. keine gemeinsame Datenbank, kein Audit-Log, keine Backups, keine echte Dokumentenverwaltung und keine Benachrichtigungszustellung. Browser-Speicher ist nicht für echte Personal-, Vertrags- oder Gesundheitsdaten geeignet. Die Qualifikationsprüfung vergleicht nur hinterlegte Qualifikationslisten und ist keine gültige Nachweisprüfung. Arbeitszeit-/Ruhezeit- und Tarifregeln sind nicht vollständig umgesetzt; Prüfhinweise sind keine Rechtskonformitätsgarantie. Veröffentlichung von Dienstplänen, Ist-Zeiterfassung, Excel-Export sowie sichere Mitarbeiterkonten fehlen. Freigaben sind im Frontend-Prototyp nur ein Statusfeld; es gibt keine Benachrichtigungen, keine Vier-Augen-Prüfung und keine serverseitige Durchsetzung. Die Matrix-PDF-Ausgabe verwendet den lokalen Browser-Druckdialog und ist kein serverseitiger PDF-Dienst; das Drucklayout ist auf eine Seite im Querformat ausgelegt.

Vor echtem Betrieb ist ein Backend mit persistenter relationaler Datenbank, sicherer Identitätsverwaltung, serverseitiger Autorisierung auf jedem Endpunkt, revisionssicherem Audit, Datenschutz-/Löschkonzept, Backup/Restore und fachlich bestätigter Regelkonfiguration erforderlich. Bestehende Frappe-HR-Option und Fit-Gap aus `../docs/planung-baseline.md` sollten vor weiterer Produktentwicklung gegen den Geschäftsbedarf geprüft werden.

## Browser-Testnachweis

Die bisher geprüften Demo-Workflows und die Grenzen der Testabdeckung stehen in [`TESTS.md`](TESTS.md); Screenshots der Monatsplanung und Mehrfachobjektansicht liegen unter [`screenshots/monatsplan-browser.png`](screenshots/monatsplan-browser.png) und [`screenshots/monatsmatrix-mehrere-objekte-browser.png`](screenshots/monatsmatrix-mehrere-objekte-browser.png).
