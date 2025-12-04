<template>
  <div>
    <!-- Page Header -->
    <section class="gradient-primary text-white py-16 md:py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Spiele & Tabellen</h1>
        <p class="text-lg text-white/90 max-w-2xl">
          Alle Spielpläne und aktuellen Tabellenstände unserer Mannschaften
        </p>
      </div>
    </section>

    <!-- Content -->
    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Team Filter -->
        <div class="flex flex-wrap gap-2 mb-8">
          <button 
            @click="selectedTeam = null"
            class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
            :class="selectedTeam === null ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100'"
          >
            Alle Mannschaften
          </button>
          <button 
            v-for="team in teams" 
            :key="team.id"
            @click="selectedTeam = team.id"
            class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
            :class="selectedTeam === team.id ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100'"
          >
            {{ team.short_name || team.name }}
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <!-- Upcoming Matches -->
          <div>
            <h2 class="text-2xl font-bold mb-6 flex items-center">
              <Icon name="ph:calendar-blank-bold" class="w-6 h-6 mr-2 text-primary" />
              Kommende Spiele
            </h2>

            <div v-if="matchesLoading" class="space-y-4">
              <div v-for="i in 5" :key="i" class="animate-pulse bg-gray-100 rounded-xl h-24"></div>
            </div>

            <div v-else-if="upcomingMatches.length" class="space-y-4">
              <MatchCard 
                v-for="match in upcomingMatches" 
                :key="match.id" 
                :match="match"
              />
            </div>

            <div v-else class="text-center py-12 bg-white rounded-2xl">
              <Icon name="ph:calendar-x-bold" class="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p class="text-gray-500">Keine kommenden Spiele</p>
            </div>
          </div>

          <!-- League Table -->
          <div>
            <h2 class="text-2xl font-bold mb-6 flex items-center">
              <Icon name="ph:list-numbers-bold" class="w-6 h-6 mr-2 text-primary" />
              Tabelle
            </h2>

            <div v-if="standingsLoading" class="bg-white rounded-2xl p-6">
              <div v-for="i in 10" :key="i" class="animate-pulse flex items-center space-x-4 py-3">
                <div class="w-6 h-6 bg-gray-100 rounded"></div>
                <div class="flex-1 h-4 bg-gray-100 rounded"></div>
                <div class="w-10 h-4 bg-gray-100 rounded"></div>
              </div>
            </div>

            <div v-else-if="standings.length" class="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div class="overflow-x-auto">
                <table class="standings-table">
                  <thead>
                    <tr>
                      <th class="w-12">#</th>
                      <th>Mannschaft</th>
                      <th class="text-center w-12">Sp</th>
                      <th class="text-center w-12">S</th>
                      <th class="text-center w-12">U</th>
                      <th class="text-center w-12">N</th>
                      <th class="text-center w-16">Tore</th>
                      <th class="text-center w-12">Diff</th>
                      <th class="text-center w-14">Pkt</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr 
                      v-for="standing in standings" 
                      :key="standing.id"
                      :class="{ 'highlight-row': standing.is_own_team }"
                    >
                      <td class="font-semibold text-gray-500">{{ standing.position }}</td>
                      <td class="font-medium" :class="standing.is_own_team ? 'text-primary font-bold' : 'text-gray-900'">
                        {{ standing.team_name }}
                      </td>
                      <td class="text-center text-gray-600">{{ standing.played }}</td>
                      <td class="text-center text-gray-600">{{ standing.won }}</td>
                      <td class="text-center text-gray-600">{{ standing.drawn }}</td>
                      <td class="text-center text-gray-600">{{ standing.lost }}</td>
                      <td class="text-center text-gray-600">{{ standing.goals_for }}:{{ standing.goals_against }}</td>
                      <td class="text-center" :class="standing.goal_difference > 0 ? 'text-green-600' : standing.goal_difference < 0 ? 'text-red-600' : 'text-gray-600'">
                        {{ standing.goal_difference > 0 ? '+' : '' }}{{ standing.goal_difference }}
                      </td>
                      <td class="text-center font-bold" :class="standing.is_own_team ? 'text-primary' : 'text-gray-900'">
                        {{ standing.points }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div v-if="standings[0]?.last_synced" class="px-4 py-3 bg-gray-50 text-xs text-gray-500 border-t">
                Zuletzt aktualisiert: {{ formatDate(standings[0].last_synced) }}
              </div>
            </div>

            <div v-else class="text-center py-12 bg-white rounded-2xl">
              <Icon name="ph:table-bold" class="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p class="text-gray-500">Keine Tabelle verfügbar</p>
            </div>
          </div>
        </div>

        <!-- Recent Results -->
        <div class="mt-16">
          <h2 class="text-2xl font-bold mb-6 flex items-center">
            <Icon name="ph:trophy-bold" class="w-6 h-6 mr-2 text-primary" />
            Letzte Ergebnisse
          </h2>

          <div v-if="matchesLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div v-for="i in 6" :key="i" class="animate-pulse bg-gray-100 rounded-xl h-28"></div>
          </div>

          <div v-else-if="recentMatches.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <MatchResultCard 
              v-for="match in recentMatches" 
              :key="match.id" 
              :match="match"
            />
          </div>

          <div v-else class="text-center py-12 bg-white rounded-2xl">
            <Icon name="ph:soccer-ball-bold" class="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p class="text-gray-500">Noch keine Ergebnisse vorhanden</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { teams, fetchTeams } = useTeams()
const { upcomingMatches, recentMatches, loading: matchesLoading, fetchUpcomingMatches, fetchRecentMatches } = useMatches()
const { standings, loading: standingsLoading, fetchStandings } = useLeagueStandings()

const selectedTeam = ref<string | null>(null)

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

useHead({
  title: 'Spiele & Tabellen'
})

// Fetch data based on selected team
watch(selectedTeam, async (teamId) => {
  await Promise.all([
    fetchUpcomingMatches(10),
    fetchRecentMatches(6),
    fetchStandings(teamId || undefined)
  ])
}, { immediate: false })

onMounted(async () => {
  await fetchTeams()
  await Promise.all([
    fetchUpcomingMatches(10),
    fetchRecentMatches(6),
    fetchStandings()
  ])
})
</script>
