# vereinsweb.cloud

🌐 **vereinsweb.cloud** - Die moderne, automatisierte Vereinswebsite für Fußballvereine.

## Übersicht

vereinsweb.cloud ist ein MVP für professionelle Fußballvereins-Websites mit:

- 🎨 **Premium-Template** - Responsives Design mit anpassbarem Branding/Akzentfarben
- 📰 **Content-Verwaltung** - Einfache News- und Vereins-Konfiguration über PocketBase
- ⚽ **DFBnet/FUSSBALL.DE Sync** - Automatische tägliche Synchronisation von Spielen und Tabellen
- 🔧 **Minimaler Pflegeaufwand** - Fokus auf Automatisierung und Designqualität

## Tech Stack

- **Frontend**: Vue 3 / Nuxt 3 mit TypeScript
- **Styling**: TailwindCSS
- **Backend**: PocketBase (Self-hosted)
- **Icons**: Nuxt Icon (Phosphor Icons)

## Projektstruktur

```
vereinsweb.cloud/
├── frontend/               # Nuxt 3 Frontend-Anwendung
│   ├── assets/            # CSS und statische Assets
│   ├── components/        # Vue-Komponenten
│   ├── composables/       # Vue Composables (Logik)
│   ├── layouts/           # Layouts (Header/Footer)
│   ├── pages/             # Seiten (Routing)
│   └── types/             # TypeScript-Typen
├── backend/               # Backend-Dokumentation
│   ├── POCKETBASE_SCHEMA.md    # Datenbank-Schema
│   └── SYNC_STRATEGY.md        # Sync-Strategie
└── README.md
```

## Features

### 🏠 Startseite
- Anpassbarer Hero-Bereich mit Vereinsbranding
- Aktuelle Neuigkeiten
- Kommende Spiele & letzte Ergebnisse
- Mannschaftsübersicht

### 📰 Neuigkeiten
- Kategorisierte Artikel (Allgemein, Spielberichte, Veranstaltungen, Jugend)
- Filterbare Übersicht
- Social-Media Sharing

### ⚽ Mannschaften
- Übersicht aller aktiven Teams
- Team-Details mit Trainer und Liga

### 📊 Spiele & Tabellen
- Spielplan (kommende Spiele)
- Ergebnisse (vergangene Spiele)
- Live-Tabellen mit Hervorhebung des eigenen Vereins
- Filterbar nach Mannschaft

### 📬 Kontakt
- Kontaktformular mit Validierung
- Vereinskontaktdaten aus PocketBase

### ⚖️ Rechtliches
- Impressum
- Datenschutzerklärung

## Installation

### Voraussetzungen
- Node.js >= 18
- PocketBase (Download: https://pocketbase.io)

### Frontend starten

```bash
cd frontend
npm install
npm run dev
```

Die Anwendung läuft dann unter `http://localhost:3000`.

### PocketBase starten

```bash
# Download PocketBase von https://pocketbase.io/docs/
./pocketbase serve
```

PocketBase Admin-Panel: `http://127.0.0.1:8090/_/`

### Umgebungsvariablen

Erstelle eine `.env`-Datei im `frontend`-Verzeichnis:

```env
POCKETBASE_URL=http://127.0.0.1:8090
```

## PocketBase Setup

1. Starte PocketBase und öffne das Admin-Panel
2. Erstelle die Collections gemäß [POCKETBASE_SCHEMA.md](backend/POCKETBASE_SCHEMA.md)
3. Konfiguriere die API-Regeln (öffentlicher Lesezugriff für die meisten Collections)
4. Füge die Vereinskonfiguration in `club_config` hinzu

## Branding anpassen

Die Akzentfarbe kann über die `club_config` Collection in PocketBase eingestellt werden:

| Feld | Beschreibung | Beispiel |
|------|--------------|----------|
| `primary_color` | Primärfarbe (Hex) | `#22C55E` |
| `secondary_color` | Sekundärfarbe | `#1D4ED8` |

Die Farbe wird automatisch als CSS-Variable geladen und auf alle UI-Elemente angewendet.

## DFBnet/FUSSBALL.DE Synchronisation

Für automatische Spielplan- und Tabellen-Updates siehe:
📄 [SYNC_STRATEGY.md](backend/SYNC_STRATEGY.md)

**Zusammenfassung:**
- Täglich automatische Synchronisation um 6:00 Uhr
- Node.js + Playwright für Web-Scraping
- Kostenlos via GitHub Actions möglich

## Deployment

### Frontend (Nuxt)

```bash
cd frontend
npm run build
npm run preview  # Lokal testen
```

Empfohlene Hosting-Plattformen:
- Vercel
- Netlify
- Railway

### Backend (PocketBase)

PocketBase als Single Binary deployen auf:
- Railway
- Fly.io
- Eigener VPS

## Lizenz

MIT License

---

Entwickelt mit ❤️ für Fußballvereine