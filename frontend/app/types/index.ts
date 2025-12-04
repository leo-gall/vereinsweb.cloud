// PocketBase collection types for vereinsweb.cloud

export interface ClubConfig {
  id: string
  name: string
  short_name: string
  logo?: string
  primary_color: string
  secondary_color?: string
  accent_color?: string
  address: string
  postal_code: string
  city: string
  email?: string
  phone?: string
  website?: string
  dfbnet_club_id?: string
  fussball_de_club_url?: string
  social_facebook?: string
  social_instagram?: string
  social_twitter?: string
  social_youtube?: string
  hero_image?: string
  hero_title?: string
  hero_subtitle?: string
  about_text?: string
  founded_year?: number
  member_count?: number
  created: string
  updated: string
}

export interface NewsArticle {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  image?: string
  author?: string
  published: boolean
  publish_date: string
  category?: 'general' | 'match' | 'event' | 'youth' | 'announcement'
  tags?: string[]
  featured: boolean
  created: string
  updated: string
}

export interface Team {
  id: string
  name: string
  short_name?: string
  description?: string
  image?: string
  coach?: string
  age_group?: 'seniors' | 'a-youth' | 'b-youth' | 'c-youth' | 'd-youth' | 'e-youth' | 'f-youth' | 'g-youth'
  league?: string
  dfbnet_team_id?: string
  fussball_de_team_url?: string
  training_times?: string
  contact_person?: string
  contact_email?: string
  sort_order: number
  active: boolean
  created: string
  updated: string
}

export interface Match {
  id: string
  team: string // relation to teams
  home_team: string
  away_team: string
  is_home_game: boolean
  match_date: string
  match_time?: string
  location?: string
  home_score?: number
  away_score?: number
  status: 'scheduled' | 'live' | 'completed' | 'cancelled' | 'postponed'
  league?: string
  matchday?: number
  dfbnet_match_id?: string
  fussball_de_match_url?: string
  created: string
  updated: string
  expand?: {
    team?: Team
  }
}

export interface LeagueStanding {
  id: string
  team: string // relation to teams
  league: string
  position: number
  team_name: string
  played: number
  won: number
  drawn: number
  lost: number
  goals_for: number
  goals_against: number
  goal_difference: number
  points: number
  is_own_team: boolean
  season: string
  last_synced: string
  created: string
  updated: string
  expand?: {
    team?: Team
  }
}

export interface SyncLog {
  id: string
  sync_type: 'matches' | 'standings' | 'full'
  team?: string
  status: 'pending' | 'running' | 'success' | 'failed'
  started_at: string
  completed_at?: string
  records_processed: number
  records_updated: number
  records_created: number
  error_message?: string
  created: string
  updated: string
}

export interface Contact {
  id: string
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  status: 'new' | 'read' | 'replied' | 'archived'
  created: string
  updated: string
}

export interface Event {
  id: string
  title: string
  description?: string
  location?: string
  start_date: string
  end_date?: string
  all_day: boolean
  image?: string
  category?: 'training' | 'match' | 'event' | 'meeting' | 'other'
  team?: string
  published: boolean
  created: string
  updated: string
}
