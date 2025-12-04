<template>
  <div>
    <!-- Page Header -->
    <section class="gradient-primary text-white py-16 md:py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Neuigkeiten</h1>
        <p class="text-lg text-white/90 max-w-2xl">
          Bleiben Sie auf dem Laufenden über alle Ereignisse und Neuigkeiten in unserem Verein
        </p>
      </div>
    </section>

    <!-- News List -->
    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Filters -->
        <div class="flex flex-wrap gap-2 mb-8">
          <button 
            @click="selectedCategory = null"
            class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
            :class="selectedCategory === null ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100'"
          >
            Alle
          </button>
          <button 
            v-for="(label, key) in categoryLabels" 
            :key="key"
            @click="selectedCategory = key"
            class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
            :class="selectedCategory === key ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100'"
          >
            {{ label }}
          </button>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="flex justify-center py-16">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
        </div>

        <!-- Articles Grid -->
        <div v-else-if="filteredArticles.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <NewsCard 
            v-for="article in filteredArticles" 
            :key="article.id" 
            :article="article"
          />
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <Icon name="ph:newspaper-bold" class="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <h3 class="text-xl font-semibold text-gray-700 mb-2">Keine Neuigkeiten gefunden</h3>
          <p class="text-gray-500">Es gibt noch keine Beiträge in dieser Kategorie</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { articles, loading, fetchArticles } = useNews()
const selectedCategory = ref<string | null>(null)

const categoryLabels: Record<string, string> = {
  general: 'Allgemein',
  match: 'Spielberichte',
  event: 'Veranstaltungen',
  youth: 'Jugend',
  announcement: 'Ankündigungen'
}

const filteredArticles = computed(() => {
  if (!selectedCategory.value) return articles.value
  return articles.value.filter(a => a.category === selectedCategory.value)
})

useHead({
  title: 'Neuigkeiten'
})

onMounted(() => {
  fetchArticles(50)
})
</script>
