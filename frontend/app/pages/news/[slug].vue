<template>
  <div>
    <!-- Loading State -->
    <div v-if="loading" class="min-h-screen flex items-center justify-center">
      <div class="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="min-h-screen flex flex-col items-center justify-center px-4">
      <Icon name="ph:warning-circle-bold" class="w-20 h-20 text-gray-300 mb-4" />
      <h1 class="text-2xl font-bold text-gray-700 mb-2">Artikel nicht gefunden</h1>
      <p class="text-gray-500 mb-6">Der gesuchte Artikel existiert nicht oder wurde entfernt.</p>
      <NuxtLink to="/news" class="btn-primary">
        Zurück zu den Neuigkeiten
      </NuxtLink>
    </div>

    <!-- Article Content -->
    <article v-else-if="article">
      <!-- Hero Image -->
      <div v-if="imageUrl" class="relative h-64 md:h-96 lg:h-[500px] bg-gray-100">
        <img 
          :src="imageUrl" 
          :alt="article.title"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
      </div>

      <!-- Article Header -->
      <section class="py-8 md:py-12" :class="imageUrl ? '-mt-32 md:-mt-48 relative z-10' : 'gradient-primary text-white'">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl" :class="imageUrl ? '' : 'py-8'">
            <NuxtLink to="/news" class="inline-flex items-center text-sm font-medium mb-4" :class="imageUrl ? 'text-white/80 hover:text-white' : 'text-white/80 hover:text-white'">
              <Icon name="ph:arrow-left-bold" class="w-4 h-4 mr-2" />
              Zurück zu den Neuigkeiten
            </NuxtLink>
            
            <div v-if="article.category" class="mb-4">
              <span class="px-3 py-1 text-xs font-semibold rounded-full bg-white/20 text-white backdrop-blur-sm">
                {{ categoryLabel }}
              </span>
            </div>
            
            <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" :class="imageUrl ? 'text-white' : ''">
              {{ article.title }}
            </h1>
            
            <div class="flex items-center space-x-4 text-sm" :class="imageUrl ? 'text-white/80' : 'text-white/80'">
              <div class="flex items-center">
                <Icon name="ph:calendar-bold" class="w-4 h-4 mr-1.5" />
                <time :datetime="article.publish_date">{{ formatDate(article.publish_date) }}</time>
              </div>
              <div v-if="article.author" class="flex items-center">
                <Icon name="ph:user-circle-bold" class="w-4 h-4 mr-1.5" />
                {{ article.author }}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Article Body -->
      <section class="py-12 md:py-16 bg-white">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl mx-auto">
            <!-- Excerpt/Lead -->
            <p v-if="article.excerpt" class="text-xl text-gray-600 leading-relaxed mb-8 pb-8 border-b border-gray-100">
              {{ article.excerpt }}
            </p>
            
            <!-- Content -->
            <div class="prose prose-lg prose-gray max-w-none">
              <div v-html="renderedContent"></div>
            </div>

            <!-- Tags -->
            <div v-if="article.tags?.length" class="mt-12 pt-8 border-t border-gray-100">
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="tag in article.tags" 
                  :key="tag"
                  class="px-3 py-1 text-sm font-medium rounded-full bg-gray-100 text-gray-600"
                >
                  #{{ tag }}
                </span>
              </div>
            </div>

            <!-- Share -->
            <div class="mt-8 pt-8 border-t border-gray-100">
              <p class="text-sm font-medium text-gray-500 mb-3">Artikel teilen</p>
              <div class="flex space-x-3">
                <button 
                  @click="shareToFacebook"
                  class="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors"
                  aria-label="Auf Facebook teilen"
                >
                  <Icon name="ph:facebook-logo-bold" class="w-5 h-5" />
                </button>
                <button 
                  @click="shareToTwitter"
                  class="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors"
                  aria-label="Auf X teilen"
                >
                  <Icon name="ph:x-logo-bold" class="w-5 h-5" />
                </button>
                <button 
                  @click="shareToWhatsApp"
                  class="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-600 transition-colors"
                  aria-label="Via WhatsApp teilen"
                >
                  <Icon name="ph:whatsapp-logo-bold" class="w-5 h-5" />
                </button>
                <button 
                  @click="copyLink"
                  class="w-10 h-10 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-300 transition-colors"
                  aria-label="Link kopieren"
                >
                  <Icon :name="copied ? 'ph:check-bold' : 'ph:link-bold'" class="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { article, loading, error, fetchArticle } = useNews()
const pb = usePocketBase()
const copied = ref(false)

const categoryLabels: Record<string, string> = {
  general: 'Allgemein',
  match: 'Spielbericht',
  event: 'Veranstaltung',
  youth: 'Jugend',
  announcement: 'Ankündigung'
}

const categoryLabel = computed(() => {
  if (!article.value?.category) return ''
  return categoryLabels[article.value.category] || article.value.category
})

const imageUrl = computed(() => {
  if (!article.value?.image) return null
  return pb.files.getURL(article.value, article.value.image)
})

const renderedContent = computed(() => {
  // Simple markdown-like rendering (basic support)
  if (!article.value?.content) return ''
  return article.value.content
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>')
})

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })
}

const currentUrl = computed(() => {
  if (import.meta.client) {
    return window.location.href
  }
  return ''
})

const shareToFacebook = () => {
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl.value)}`, '_blank')
}

const shareToTwitter = () => {
  const text = article.value?.title || ''
  window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl.value)}&text=${encodeURIComponent(text)}`, '_blank')
}

const shareToWhatsApp = () => {
  const text = `${article.value?.title || ''} - ${currentUrl.value}`
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
}

const copyLink = async () => {
  await navigator.clipboard.writeText(currentUrl.value)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

// Set page metadata
useHead({
  title: computed(() => article.value?.title || 'Artikel')
})

onMounted(() => {
  const slug = route.params.slug as string
  fetchArticle(slug)
})
</script>
