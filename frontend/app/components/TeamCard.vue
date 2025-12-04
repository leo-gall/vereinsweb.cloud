<template>
  <NuxtLink :to="`/mannschaften/${team.id}`" class="card group overflow-hidden">
    <div class="aspect-[4/3] bg-gray-100 relative overflow-hidden">
      <img 
        v-if="imageUrl"
        :src="imageUrl" 
        :alt="team.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
        <Icon name="ph:users-three-bold" class="w-16 h-16 text-gray-300" />
      </div>
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
    <div class="p-5">
      <h3 class="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
        {{ team.name }}
      </h3>
      <p v-if="team.league" class="text-sm text-gray-500 mb-2">
        {{ team.league }}
      </p>
      <div v-if="team.coach" class="flex items-center text-sm text-gray-600">
        <Icon name="ph:user-circle-bold" class="w-4 h-4 mr-1.5" />
        {{ team.coach }}
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Team } from '~/types'

const props = defineProps<{
  team: Team
}>()

const pb = usePocketBase()

const imageUrl = computed(() => {
  if (!props.team.image) return null
  return pb.files.getURL(props.team, props.team.image)
})
</script>
