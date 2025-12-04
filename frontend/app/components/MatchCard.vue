<template>
  <NuxtLink :to="`/spiele/${match.id}`" class="card p-5 block hover:border-primary/20 border-2 border-transparent">
    <div class="flex items-center justify-between mb-3">
      <span v-if="match.expand?.team" class="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-600">
        {{ match.expand.team.name }}
      </span>
      <span v-if="match.league" class="text-xs text-gray-500">
        {{ match.league }}
      </span>
    </div>

    <div class="flex items-center justify-between">
      <!-- Home Team -->
      <div class="flex-1 text-center">
        <p class="font-semibold text-gray-900 line-clamp-1" :class="{ 'text-primary': match.is_home_game }">
          {{ match.home_team }}
        </p>
      </div>

      <!-- VS / Time -->
      <div class="px-4 flex-shrink-0">
        <div class="bg-gray-100 rounded-lg px-4 py-2 text-center">
          <p class="text-xs text-gray-500 uppercase font-medium">{{ formatMatchDay(match.match_date) }}</p>
          <p class="text-lg font-bold text-gray-900">{{ formatMatchTime(match.match_time) }}</p>
        </div>
      </div>

      <!-- Away Team -->
      <div class="flex-1 text-center">
        <p class="font-semibold text-gray-900 line-clamp-1" :class="{ 'text-primary': !match.is_home_game }">
          {{ match.away_team }}
        </p>
      </div>
    </div>

    <div v-if="match.location" class="mt-3 flex items-center justify-center text-xs text-gray-500">
      <Icon name="ph:map-pin-bold" class="w-3.5 h-3.5 mr-1" />
      {{ match.location }}
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Match } from '~/types'

defineProps<{
  match: Match
}>()

const formatMatchDay = (date: string) => {
  return new Date(date).toLocaleDateString('de-DE', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit'
  })
}

const formatMatchTime = (time?: string) => {
  if (!time) return 'TBD'
  return time.substring(0, 5)
}
</script>
