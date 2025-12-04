<template>
  <div>
    <!-- Hero Section -->
    <section class="relative gradient-hero text-white overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0 bg-[url('/patterns/soccer-pattern.svg')] bg-repeat opacity-20"></div>
      </div>
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
        <div class="max-w-4xl">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 animate-slide-up">
            {{ config?.hero_title || 'Willkommen bei' }}
            <span v-if="!config?.hero_title" class="block mt-2">{{ config?.name || 'unserem Verein' }}</span>
          </h1>
          <p class="text-lg md:text-xl text-white/90 mb-8 max-w-2xl animate-slide-up animation-delay-150">
            {{ config?.hero_subtitle || 'Entdecken Sie unseren Verein, unsere Mannschaften und bleiben Sie über alle Neuigkeiten informiert.' }}
          </p>
          <div class="flex flex-col sm:flex-row gap-4 animate-slide-up animation-delay-300">
            <NuxtLink to="/news" class="btn bg-white text-gray-900 hover:bg-gray-100 shadow-xl">
              Aktuelle Neuigkeiten
            </NuxtLink>
            <NuxtLink to="/spiele" class="btn bg-white/20 backdrop-blur-sm hover:bg-white/30 border-2 border-white/40">
              Spielplan ansehen
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Wave SVG -->
      <div class="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
          <path d="M0 120L60 105C120 90 240 60 360 52.5C480 45 600 60 720 67.5C840 75 960 75 1080 67.5C1200 60 1320 45 1380 37.5L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F9FAFB"/>
        </svg>
      </div>
    </section>

    <!-- Featured News Section -->
    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="section-title">Aktuelle Neuigkeiten</h2>
          <p class="section-subtitle">Bleiben Sie über die neuesten Ereignisse in unserem Verein informiert</p>
        </div>

        <div v-if="loading" class="flex justify-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
        </div>

        <div v-else-if="articles.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <NewsCard 
            v-for="article in articles.slice(0, 3)" 
            :key="article.id" 
            :article="article"
          />
        </div>

        <div v-else class="text-center py-12">
          <Icon name="ph:newspaper-bold" class="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p class="text-gray-500">Noch keine Neuigkeiten vorhanden</p>
        </div>

        <div v-if="articles.length" class="text-center mt-10">
          <NuxtLink to="/news" class="btn-primary">
            Alle Neuigkeiten
            <Icon name="ph:arrow-right-bold" class="w-5 h-5 ml-2" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Upcoming Matches & Recent Results -->
    <section class="py-16 md:py-24 bg-white">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <!-- Upcoming Matches -->
          <div>
            <div class="flex items-center justify-between mb-8">
              <h2 class="text-2xl md:text-3xl font-bold">Kommende Spiele</h2>
              <NuxtLink to="/spiele" class="text-primary font-medium hover:underline flex items-center">
                Alle Spiele
                <Icon name="ph:arrow-right-bold" class="w-4 h-4 ml-1" />
              </NuxtLink>
            </div>

            <div v-if="upcomingLoading" class="space-y-4">
              <div v-for="i in 3" :key="i" class="animate-pulse bg-gray-100 rounded-xl h-24"></div>
            </div>

            <div v-else-if="upcomingMatches.length" class="space-y-4">
              <MatchCard 
                v-for="match in upcomingMatches" 
                :key="match.id" 
                :match="match"
              />
            </div>

            <div v-else class="text-center py-12 bg-gray-50 rounded-2xl">
              <Icon name="ph:calendar-blank-bold" class="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p class="text-gray-500">Keine kommenden Spiele</p>
            </div>
          </div>

          <!-- Recent Results -->
          <div>
            <div class="flex items-center justify-between mb-8">
              <h2 class="text-2xl md:text-3xl font-bold">Letzte Ergebnisse</h2>
              <NuxtLink to="/spiele" class="text-primary font-medium hover:underline flex items-center">
                Alle Ergebnisse
                <Icon name="ph:arrow-right-bold" class="w-4 h-4 ml-1" />
              </NuxtLink>
            </div>

            <div v-if="recentLoading" class="space-y-4">
              <div v-for="i in 3" :key="i" class="animate-pulse bg-gray-100 rounded-xl h-24"></div>
            </div>

            <div v-else-if="recentMatches.length" class="space-y-4">
              <MatchResultCard 
                v-for="match in recentMatches" 
                :key="match.id" 
                :match="match"
              />
            </div>

            <div v-else class="text-center py-12 bg-gray-50 rounded-2xl">
              <Icon name="ph:trophy-bold" class="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p class="text-gray-500">Noch keine Ergebnisse</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Teams Section -->
    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="section-title">Unsere Mannschaften</h2>
          <p class="section-subtitle">Entdecken Sie alle Teams unseres Vereins</p>
        </div>

        <div v-if="teamsLoading" class="flex justify-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
        </div>

        <div v-else-if="teams.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <TeamCard 
            v-for="team in teams.slice(0, 4)" 
            :key="team.id" 
            :team="team"
          />
        </div>

        <div v-else class="text-center py-12">
          <Icon name="ph:users-three-bold" class="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p class="text-gray-500">Noch keine Mannschaften eingetragen</p>
        </div>

        <div v-if="teams.length > 4" class="text-center mt-10">
          <NuxtLink to="/mannschaften" class="btn-primary">
            Alle Mannschaften
            <Icon name="ph:arrow-right-bold" class="w-5 h-5 ml-2" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section v-if="config?.about_text" class="py-16 md:py-24 bg-white">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="section-title mb-8">Über {{ config?.name || 'unseren Verein' }}</h2>
          <p class="text-lg text-gray-600 leading-relaxed whitespace-pre-line">
            {{ config.about_text }}
          </p>
          <div v-if="config?.founded_year || config?.member_count" class="flex justify-center gap-12 mt-12">
            <div v-if="config?.founded_year" class="text-center">
              <p class="text-4xl font-bold text-primary">{{ config.founded_year }}</p>
              <p class="text-gray-500 mt-1">Gegründet</p>
            </div>
            <div v-if="config?.member_count" class="text-center">
              <p class="text-4xl font-bold text-primary">{{ config.member_count }}+</p>
              <p class="text-gray-500 mt-1">Mitglieder</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 md:py-24 gradient-primary text-white">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">Haben Sie Fragen?</h2>
        <p class="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
          Wir freuen uns über Ihr Interesse an unserem Verein. Kontaktieren Sie uns gerne!
        </p>
        <NuxtLink to="/kontakt" class="btn bg-white text-gray-900 hover:bg-gray-100 shadow-xl">
          Kontakt aufnehmen
          <Icon name="ph:arrow-right-bold" class="w-5 h-5 ml-2" />
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { config, fetchConfig } = useClubConfig()
const { articles, loading, fetchArticles } = useNews()
const { upcomingMatches, recentMatches, loading: upcomingLoading, fetchUpcomingMatches, fetchRecentMatches } = useMatches()
const recentLoading = ref(false)
const { teams, loading: teamsLoading, fetchTeams } = useTeams()

// Set page metadata
useHead({
  title: computed(() => config.value?.name || 'vereinsweb.cloud')
})

// Fetch all data
onMounted(async () => {
  await Promise.all([
    fetchConfig(),
    fetchArticles(3, true),
    fetchUpcomingMatches(3),
    fetchRecentMatches(3),
    fetchTeams()
  ])
})
</script>
