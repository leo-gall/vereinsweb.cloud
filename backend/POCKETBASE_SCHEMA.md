# PocketBase Collections Schema

This document describes the PocketBase collections required for vereinsweb.cloud.

## Collections Overview

### 1. club_config
Stores the club's configuration and branding settings.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | text | yes | Full club name |
| short_name | text | no | Abbreviated club name |
| logo | file | no | Club logo image |
| primary_color | text | yes | Primary brand color (hex, e.g., #22C55E) |
| secondary_color | text | no | Secondary brand color |
| accent_color | text | no | Accent color for highlights |
| address | text | yes | Street address |
| postal_code | text | yes | Postal code |
| city | text | yes | City name |
| email | email | no | Contact email |
| phone | text | no | Contact phone number |
| website | url | no | Club website URL |
| dfbnet_club_id | text | no | DFBnet Club ID for synchronization |
| fussball_de_club_url | url | no | FUSSBALL.DE club profile URL |
| social_facebook | url | no | Facebook page URL |
| social_instagram | url | no | Instagram profile URL |
| social_twitter | url | no | X (Twitter) profile URL |
| social_youtube | url | no | YouTube channel URL |
| hero_image | file | no | Homepage hero background image |
| hero_title | text | no | Custom hero title |
| hero_subtitle | text | no | Custom hero subtitle |
| about_text | text | no | About section content (supports multiline) |
| founded_year | number | no | Year the club was founded |
| member_count | number | no | Approximate member count |

### 2. news
Stores news articles and announcements.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | text | yes | Article title |
| slug | text | yes | URL-friendly slug (unique) |
| excerpt | text | yes | Short summary/teaser |
| content | text | yes | Full article content |
| image | file | no | Featured image |
| author | text | no | Author name |
| published | bool | yes | Publication status (default: false) |
| publish_date | date | yes | Publication date |
| category | select | no | Category: general, match, event, youth, announcement |
| tags | json | no | Array of tags |
| featured | bool | no | Show on homepage (default: false) |

### 3. teams
Stores team/squad information.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | text | yes | Team name (e.g., "1. Mannschaft") |
| short_name | text | no | Abbreviated name |
| description | text | no | Team description |
| image | file | no | Team photo |
| coach | text | no | Head coach name |
| age_group | select | no | Age group: seniors, a-youth, b-youth, c-youth, d-youth, e-youth, f-youth, g-youth |
| league | text | no | Current league |
| dfbnet_team_id | text | no | DFBnet Team ID for sync |
| fussball_de_team_url | url | no | FUSSBALL.DE team page URL |
| training_times | text | no | Training schedule |
| contact_person | text | no | Contact person name |
| contact_email | email | no | Contact email |
| sort_order | number | yes | Display order (default: 0) |
| active | bool | yes | Show on website (default: true) |

### 4. matches
Stores match fixtures and results.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| team | relation | yes | Reference to teams collection |
| home_team | text | yes | Home team name |
| away_team | text | yes | Away team name |
| is_home_game | bool | yes | True if our team plays at home |
| match_date | date | yes | Match date |
| match_time | text | no | Kick-off time (HH:MM) |
| location | text | no | Venue/stadium name |
| home_score | number | no | Home team goals |
| away_score | number | no | Away team goals |
| status | select | yes | Status: scheduled, live, completed, cancelled, postponed |
| league | text | no | Competition name |
| matchday | number | no | Matchday number |
| dfbnet_match_id | text | no | DFBnet Match ID |
| fussball_de_match_url | url | no | FUSSBALL.DE match URL |

### 5. league_standings
Stores league table data.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| team | relation | no | Reference to teams (if own team) |
| league | text | yes | League/competition name |
| position | number | yes | Table position |
| team_name | text | yes | Team name in table |
| played | number | yes | Games played |
| won | number | yes | Games won |
| drawn | number | yes | Games drawn |
| lost | number | yes | Games lost |
| goals_for | number | yes | Goals scored |
| goals_against | number | yes | Goals conceded |
| goal_difference | number | yes | Goal difference |
| points | number | yes | Total points |
| is_own_team | bool | yes | Mark own team for highlighting |
| season | text | yes | Season (e.g., "2024/25") |
| last_synced | date | yes | Last synchronization timestamp |

### 6. sync_logs
Logs synchronization operations.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| sync_type | select | yes | Type: matches, standings, full |
| team | relation | no | Related team (if applicable) |
| status | select | yes | Status: pending, running, success, failed |
| started_at | date | yes | Start timestamp |
| completed_at | date | no | Completion timestamp |
| records_processed | number | yes | Total records processed |
| records_updated | number | yes | Records updated |
| records_created | number | yes | New records created |
| error_message | text | no | Error details (if failed) |

### 7. contacts
Stores contact form submissions.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | text | yes | Sender name |
| email | email | yes | Sender email |
| phone | text | no | Sender phone |
| subject | text | yes | Message subject |
| message | text | yes | Message content |
| status | select | yes | Status: new, read, replied, archived |

### 8. events (Optional)
Stores calendar events.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | text | yes | Event title |
| description | text | no | Event description |
| location | text | no | Event location |
| start_date | date | yes | Start date/time |
| end_date | date | no | End date/time |
| all_day | bool | yes | All-day event flag |
| image | file | no | Event image |
| category | select | no | Category: training, match, event, meeting, other |
| team | relation | no | Related team |
| published | bool | yes | Publication status |

## API Rules

### Public Access (No Auth Required)
- `club_config`: List, View
- `news`: List, View (where `published = true`)
- `teams`: List, View (where `active = true`)
- `matches`: List, View
- `league_standings`: List, View
- `contacts`: Create only

### Admin Access Required
- All collections: Full CRUD
- `sync_logs`: List, View, Create, Update

## Indexes
- `news.slug`: Unique index
- `news.publish_date`: Index for sorting
- `matches.match_date`: Index for date queries
- `matches.team`: Index for team filtering
- `league_standings.league`: Index for league filtering
- `league_standings.position`: Index for sorting

## Setup Instructions

1. Install PocketBase from https://pocketbase.io
2. Run PocketBase: `./pocketbase serve`
3. Access Admin UI at http://127.0.0.1:8090/_/
4. Create collections as defined above
5. Set up API rules for each collection
6. Create initial admin user
7. Add club configuration in `club_config` collection

## Environment Variables

```env
POCKETBASE_URL=http://127.0.0.1:8090
```

For production, use your deployed PocketBase URL (e.g., `https://pb.vereinsweb.cloud`).
