<template>
  <div class="card p-5">
    <div class="flex items-center justify-between mb-3">
      <span v-if="match.expand?.team" class="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-600">
        {{ match.expand.team.name }}
      </span>
      <span class="text-xs text-gray-500">
        {{ formatDate(match.match_date) }}
      </span>
    </div>

    <div class="flex items-center justify-between">
      <!-- Home Team -->
      <div class="flex-1">
        <p class="font-semibold text-gray-900 line-clamp-1 text-center" :class="{ 'text-primary': match.is_home_game }">
          {{ match.home_team }}
        </p>
      </div>

      <!-- Score -->
      <div class="px-4 flex-shrink-0">
        <div 
          class="rounded-lg px-5 py-2.5 text-center"
          :class="resultClass"
        >
          <p class="text-xl font-bold">
            {{ match.home_score }} : {{ match.away_score }}
          </p>
        </div>
      </div>

      <!-- Away Team -->
      <div class="flex-1">
        <p class="font-semibold text-gray-900 line-clamp-1 text-center" :class="{ 'text-primary': !match.is_home_game }">
          {{ match.away_team }}
        </p>
      </div>
    </div>

    <div v-if="match.league" class="mt-3 text-center text-xs text-gray-500">
      {{ match.league }}{{ match.matchday ? ` · Spieltag ${match.matchday}` : '' }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Match } from '~/types'

const props = defineProps<{
  match: Match
}>()

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}

const resultClass = computed(() => {
  const homeScore = props.match.home_score ?? 0
  const awayScore = props.match.away_score ?? 0
  const isHome = props.match.is_home_game
  
  const ownScore = isHome ? homeScore : awayScore
  const opponentScore = isHome ? awayScore : homeScore
  
  if (ownScore > opponentScore) {
    return 'bg-green-100 text-green-800'
  } else if (ownScore < opponentScore) {
    return 'bg-red-100 text-red-800'
  } else {
    return 'bg-yellow-100 text-yellow-800'
  }
})
</script>
