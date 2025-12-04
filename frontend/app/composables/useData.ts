import type { ClubConfig, NewsArticle, Team, Match, LeagueStanding } from '~/types'

export const useClubConfig = () => {
  const pb = usePocketBase()
  const config = ref<ClubConfig | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchConfig = async () => {
    loading.value = true
    error.value = null
    
    try {
      const records = await pb.collection('club_config').getList(1, 1)
      config.value = records.items[0] as unknown as ClubConfig || null
      
      // Apply accent color as CSS variable if config exists
      if (config.value?.primary_color && import.meta.client) {
        applyAccentColor(config.value.primary_color)
      }
    } catch {
      error.value = 'Vereinskonfiguration konnte nicht geladen werden'
    } finally {
      loading.value = false
    }
  }

  const applyAccentColor = (hexColor: string) => {
    // Convert hex to RGB
    const hex = hexColor.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    
    document.documentElement.style.setProperty('--color-primary', `${r} ${g} ${b}`)
    document.documentElement.style.setProperty('--color-accent', `${r} ${g} ${b}`)
    
    // Calculate darker shade
    const darkerR = Math.max(0, r - 30)
    const darkerG = Math.max(0, g - 30)
    const darkerB = Math.max(0, b - 30)
    document.documentElement.style.setProperty('--color-primary-dark', `${darkerR} ${darkerG} ${darkerB}`)
    
    // Calculate lighter shade
    const lighterR = Math.min(255, r + 40)
    const lighterG = Math.min(255, g + 40)
    const lighterB = Math.min(255, b + 40)
    document.documentElement.style.setProperty('--color-primary-light', `${lighterR} ${lighterG} ${lighterB}`)
  }

  return {
    config,
    loading,
    error,
    fetchConfig,
    applyAccentColor
  }
}

export const useNews = () => {
  const pb = usePocketBase()
  const articles = ref<NewsArticle[]>([])
  const article = ref<NewsArticle | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchArticles = async (limit = 10, featured = false) => {
    loading.value = true
    error.value = null
    
    try {
      const filter = featured 
        ? 'published = true && featured = true'
        : 'published = true'
      
      const records = await pb.collection('news').getList(1, limit, {
        filter,
        sort: '-publish_date'
      })
      articles.value = records.items as unknown as NewsArticle[]
    } catch {
      error.value = 'Nachrichten konnten nicht geladen werden'
    } finally {
      loading.value = false
    }
  }

  const fetchArticle = async (slug: string) => {
    loading.value = true
    error.value = null
    
    try {
      const record = await pb.collection('news').getFirstListItem(`slug = "${slug}"`)
      article.value = record as unknown as NewsArticle
    } catch {
      error.value = 'Artikel nicht gefunden'
    } finally {
      loading.value = false
    }
  }

  return {
    articles,
    article,
    loading,
    error,
    fetchArticles,
    fetchArticle
  }
}

export const useTeams = () => {
  const pb = usePocketBase()
  const teams = ref<Team[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchTeams = async () => {
    loading.value = true
    error.value = null
    
    try {
      const records = await pb.collection('teams').getList(1, 50, {
        filter: 'active = true',
        sort: 'sort_order'
      })
      teams.value = records.items as unknown as Team[]
    } catch {
      error.value = 'Mannschaften konnten nicht geladen werden'
    } finally {
      loading.value = false
    }
  }

  return {
    teams,
    loading,
    error,
    fetchTeams
  }
}

export const useMatches = () => {
  const pb = usePocketBase()
  const matches = ref<Match[]>([])
  const upcomingMatches = ref<Match[]>([])
  const recentMatches = ref<Match[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchMatches = async (teamId?: string) => {
    loading.value = true
    error.value = null
    
    try {
      const filter = teamId ? `team = "${teamId}"` : ''
      const records = await pb.collection('matches').getList(1, 100, {
        filter,
        sort: '-match_date',
        expand: 'team'
      })
      matches.value = records.items as unknown as Match[]
    } catch {
      error.value = 'Spiele konnten nicht geladen werden'
    } finally {
      loading.value = false
    }
  }

  const fetchUpcomingMatches = async (limit = 5) => {
    loading.value = true
    error.value = null
    
    try {
      const today = new Date().toISOString().split('T')[0]
      const records = await pb.collection('matches').getList(1, limit, {
        filter: `match_date >= "${today}" && status != "cancelled"`,
        sort: 'match_date',
        expand: 'team'
      })
      upcomingMatches.value = records.items as unknown as Match[]
    } catch {
      error.value = 'Kommende Spiele konnten nicht geladen werden'
    } finally {
      loading.value = false
    }
  }

  const fetchRecentMatches = async (limit = 5) => {
    loading.value = true
    error.value = null
    
    try {
      const records = await pb.collection('matches').getList(1, limit, {
        filter: 'status = "completed"',
        sort: '-match_date',
        expand: 'team'
      })
      recentMatches.value = records.items as unknown as Match[]
    } catch {
      error.value = 'Vergangene Spiele konnten nicht geladen werden'
    } finally {
      loading.value = false
    }
  }

  return {
    matches,
    upcomingMatches,
    recentMatches,
    loading,
    error,
    fetchMatches,
    fetchUpcomingMatches,
    fetchRecentMatches
  }
}

export const useLeagueStandings = () => {
  const pb = usePocketBase()
  const standings = ref<LeagueStanding[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchStandings = async (teamId?: string, league?: string) => {
    loading.value = true
    error.value = null
    
    try {
      const filters: string[] = []
      if (teamId) filters.push(`team = "${teamId}"`)
      if (league) filters.push(`league = "${league}"`)
      
      const records = await pb.collection('league_standings').getList(1, 50, {
        filter: filters.join(' && ') || undefined,
        sort: 'position',
        expand: 'team'
      })
      standings.value = records.items as unknown as LeagueStanding[]
    } catch {
      error.value = 'Tabelle konnte nicht geladen werden'
    } finally {
      loading.value = false
    }
  }

  return {
    standings,
    loading,
    error,
    fetchStandings
  }
}
