<template>
  <div>
    <!-- Page Header -->
    <section class="gradient-primary text-white py-16 md:py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Unsere Mannschaften</h1>
        <p class="text-lg text-white/90 max-w-2xl">
          Alle Teams unseres Vereins – von der ersten Mannschaft bis zum Nachwuchs
        </p>
      </div>
    </section>

    <!-- Teams Grid -->
    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Loading State -->
        <div v-if="loading" class="flex justify-center py-16">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
        </div>

        <!-- Teams Grid -->
        <div v-else-if="teams.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <TeamCard 
            v-for="team in teams" 
            :key="team.id" 
            :team="team"
          />
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <Icon name="ph:users-three-bold" class="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <h3 class="text-xl font-semibold text-gray-700 mb-2">Keine Mannschaften gefunden</h3>
          <p class="text-gray-500">Es wurden noch keine Mannschaften eingetragen</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { teams, loading, fetchTeams } = useTeams()

useHead({
  title: 'Mannschaften'
})

onMounted(() => {
  fetchTeams()
})
</script>
