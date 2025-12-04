# DFBnet/FUSSBALL.DE Synchronisation Strategie

## Übersicht

Dieses Dokument beschreibt die Strategie zur automatischen täglichen Synchronisation von Spieldaten und Tabellen aus DFBnet und FUSSBALL.DE nach PocketBase.

## Datenquellen

### FUSSBALL.DE
- **Öffentlich zugänglich**: Ja (ohne Authentifizierung)
- **Datenformat**: HTML (Scraping erforderlich) oder Widget-APIs
- **URL-Struktur**: `https://www.fussball.de/mannschaft/{team-slug}/-/saison/{season}/team-id/{team-id}`
- **Verfügbare Daten**:
  - Spielplan (kommende Spiele)
  - Ergebnisse (vergangene Spiele)
  - Tabellen (Ligastand)
  - Mannschaftsinfos

### DFBnet
- **Öffentlich zugänglich**: Teilweise (Ergebnisdienst)
- **API**: Keine öffentliche REST-API verfügbar
- **Alternative**: Verwendung der FUSSBALL.DE-Daten (gleiche Datenbasis)

## Empfohlene Architektur

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   FUSSBALL.DE   │────▶│   Sync Service   │────▶│   PocketBase    │
│   (Datenquelle) │     │   (Node.js/Go)   │     │   (Datenbank)   │
└─────────────────┘     └──────────────────┘     └─────────────────┘
                                │
                                ▼
                        ┌──────────────────┐
                        │   Cron/Scheduler │
                        │   (täglich 6:00) │
                        └──────────────────┘
```

## Sync Service Implementierung

### Option 1: Node.js mit Puppeteer/Playwright (Empfohlen)

**Vorteile:**
- Vollständiges JavaScript-Rendering
- Bypass von Anti-Bot-Maßnahmen
- Zuverlässiges Scraping von dynamischen Inhalten

**Technologie-Stack:**
- Node.js >= 18
- Playwright (headless Browser)
- PocketBase JavaScript SDK
- node-cron für Scheduling

### Option 2: Go mit Colly

**Vorteile:**
- Schneller und ressourcenschonend
- Einfache Deployment
- Native PocketBase-Integration möglich

**Technologie-Stack:**
- Go >= 1.21
- Colly (Web Scraper)
- PocketBase Go SDK

## Datenfluss

### 1. Spielplan-Synchronisation

```mermaid
flowchart TD
    A[Cron Trigger] --> B[Lade Team-URLs aus PocketBase]
    B --> C[Für jedes Team]
    C --> D[Scrape FUSSBALL.DE Spielplan]
    D --> E[Parse HTML/JSON]
    E --> F{Spiel existiert?}
    F -->|Ja| G[Update Match]
    F -->|Nein| H[Create Match]
    G --> I[Log Sync]
    H --> I
    I --> C
```

### 2. Tabellen-Synchronisation

```mermaid
flowchart TD
    A[Cron Trigger] --> B[Lade Ligen aus PocketBase]
    B --> C[Für jede Liga]
    C --> D[Scrape FUSSBALL.DE Tabelle]
    D --> E[Parse Tabellenzeilen]
    E --> F[Delete alte Einträge]
    F --> G[Create neue Einträge]
    G --> H[Markiere eigenes Team]
    H --> I[Log Sync]
    I --> C
```

## Implementierungsbeispiel (Node.js)

### sync-service/package.json

```json
{
  "name": "vereinsweb-sync",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "sync": "node src/index.js",
    "sync:matches": "node src/index.js --type=matches",
    "sync:standings": "node src/index.js --type=standings"
  },
  "dependencies": {
    "playwright": "^1.40.0",
    "pocketbase": "^0.21.0",
    "node-cron": "^3.0.3",
    "dotenv": "^16.3.1"
  }
}
```

### sync-service/src/index.js

```javascript
import { chromium } from 'playwright';
import PocketBase from 'pocketbase';
import cron from 'node-cron';
import 'dotenv/config';

const pb = new PocketBase(process.env.POCKETBASE_URL);

// Authentifizierung als Admin
await pb.admins.authWithPassword(
  process.env.POCKETBASE_ADMIN_EMAIL,
  process.env.POCKETBASE_ADMIN_PASSWORD
);

async function syncMatches(team) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  try {
    await page.goto(team.fussball_de_team_url, { waitUntil: 'networkidle' });
    
    // Warte auf Spielplan-Widget
    await page.waitForSelector('.fixture-list', { timeout: 10000 });
    
    // Extrahiere Spieldaten
    const matches = await page.evaluate(() => {
      const fixtures = [];
      document.querySelectorAll('.fixture-list .row').forEach(row => {
        fixtures.push({
          date: row.querySelector('.date')?.textContent?.trim(),
          time: row.querySelector('.time')?.textContent?.trim(),
          homeTeam: row.querySelector('.team-home')?.textContent?.trim(),
          awayTeam: row.querySelector('.team-away')?.textContent?.trim(),
          homeScore: row.querySelector('.score-home')?.textContent?.trim(),
          awayScore: row.querySelector('.score-away')?.textContent?.trim(),
          league: row.querySelector('.league')?.textContent?.trim(),
          location: row.querySelector('.venue')?.textContent?.trim()
        });
      });
      return fixtures;
    });
    
    // Speichere in PocketBase
    for (const match of matches) {
      const existing = await pb.collection('matches').getList(1, 1, {
        filter: `match_date = "${match.date}" && home_team = "${match.homeTeam}"`
      });
      
      const matchData = {
        team: team.id,
        home_team: match.homeTeam,
        away_team: match.awayTeam,
        is_home_game: match.homeTeam.includes(team.short_name),
        match_date: new Date(match.date).toISOString().split('T')[0],
        match_time: match.time,
        location: match.location,
        home_score: match.homeScore ? parseInt(match.homeScore) : null,
        away_score: match.awayScore ? parseInt(match.awayScore) : null,
        status: match.homeScore ? 'completed' : 'scheduled',
        league: match.league
      };
      
      if (existing.items.length > 0) {
        await pb.collection('matches').update(existing.items[0].id, matchData);
      } else {
        await pb.collection('matches').create(matchData);
      }
    }
    
    console.log(`✓ Synced ${matches.length} matches for ${team.name}`);
  } catch (error) {
    console.error(`✗ Error syncing matches for ${team.name}:`, error.message);
    throw error;
  } finally {
    await browser.close();
  }
}

async function syncStandings(team) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  try {
    await page.goto(team.fussball_de_team_url + '/tabelle', { waitUntil: 'networkidle' });
    
    // Extrahiere Tabellendaten
    const standings = await page.evaluate(() => {
      const rows = [];
      document.querySelectorAll('.standing-table tbody tr').forEach((row, index) => {
        rows.push({
          position: index + 1,
          teamName: row.querySelector('.team-name')?.textContent?.trim(),
          played: parseInt(row.querySelector('.games')?.textContent || '0'),
          won: parseInt(row.querySelector('.won')?.textContent || '0'),
          drawn: parseInt(row.querySelector('.drawn')?.textContent || '0'),
          lost: parseInt(row.querySelector('.lost')?.textContent || '0'),
          goalsFor: parseInt(row.querySelector('.goals-for')?.textContent || '0'),
          goalsAgainst: parseInt(row.querySelector('.goals-against')?.textContent || '0'),
          points: parseInt(row.querySelector('.points')?.textContent || '0')
        });
      });
      return rows;
    });
    
    // Lösche alte Einträge für diese Liga
    const oldEntries = await pb.collection('league_standings').getFullList({
      filter: `league = "${team.league}"`
    });
    for (const entry of oldEntries) {
      await pb.collection('league_standings').delete(entry.id);
    }
    
    // Erstelle neue Einträge
    for (const standing of standings) {
      await pb.collection('league_standings').create({
        team: standing.teamName.includes(team.short_name) ? team.id : null,
        league: team.league,
        position: standing.position,
        team_name: standing.teamName,
        played: standing.played,
        won: standing.won,
        drawn: standing.drawn,
        lost: standing.lost,
        goals_for: standing.goalsFor,
        goals_against: standing.goalsAgainst,
        goal_difference: standing.goalsFor - standing.goalsAgainst,
        points: standing.points,
        is_own_team: standing.teamName.includes(team.short_name),
        season: new Date().getFullYear() + '/' + (new Date().getFullYear() + 1).toString().slice(2),
        last_synced: new Date().toISOString()
      });
    }
    
    console.log(`✓ Synced standings for ${team.league}`);
  } catch (error) {
    console.error(`✗ Error syncing standings for ${team.name}:`, error.message);
    throw error;
  } finally {
    await browser.close();
  }
}

async function runFullSync() {
  console.log('Starting full sync at', new Date().toISOString());
  
  const syncLog = await pb.collection('sync_logs').create({
    sync_type: 'full',
    status: 'running',
    started_at: new Date().toISOString(),
    records_processed: 0,
    records_updated: 0,
    records_created: 0
  });
  
  try {
    const teams = await pb.collection('teams').getFullList({
      filter: 'active = true && fussball_de_team_url != ""'
    });
    
    let processed = 0;
    
    for (const team of teams) {
      await syncMatches(team);
      await syncStandings(team);
      processed++;
    }
    
    await pb.collection('sync_logs').update(syncLog.id, {
      status: 'success',
      completed_at: new Date().toISOString(),
      records_processed: processed
    });
    
    console.log('Full sync completed successfully');
  } catch (error) {
    await pb.collection('sync_logs').update(syncLog.id, {
      status: 'failed',
      completed_at: new Date().toISOString(),
      error_message: error.message
    });
    
    console.error('Full sync failed:', error.message);
  }
}

// Scheduling: Täglich um 6:00 Uhr
cron.schedule('0 6 * * *', runFullSync);

// Manueller Start
if (process.argv.includes('--run-now')) {
  runFullSync();
}

console.log('Sync service started. Scheduled for 6:00 AM daily.');
```

## FUSSBALL.DE Widget-Integration (Alternative)

Für eine einfachere Integration kann das offizielle FUSSBALL.DE-Widget verwendet werden:

```html
<!-- Spielplan Widget -->
<iframe 
  src="https://www.fussball.de/widget2/-/schluessel/TEAM_ID/target/widget" 
  width="100%" 
  height="600"
  scrolling="no"
  frameborder="0">
</iframe>
```

**Nachteile:**
- Keine Kontrolle über Design
- Abhängigkeit von externem Service
- Keine Datenpersistenz

## Deployment-Optionen

### 1. Serverless (Empfohlen für kleine Vereine)
- **Platform**: Railway, Render, Fly.io
- **Kosten**: ~$5-10/Monat
- **Setup**: Docker Container

### 2. Eigener Server
- **Requirements**: Node.js >= 18, Chrome/Chromium
- **RAM**: Min. 1GB (für Playwright)
- **Setup**: PM2 für Prozessmanagement

### 3. GitHub Actions (Kostenlos)
```yaml
# .github/workflows/sync.yml
name: Daily Sync
on:
  schedule:
    - cron: '0 5 * * *' # 6:00 MEZ
  workflow_dispatch:

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Install dependencies
        run: cd sync-service && npm ci
      - name: Install Playwright browsers
        run: cd sync-service && npx playwright install chromium
      - name: Run sync
        env:
          POCKETBASE_URL: ${{ secrets.POCKETBASE_URL }}
          POCKETBASE_ADMIN_EMAIL: ${{ secrets.POCKETBASE_ADMIN_EMAIL }}
          POCKETBASE_ADMIN_PASSWORD: ${{ secrets.POCKETBASE_ADMIN_PASSWORD }}
        run: cd sync-service && npm run sync
```

## Fehlerbehandlung

### Retry-Logik
- 3 Versuche bei Netzwerkfehlern
- Exponentielles Backoff (1s, 5s, 30s)

### Alerting
- E-Mail-Benachrichtigung bei Sync-Fehlern
- Webhook zu Discord/Slack möglich

### Monitoring
- Tägliche Überprüfung der `sync_logs` Collection
- Dashboard für Sync-Status in PocketBase Admin

## Rate Limiting & Fair Use

- **Maximale Requests**: 1 Request pro Sekunde
- **Sync-Fenster**: Nachts (6:00 Uhr)
- **Caching**: 24 Stunden (bis zum nächsten Sync)

## Rechtliche Hinweise

⚠️ **Wichtig:**
- Die Nutzung der FUSSBALL.DE-Daten unterliegt den Nutzungsbedingungen des DFB
- Kommerzielle Nutzung kann eingeschränkt sein
- Bei Fragen: Kontakt mit dem zuständigen Landesverband aufnehmen

## Zusammenfassung

| Aspekt | Empfehlung |
|--------|------------|
| Datenquelle | FUSSBALL.DE (öffentlich) |
| Technologie | Node.js + Playwright |
| Scheduling | Täglich 6:00 Uhr |
| Hosting | GitHub Actions (kostenlos) oder Railway |
| Aufwand | ~4-8 Stunden Einrichtung |
| Wartung | ~1 Stunde/Monat |

Diese Strategie ermöglicht eine vollautomatische Aktualisierung aller Spiel- und Tabellendaten ohne manuellen Pflegeaufwand für den Verein.
