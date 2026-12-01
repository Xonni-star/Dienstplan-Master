# Wachtwerk v2 – Produktionsplan (Docker, Backend, Datenbank)

Stand: 1. Dezember 2026  
Status: Architektur entschieden, Umsetzung in Phasen  
Entscheidungen des Auftraggebers: echte Mitarbeiterdaten, öffentlicher Server (Deployment vorbereiten), lokale Konten mit Pflicht-TOTP, eigener SMTP-Provider.

## 1. Ausgangslage

Der aktuelle Stand ist ein Frontend-Prototyp:

- Vanilla HTML/CSS/JS, Persistenz im `localStorage`
- Demo-Kontowechsel ohne Passwort
- Rollen-/Objektfilter nur im Browser
- E-Mail-Versand und PDF-Erzeugung im Browser
- Archiv als JSON-Dateien bzw. lokaler State

Für echte Personen-, Abwesenheits- und Gesundheitsdaten ist das nicht ausreichend. Die Produktionsversion braucht serverseitige Identität, Autorisierung, Datenhaltung, Audit und Betrieb.

## 2. Multi-Model-Review

| Agent | Modell | Funktion | Kernposition |
|---|---|---|---|
| Atlas | opencode-go/deepseek-v4-pro | Koordination | JSONB-Pilot nur ohne echte Daten; sonst normalisieren |
| Nova | opencode-go/gpt-5.6-luna | Architektur/Recherche | Hybrider Kern, serverseitige Sessions, Optimistic Locking, Tests |
| Cipher | opencode-go/claude-haiku-5-5 | Security/Kritik | JSONB-Gesamtstate für echte Daten nicht tragfähig; per-Entity-API, MFA, Secrets extern |
| Forge | opencode-go/gemini-4-argon | Lösungsdesign | 6–7-PT-Pilot mit JSONB, Version, Scope-Merge, Docker, Login |
| Sage | opencode-go/kimi-k3.1-pro | QA | Bedingtes Go für Pilot; kein Go für unveränderte Architektur als Produktion |

Zweite Runde (Atlas, Cipher, Sage) ergab:

- **Konsens:** Ein JSONB-Pilot ist nur mit synthetischen Daten und harter serverseitiger Validierung vertretbar.
- **Kein Konsens für echte Daten:** Dort sind normalisierte Tabellen, per-Entity-Autorisierung und MFA vor dem ersten Release erforderlich.
- **Einigkeit bei:** serverseitigen Sessions, CSRF, Secrets außerhalb der App, Audit, TLS, Backups und Negativtests.
- **Verworfen:** Full-State-PUT durch Clients, Secrets im State, Browser-SMTP für Produktion.

## 3. Zielarchitektur

```
Caddy (TLS, Reverse Proxy)
  └── app (Node 22 + Express)
        ├── PostgreSQL 16 (internes Netz, kein Host-Port)
        ├── SMTP-Provider (Secrets via ENV/Docker Secret)
        └── PDF-Erzeugung serverseitig (pdfkit)
```

- **Frontend:** bestehende Oberfläche, umgestellt auf API; selbst gehostete Inter-Variable-Schrift (SIL OFL).
- **Auth:** lokale Konten, scrypt/Argon2id, Pflicht-TOTP für Administrator und Geschäftsführung, serverseitige Sessions in PostgreSQL, CSRF-Token, Login-Rate-Limit.
- **Daten:** normalisierte Tabellen für Personen, Kunden, Objekte, Schichten, Abwesenheiten, Anträge, Vertretungen, Änderungslog und Versionen. Kein Gesamt-JSONB für Personendaten.
- **API:** per-Entity-Endpunkte mit serverseitiger Rechte- und Objektbereichsprüfung; Bootstrap liefert nur erlaubte Felder.
- **Audit:** append-only Änderungslog, Akteur aus der Session, Zeitstempel, Vorher/Nachher-Diff.
- **Versionen:** unveränderliche Objekt-Monat-Versionen mit Hash, Autor und Zeitpunkt.
- **Secrets:** ausschließlich ENV/Docker Secret; niemals im State, in Antworten oder Logs.
- **Betrieb:** Docker Compose, Healthchecks, Non-root-Container, Read-only-Dateisystem, Backups plus Restore-Test, Caddy/TLS.

## 4. Phasen

### Phase 1 – Fundament
- Projektstruktur `public/`, `server/`, `db/`
- Dockerfile, `docker-compose.yml` (app, db, mailpit, caddy)
- PostgreSQL-Schema und Migrationen
- Auth: Login, Logout, Sessions, CSRF, TOTP-Setup
- Selbst gehostete Inter-Variable-Schrift
- Healthcheck, Security-Header, Rate-Limits
- Abnahme: `docker compose up` startet den Stack, Login und TOTP funktionieren, Healthcheck grün.

### Phase 2 – Datenmodell und API
- Tabellen für Mitarbeiter, Kunden, Objekte, Schichtmodelle, Schichten, Abwesenheiten, Anträge, Vertretungen, Änderungslog, Versionen, Einstellungen
- Per-Entity-Endpunkte inkl. Validierung (Zod/Ajv)
- Serverseitiges RBAC und Objektbereich inkl. befristeter Vertretung
- Bootstrap mit rollen-/objektgefilterter Projektion
- Abnahme: Negativtests für fremde Objekte, Mass Assignment, Prototype Pollution und fehlende Berechtigungen.

### Phase 3 – Frontend-Migration
- Login-/Logout-Oberfläche statt Demo-Kontowechsel
- Alle Lese- und Schreibpfade von `localStorage` auf API
- Konfliktbehandlung (409) und verständliche Fehlermeldungen
- Fortschritt/Toasts für asynchrone Speicherung
- Abnahme: alle bisherigen Rollen-Workflows Ende-zu-Ende.

### Phase 4 – PDF, E-Mail, Archiv
- Serverseitige Monatsmatrix als PDF (pdfkit), Logo, Objekt/Monat
- SMTP-Versand über Nodemailer, Outbox mit Status/Retry, Empfänger aus DB
- Objekt-Monat-Versionen in PostgreSQL, Hash und Audit
- Abnahme: Mailpit-Test, PDF-Inhalt, Versionierung, Fehlerfälle.

### Phase 5 – Härtung und Deployment
- Integrationstests gegen PostgreSQL, E2E, Last-/Parallelitätstest
- Backup/Restore-Test, Security-Review, Dependency-Scan
- Caddy/TLS, Domain, Server-Deployment
- DSGVO-Unterlagen: VVT, DSFA-Prüfung, AVV, Löschkonzept
- Abnahme: Produktionscheckliste vollständig, Restore nachgewiesen.

## 5. Offene Voraussetzungen

- SMTP-Zugangsdaten (Host, Port, Benutzer, Passwort, Absender) über Secrets, nicht im Chat.
- Server/SSH und Domain für das öffentliche Deployment.
- Klärung, ob ein Betriebsrat das Änderungsprotokoll mitbestimmt (§ 87 Abs. 1 Nr. 6 BetrVG).
- Klärung, ob Disposition/Objektleitung die Abwesenheitsart „krank“ sehen dürfen oder nur „nicht verfügbar“.
- Aufbewahrungs- und Löschfristen für Dienstpläne, Abwesenheiten, Audit und Backups.

## 6. Bewusste Nicht-Ziele der ersten Produktionsversion

- Mandantenfähigkeit/SaaS
- SSO/OIDC (lokale Konten mit TOTP sind gesetzt; IdP später)
- Mobile App
- Lohnabrechnung, Zeiterfassungsterminals, Videointegration
- Hochverfügbarkeit/Autoscaling

## 7. Sicherheits-Gates

Vor dem ersten Release mit echten Daten:

- Serverseitige Autorisierung für jeden Lese- und Schreibpfad
- Keine Secrets in State, Logs, Bootstrap oder Frontend
- Pflicht-TOTP für privilegierte Rollen
- Session-Widerruf, Ablauf, Logout
- CSRF- und Origin-Prüfung
- Sicherheitsheader/CSP, Rate-Limits, Body-Limits
- Backup plus getesteter Restore
- DSGVO-Unterlagen und Löschkonzept
